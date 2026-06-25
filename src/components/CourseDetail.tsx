import React, { useState, useEffect, useRef } from 'react';
import { Route, Clock, Landmark, Compass, ArrowRight, ExternalLink } from 'lucide-react';
import { Course, coursesData, Shop, shopsData } from '../data/marketData';
import { fallbackTonginShops } from '../data/tonginShops';

interface CourseDetailProps {
  selectedCourseId: string;
  onSelectCourse: (courseId: string) => void;
  onNavigateToShop: (shopId: string) => void;
  language: 'ko' | 'en' | 'zh';
}

declare global {
  interface Window {
    L?: any;
    __tonginLeafletLoader?: Promise<any>;
  }
}

const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

function ensureLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (window.__tonginLeafletLoader) return window.__tonginLeafletLoader;

  window.__tonginLeafletLoader = new Promise((resolve, reject) => {
    if (!document.querySelector(`link[href="${LEAFLET_CSS}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = LEAFLET_CSS;
      document.head.appendChild(link);
    }

    const script = document.createElement('script');
    script.src = LEAFLET_JS;
    script.async = true;
    script.onload = () => resolve(window.L);
    script.onerror = () => reject(new Error('Leaflet failed to load'));
    document.head.appendChild(script);
  });

  return window.__tonginLeafletLoader;
}


export default function CourseDetail({
  selectedCourseId,
  onSelectCourse,
  onNavigateToShop,
  language,
}: CourseDetailProps) {
  const [activeSpotIndex, setActiveSpotIndex] = useState<number>(0);
  const [leafletReady, setLeafletReady] = useState(false);

  const mapNodeRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const markerLayerRef = useRef<any>(null);

  // Get active course info
  const course = coursesData.find((c) => c.id === selectedCourseId) || coursesData[0];

  // Resolve shop details for this course
  const courseShops = course.shopIds
    .map((id) => {
      const baseShop = shopsData.find((s) => s.id === id);
      const geoShop = fallbackTonginShops.find((ts) => ts.id === id);
      if (!baseShop || !geoShop) return null;
      return { ...baseShop, lat: geoShop.lat, lng: geoShop.lng };
    })
    .filter((s) => s !== null);

  const activeShop = courseShops[activeSpotIndex] || courseShops[0];

  useEffect(() => {
    let mounted = true;
    ensureLeaflet().then((L) => {
      if (!mounted) return;
      setLeafletReady(true);
    });
    return () => { mounted = false; };
  }, []);

  // Initialize Map and Draw Markers
  useEffect(() => {
    if (!leafletReady || !window.L || !mapNodeRef.current || courseShops.length === 0) return;

    const L = window.L;

    if (!mapRef.current) {
      mapRef.current = L.map(mapNodeRef.current, {
        zoomControl: false,
        attributionControl: false,
        dragging: true,
        scrollWheelZoom: true,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 20,
      }).addTo(mapRef.current);
    }

    const map = mapRef.current;

    if (markerLayerRef.current) {
      map.removeLayer(markerLayerRef.current);
    }

    const newLayer = L.layerGroup().addTo(map);
    markerLayerRef.current = newLayer;

    const latlngs: [number, number][] = [];

    courseShops.forEach((shop, index) => {
      const isActive = index === activeSpotIndex;
      latlngs.push([shop.lat, shop.lng]);

      const bgColor = isActive ? '#B57E42' : '#423E3B';
      const size = isActive ? 32 : 24;
      const border = isActive ? 'border-2 border-white ring-4 ring-[#B57E42]/30' : 'border-2 border-white';
      
      const html = `
        <div style="
          width: ${size}px;
          height: ${size}px;
          background: ${bgColor};
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 900;
          font-size: ${isActive ? '14px' : '11px'};
          box-shadow: 0 4px 6px rgba(0,0,0,0.3);
          transition: all 0.3s ease;
        " class="${border}">
          ${index + 1}
        </div>
      `;

      const icon = L.divIcon({
        html,
        className: 'custom-course-marker',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = L.marker([shop.lat, shop.lng], { icon }).addTo(newLayer);

      marker.on('click', () => {
        setActiveSpotIndex(index);
      });
    });

    // Draw Polyline connecting the spots
    if (latlngs.length > 1) {
      L.polyline(latlngs, {
        color: '#B08968',
        weight: 4,
        dashArray: '6, 6',
        opacity: 0.8,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(newLayer);
    }

    // Fit map bounds to show all markers
    if (latlngs.length > 0) {
      // If a specific spot is active, pan to it, otherwise fit all bounds
      if (activeShop) {
        map.flyTo([activeShop.lat, activeShop.lng], 18, { animate: true, duration: 0.8 });
      } else {
        const bounds = L.latLngBounds(latlngs);
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }

  }, [leafletReady, courseShops, activeSpotIndex, activeShop]);

  return (
    <div className="flex-1 flex flex-col min-w-0" id="course-detail-container">
      {/* Top Header Bar */}
      <div className="h-14 flex-shrink-0 border-b border-[#D7CEC5] bg-white flex items-center justify-between px-6 shadow-sm" id="course-topbar">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7A746E]">
          <span>{language === 'ko' ? '통인시장' : 'Tongin Market'}</span>
          <span>/</span>
          <span>{language === 'ko' ? '추천코스' : 'Curated Course'}</span>
          <span>/</span>
          <span className="text-secondary font-black truncate max-w-[180px]">{course.name}</span>
        </div>

        {/* Quick details status badges */}
        <div className="flex items-center gap-2" id="course-status-pills">
          <span className="text-[10px] bg-secondary/10 text-secondary font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 font-mono">
            <Clock className="w-3 h-3" />
            {course.duration}
          </span>
          <span className="text-[10px] bg-point/10 text-point font-black px-2.5 py-1 rounded-full font-mono">
            📍 {course.spotsCount} {language === 'ko' ? '곳' : 'Spots'}
          </span>
          {course.hasCoin && (
            <span className="text-[10px] bg-accent/20 text-[#2A2826] font-black px-2.5 py-1 rounded-full uppercase tracking-wide">
              🪙 엽전코스
            </span>
          )}
        </div>
      </div>

      {/* Main Course Details layout */}
      <div className="flex-1 overflow-hidden flex flex-col lg:flex-row bg-[#F4F1ED]" id="course-main">
        
        {/* Left timeline (Timeline guides) */}
        <div className="w-full lg:w-80 flex-shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-[#D7CEC5] p-5 overflow-y-auto flex flex-col" id="course-left-timeline">
          <div className="mb-4 space-y-3">
            <span className="text-[10px] text-[#7A746E] font-bold uppercase tracking-wider block">
              {language === 'ko' ? '만장일치 AI 스마트 동선 가이드' : 'AI Smart Tour Path'}
            </span>

            {/* Interactive Course Switcher dropdown */}
            <div className="relative" id="course-switcher-dropdown">
              <select
                value={course.id}
                onChange={(e) => {
                  onSelectCourse(e.target.value);
                  setActiveSpotIndex(0); // Reset active stop index
                }}
                className="w-full bg-[#F4F1ED] border border-[#D7CEC5] text-xs font-black rounded-xl py-2 px-3 pr-8 text-secondary cursor-pointer focus:outline-none focus:ring-1 focus:ring-secondary appearance-none"
              >
                {coursesData.map((c) => (
                  <option key={c.id} value={c.id}>
                    🗺️ {c.name}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-secondary text-[9px]">
                ▼
              </div>
            </div>

            <h4 className="font-extrabold text-xs text-secondary pt-1">
              {language === 'ko' ? '코스 큐레이션 타임라인' : 'Timeline Course Route'}
            </h4>
          </div>

          {/* Timeline Nodes */}
          <div className="relative border-l-2 border-secondary/30 ml-3.5 pl-6 py-2 space-y-7 flex-1" id="timeline-flow">
            {courseShops.map((shop, index) => {
              const isActive = index === activeSpotIndex;
              const isCoin = shop.paymentMethods.includes('엽전');

              return (
                <div
                  key={shop.id}
                  onClick={() => setActiveSpotIndex(index)}
                  className="relative cursor-pointer group"
                  id={`timeline-node-${shop.id}`}
                >
                  {/* Timeline circular dot */}
                  <span
                    className={`absolute -left-[31px] top-1 w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center text-[9px] font-black transition-all transform group-hover:scale-110 shadow-sm ${
                      isActive
                        ? 'bg-accent border-point-strong text-point-strong font-black scale-105 ring-4 ring-accent/20'
                        : 'bg-white border-secondary/50 text-[#7A746E]'
                    }`}
                  >
                    {index + 1}
                  </span>

                  {/* Content body node */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 justify-between">
                      <span
                        className={`text-xs font-extrabold transition-colors ${
                          isActive ? 'text-point' : 'text-secondary group-hover:text-point'
                        }`}
                      >
                        {shop.name}
                      </span>
                      {index < courseShops.length - 1 && (
                        <span className="text-[9px] text-[#7A746E] font-mono font-bold">
                          {language === 'ko' ? '도보 1-2분' : '1-2m walk'}
                        </span>
                      )}
                    </div>
                    <p className="text-[10.5px] text-[#7A746E] leading-snug line-clamp-1">
                      {shop.category} · {shop.subCategory}
                    </p>
                    <p className="text-[10.5px] text-[#7A746E] line-clamp-1 font-medium italic">
                      {shop.priceInfo}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom active detail card */}
          {activeShop && (
            <div className="mt-6 bg-[#F4F1ED] rounded-xl p-4 border border-[#D7CEC5] space-y-3 shadow-inner" id="active-stop-card">
              <div className="flex justify-between items-start gap-1">
                <div>
                  <span className="text-[9px] bg-secondary text-white font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                    {language === 'ko' ? `정류장 ${activeSpotIndex + 1}` : `Stop ${activeSpotIndex + 1}`}
                  </span>
                  <h5 className="font-extrabold text-sm text-secondary mt-1.5">{activeShop.name}</h5>
                </div>
                <button
                  onClick={() => onNavigateToShop(activeShop.id)}
                  className="text-[#7A746E] hover:text-[#2A2826]"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[11px] text-[#7A746E] leading-relaxed">
                {activeShop.description}
              </p>
              <button
                onClick={() => onNavigateToShop(activeShop.id)}
                className="w-full bg-secondary text-white text-[11px] font-bold py-2 rounded-lg text-center shadow-md hover:bg-secondary/95 transition-all"
              >
                {language === 'ko' ? '이 상점 정보 보기' : 'Explore this shop'}
              </button>
            </div>
          )}
        </div>

        {/* Right side Visual map (connected pathway) */}
        <div className="flex-1 relative bg-[#F4F1ED] overflow-hidden flex flex-col justify-between" id="course-right-map">
          
          {/* Pathway connections info banner */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-[#D7CEC5] rounded-xl px-4 py-2.5 max-w-sm z-10 shadow-sm space-y-1">
            <span className="text-[10px] text-point font-black uppercase tracking-widest block">
              {language === 'ko' ? '스마트 로드맵 안내' : 'Curated Smart Path'}
            </span>
            <p className="text-xs text-[#2A2826] font-extrabold">
              {course.description}
            </p>
          </div>

          {/* Leaflet Map Container */}
          <div ref={mapNodeRef} className="absolute inset-0 z-0" />

          {/* Compass / Map control decoration bottom left */}
          <div className="absolute bottom-0 left-0 p-4 flex items-center gap-2 text-xs font-bold text-secondary z-10 bg-white/70 backdrop-blur-sm border-t border-r border-[#D7CEC5] rounded-tr-2xl">
            <Compass className="w-4 h-4 text-point animate-spin-slow" />
            <span>{language === 'ko' ? '통인 명물 골목 코스 맵' : 'Curated Alley Course Map'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
