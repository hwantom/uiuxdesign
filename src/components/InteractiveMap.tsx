import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, LocateFixed, MapPin, Search } from 'lucide-react';
import {
  fallbackTonginShops,
  getShopDisplayName,
  loadTonginShops,
  TonginShop,
} from '../data/tonginShops';

interface InteractiveMapProps {
  onSelectShop: (shopId: string) => void;
  language: 'ko' | 'en';
}

declare global {
  interface Window {
    L?: any;
    __tonginLeafletLoader?: Promise<any>;
  }
}

const MARKET_CENTER: [number, number] = [37.58055, 126.96945];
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

function openExternal(url: string) {
  if (!url) return;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function categoryTone(category: string) {
  if (category.includes('간식')) return '#B08968';
  if (category.includes('식당')) return '#423E3B';
  if (category.includes('생활')) return '#4f6f8f';
  return '#B08968';
}

function markerHtml(shop: TonginShop, selected: boolean) {
  const color = shop.acceptsCoin ? '#B08968' : categoryTone(shop.category);
  const size = selected ? 32 : 24;
  const ring = selected ? '0 0 0 8px rgba(242, 166, 90, 0.35), 0 8px 18px rgba(0,0,0,0.24)' : '0 6px 14px rgba(0,0,0,0.22)';

  return `
    <div style="
      width:${size}px;
      height:${size}px;
      background:${color};
      border:2px solid white;
      border-radius:999px;
      box-shadow:${ring};
      display:flex;
      align-items:center;
      justify-content:center;
      color:white;
      font-size:10px;
      font-weight:900;
      line-height:1;
    ">
      <span>${shop.acceptsCoin ? '전' : '점'}</span>
    </div>
  `;
}

export default function InteractiveMap({ onSelectShop, language }: InteractiveMapProps) {
  const [shops, setShops] = useState<TonginShop[]>(fallbackTonginShops);
  const [dataSource, setDataSource] = useState<'sheet' | 'fallback'>('fallback');
  const [activeFilter, setActiveFilter] = useState<string>('전체');
  const [selectedShopId, setSelectedShopId] = useState<string | null>(fallbackTonginShops[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [leafletReady, setLeafletReady] = useState(false);

  const mapNodeRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const markerLayerRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;

    loadTonginShops().then((result) => {
      if (!mounted) return;
      setShops(result.shops);
      setDataSource(result.source);
      setSelectedShopId((current) => current || result.shops[0]?.id || null);
    });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;

    ensureLeaflet()
      .then((L) => {
        if (!mounted || !mapNodeRef.current || mapRef.current) return;

        const map = L.map(mapNodeRef.current, {
          center: MARKET_CENTER,
          zoom: 19,
          zoomControl: false,
          scrollWheelZoom: true,
        });

        L.control.zoom({ position: 'bottomright' }).addTo(map);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 21,
          attribution: '&copy; OpenStreetMap',
        }).addTo(map);

        markerLayerRef.current = L.layerGroup().addTo(map);
        mapRef.current = map;
        setLeafletReady(true);
      })
      .catch(() => {
        if (mounted) setLeafletReady(false);
      });

    return () => {
      mounted = false;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markerLayerRef.current = null;
      }
    };
  }, []);

  const categories = useMemo(() => {
    const values = Array.from(new Set(shops.map((shop) => shop.category).filter(Boolean)));
    return ['전체', '엽전', ...values];
  }, [shops]);

  const filteredShops = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return shops.filter((shop) => {
      const matchesFilter =
        activeFilter === '전체' ||
        (activeFilter === '엽전' ? shop.acceptsCoin : shop.category === activeFilter);
      const searchText = [
        shop.name,
        shop.nameEn,
        shop.category,
        shop.shortDesc,
        shop.shortDescEn,
        shop.price,
        shop.keywords,
        shop.keywordsEn,
      ]
        .join(' ')
        .toLowerCase();

      return matchesFilter && (!query || searchText.includes(query));
    });
  }, [activeFilter, searchQuery, shops]);

  const selectedShop =
    shops.find((shop) => shop.id === selectedShopId) || filteredShops[0] || shops[0] || null;

  useEffect(() => {
    if (!selectedShopId && filteredShops[0]) {
      setSelectedShopId(filteredShops[0].id);
    } else if (selectedShopId && filteredShops.length && !filteredShops.some((shop) => shop.id === selectedShopId)) {
      setSelectedShopId(filteredShops[0].id);
    }
  }, [filteredShops, selectedShopId]);

  useEffect(() => {
    if (!leafletReady || !mapRef.current || !markerLayerRef.current || !window.L) return;

    const L = window.L;
    const layer = markerLayerRef.current;
    layer.clearLayers();

    filteredShops.forEach((shop) => {
      const selected = shop.id === selectedShop?.id;
      const marker = L.marker([shop.lat, shop.lng], {
        icon: L.divIcon({
          className: 'tongin-shop-marker',
          html: markerHtml(shop, selected),
          iconSize: selected ? [32, 32] : [24, 24],
          iconAnchor: selected ? [16, 16] : [12, 12],
        }),
        title: getShopDisplayName(shop, language),
      });

      marker.on('click', () => setSelectedShopId(shop.id));
      marker.addTo(layer);
    });

    if (filteredShops.length > 1) {
      const bounds = L.latLngBounds(filteredShops.map((shop) => [shop.lat, shop.lng]));
      mapRef.current.fitBounds(bounds.pad(0.18), { animate: true, maxZoom: 19 });
    } else if (filteredShops[0]) {
      mapRef.current.setView([filteredShops[0].lat, filteredShops[0].lng], 20);
    }
  }, [filteredShops, language, leafletReady, selectedShop?.id]);

  useEffect(() => {
    if (!leafletReady || !mapRef.current || !selectedShop) return;
    mapRef.current.panTo([selectedShop.lat, selectedShop.lng], { animate: true });
  }, [leafletReady, selectedShop]);

  return (
    <div className="flex-1 min-h-0 flex flex-col min-w-0" id="interactive-map-container">
      <div className="h-14 flex-shrink-0 border-b border-[#D7CEC5] bg-white flex items-center justify-between px-6 shadow-sm" id="map-topbar">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7A746E]">
          <span>{language === 'ko' ? '통인시장' : 'Tongin Market'}</span>
          <span>/</span>
          <span className="text-secondary font-black">{language === 'ko' ? '실제 점포 지도' : 'Live Shop Map'}</span>
          <span className="ml-2 bg-secondary/10 text-secondary text-[10px] font-black px-2 py-0.5 rounded-full">
            {dataSource === 'sheet'
              ? language === 'ko'
                ? '스프레드시트 연동'
                : 'Sheet synced'
              : language === 'ko'
              ? '로컬 백업 데이터'
              : 'Local fallback'}
          </span>
        </div>

        <div className="relative w-64" id="map-search-container">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7A746E]" />
          <input
            type="text"
            placeholder={language === 'ko' ? '점포명, 메뉴, 키워드 검색' : 'Search shops, menus, keywords'}
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="w-full pl-8 pr-3 py-1 bg-[#E7DFD8] border border-transparent rounded-lg text-xs placeholder-[#7A746E] focus:outline-none focus:bg-white focus:border-[#B8AEA5] transition-all"
          />
        </div>
      </div>

      <div className="flex-1 min-h-0 flex overflow-hidden bg-[#F4F1ED]" id="map-main-content">
        <div className="w-80 flex-shrink-0 border-r border-[#D7CEC5] bg-white flex flex-col min-h-0" id="map-left-list">
          <div className="p-3 border-b border-[#E7DFD8] flex flex-wrap gap-1" id="map-filters">
            {categories.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`text-[10.5px] font-black px-2.5 py-1.5 rounded-lg border transition-all ${
                  activeFilter === filter
                    ? 'bg-secondary text-white border-secondary shadow-sm'
                    : 'bg-white text-[#7A746E] border-[#D7CEC5] hover:text-[#2A2826]'
                }`}
              >
                {filter === '전체' && language === 'en' ? 'All' : filter === '엽전' && language === 'en' ? 'Coin' : filter}
              </button>
            ))}
          </div>

          <div className="px-3 py-2 border-b border-[#E7DFD8] text-[10.5px] font-bold text-[#7A746E] flex items-center justify-between">
            <span>
              {language === 'ko'
                ? `${filteredShops.length}곳 표시 중`
                : `${filteredShops.length} shops shown`}
            </span>
            <span>{shops.length} total</span>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-2" id="map-shops-scroll">
            {filteredShops.map((shop) => {
              const selected = shop.id === selectedShop?.id;

              return (
                <button
                  key={shop.id}
                  onClick={() => setSelectedShopId(shop.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex justify-between items-start gap-2 ${
                    selected
                      ? 'border-secondary bg-secondary/5 ring-1 ring-secondary/25'
                      : 'border-[#D7CEC5] bg-white hover:border-[#B8AEA5]'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-xs text-secondary truncate">
                        {getShopDisplayName(shop, language)}
                      </span>
                      {shop.acceptsCoin && (
                        <span className="text-[8.5px] font-black bg-point/10 text-point px-1 rounded-sm uppercase tracking-wide">
                          {language === 'ko' ? '엽전' : 'Coin'}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-[#7A746E]">
                      {shop.category} · {language === 'ko' ? shop.shortDesc : shop.shortDescEn || shop.shortDesc}
                    </p>
                    <p className="text-[10.5px] font-bold text-[#2A2826] line-clamp-1">
                      {shop.price || shop.hours || (language === 'ko' ? '가격 정보 없음' : 'No price listed')}
                    </p>
                  </div>

                  <MapPin className={`w-4 h-4 flex-shrink-0 ${selected ? 'text-point' : 'text-[#7A746E]'}`} />
                </button>
              );
            })}

            {filteredShops.length === 0 && (
              <div className="py-12 text-center text-[#7A746E]">
                <p className="text-xs font-bold">
                  {language === 'ko' ? '조건에 맞는 점포가 없습니다.' : 'No shops match this filter.'}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0 relative bg-[#F4F1ED]" id="map-canvas-container">
          <div ref={mapNodeRef} className="absolute inset-0 z-0" id="leaflet-map" />

          <div className="absolute top-4 right-4 z-[500] bg-white/95 backdrop-blur-md border border-[#D7CEC5] rounded-xl px-3 py-2 text-[10px] font-bold text-[#7A746E] space-y-1.5 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-point border border-white shadow-sm inline-block"></span>
              <span>{language === 'ko' ? '엽전 가맹점' : 'Coin partner'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-secondary border border-white shadow-sm inline-block"></span>
              <span>{language === 'ko' ? '식당/일반 점포' : 'Restaurant/shop'}</span>
            </div>
          </div>

          {selectedShop && (
            <div className="absolute left-4 bottom-4 z-[500] w-[min(360px,calc(100%-32px))] bg-white border border-[#D7CEC5] rounded-xl shadow-xl p-4 space-y-3" id="shop-popover">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-base text-secondary truncate">
                      {getShopDisplayName(selectedShop, language)}
                    </h3>
                    {selectedShop.acceptsCoin && (
                      <span className="text-[9px] font-black bg-point text-white px-2 py-0.5 rounded-full">
                        {language === 'ko' ? '엽전' : 'Coin'}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-[#7A746E]">
                    {selectedShop.category} · {language === 'ko' ? selectedShop.shortDesc : selectedShop.shortDescEn || selectedShop.shortDesc}
                  </p>
                </div>
                <button
                  onClick={() => mapRef.current?.setView([selectedShop.lat, selectedShop.lng], 20)}
                  className="p-2 rounded-lg border border-[#D7CEC5] text-secondary hover:bg-[#F4F1ED]"
                  title={language === 'ko' ? '지도에서 가운데로' : 'Center on map'}
                >
                  <LocateFixed className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="bg-[#F4F1ED] border border-[#E7DFD8] rounded-lg p-2">
                  <span className="block text-[#7A746E] font-bold mb-0.5">{language === 'ko' ? '가격' : 'Price'}</span>
                  <span className="font-black text-[#2A2826]">{selectedShop.price || '-'}</span>
                </div>
                <div className="bg-[#F4F1ED] border border-[#E7DFD8] rounded-lg p-2">
                  <span className="block text-[#7A746E] font-bold mb-0.5">{language === 'ko' ? '영업시간' : 'Hours'}</span>
                  <span className="font-black text-[#2A2826]">{selectedShop.hours || '-'}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => openExternal(selectedShop.naverUrl)}
                  disabled={!selectedShop.naverUrl}
                  className="flex-1 bg-secondary text-white text-xs font-black py-2.5 rounded-lg hover:bg-secondary/95 disabled:opacity-40 flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{language === 'ko' ? '네이버 리뷰' : 'Naver'}</span>
                </button>
                <button
                  onClick={() => openExternal(selectedShop.kakaoUrl)}
                  disabled={!selectedShop.kakaoUrl}
                  className="flex-1 bg-white border border-[#2A2826] text-[#2A2826] text-xs font-black py-2.5 rounded-lg hover:bg-[#E7DFD8] disabled:opacity-40 flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{language === 'ko' ? '카카오 리뷰' : 'Kakao'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
