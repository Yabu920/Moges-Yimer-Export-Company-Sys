import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import type { OriginRegion } from '../../types/content';

interface EthiopiaOriginMapProps {
  regions: OriginRegion[];
}

export function EthiopiaOriginMap({ regions }: EthiopiaOriginMapProps) {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState<OriginRegion['id']>(regions[0].id);

  const activeRegion = regions.find((region) => region.id === selectedId) ?? regions[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <div className="lg:col-span-6 space-y-6">
        <div
          role="tablist"
          aria-label={t({ en: 'Ethiopian coffee growing regions', am: 'የኢትዮጵያ የቡና መገኛ አካባቢዎች' })}
          className="flex flex-wrap gap-2"
        >
          {regions.map((region) => {
            const isSelected = region.id === activeRegion.id;
            return (
              <button
                key={region.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="origin-detail-panel"
                onClick={() => setSelectedId(region.id)}
                className={`px-4 py-2 text-[13px] font-semibold rounded-sm border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-brand border-emerald-brand text-white'
                    : 'bg-transparent border-white/25 text-ink-on-dark hover:border-white/60 hover:text-white'
                }`}
              >
                {t(region.shortLabel)}
              </button>
            );
          })}
        </div>

        <div
          id="origin-detail-panel"
          role="tabpanel"
          className="bg-forest-soft border border-white/15 rounded-sm p-6 md:p-8 space-y-5"
        >
          <div className="space-y-1">
            <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#7CD4B0]">
              {activeRegion.elevationRange}
            </p>
            <h3 className="font-display text-[30px] leading-[1.15] font-medium text-white">
              {t(activeRegion.name)}
            </h3>
          </div>

          <p className="text-[15px] leading-[1.7] text-ink-on-dark">
            {t(activeRegion.description)}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/15">
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#7CD4B0]">
                {t({ en: 'Typical Harvest Window', am: 'የምርት ወቅት' })}
              </dt>
              <dd className="text-[14px] text-white mt-1">{t(activeRegion.harvestWindow)}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#7CD4B0]">
                {t({ en: 'Preparation Styles', am: 'የአዘገጃጀት ዓይነት' })}
              </dt>
              <dd className="text-[14px] text-white mt-1">{t(activeRegion.processingStyles)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#7CD4B0]">
                {t({ en: 'Regional Cup Character', am: 'የአካባቢው የጣዕም መገለጫ' })}
              </dt>
              <dd className="text-[14px] text-white mt-1">{t(activeRegion.sensoryProfile)}</dd>
            </div>
          </dl>

          <div className="pt-2">
            <Link
              to="/coffee/origins"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#7CD4B0] hover:text-white transition-colors"
            >
              <span>{t({ en: 'Explore coffee origins overview', am: 'የቡና መገኛዎችን ይመልከቱ' })}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="bg-forest-soft/70 border border-white/15 rounded-sm p-6 md:p-8">
          <svg
            viewBox="0 0 420 340"
            className="w-full max-w-[440px] mx-auto"
            role="img"
            aria-label={t({
              en: 'Stylized map showing Ethiopia coffee growing regions: Southwestern Ethiopia, Sidama, Yirgacheffe, and Guji',
              am: 'የኢትዮጵያ የቡና መገኛ አካባቢዎችን የሚያሳይ ካርታ',
            })}
          >
            {/* Simplified silhouette of Ethiopia */}
            <path
              d="M126 38 L198 30 L262 76 L312 108 L374 134 L344 198 L286 238 L224 292 L152 282 L106 254 L66 206 L58 142 L92 84 Z"
              fill="#102B21"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.5"
            />
            {/* Subtle interior latitude lines */}
            <line x1="74" y1="130" x2="346" y2="130" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <line x1="68" y1="185" x2="334" y2="185" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <line x1="94" y1="240" x2="274" y2="240" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

            {/* Addis Ababa marker */}
            <circle cx="192" cy="154" r="3.5" fill="#FFFFFF" />
            <text
              x="202"
              y="158"
              fill="rgba(255,255,255,0.85)"
              fontSize="11"
              fontFamily="Manrope, sans-serif"
            >
              {t({ en: 'Addis Ababa', am: 'አዲስ አበባ' })}
            </text>

            {/* Interactive regional pins */}
            {regions.map((region) => {
              const isSelected = region.id === activeRegion.id;
              return (
                <g
                  key={region.id}
                  onClick={() => setSelectedId(region.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(region.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={t(region.name)}
                  aria-pressed={isSelected}
                  className="cursor-pointer focus:outline-none"
                >
                  {isSelected ? (
                    <circle
                      cx={region.mapX}
                      cy={region.mapY}
                      r="14"
                      fill="rgba(22, 134, 93, 0.28)"
                      stroke="#7CD4B0"
                      strokeWidth="1"
                    />
                  ) : null}
                  <circle
                    cx={region.mapX}
                    cy={region.mapY}
                    r={isSelected ? 7.5 : 6}
                    fill={isSelected ? '#16865D' : '#4A7A68'}
                    stroke="#FFFFFF"
                    strokeWidth={isSelected ? 2 : 1.2}
                  />
                  <text
                    x={region.labelX}
                    y={region.labelY}
                    textAnchor={region.textAnchor}
                    fill={isSelected ? '#FFFFFF' : '#D7E5DE'}
                    fontSize={isSelected ? '12' : '11'}
                    fontWeight={isSelected ? '600' : '400'}
                    fontFamily="Manrope, sans-serif"
                  >
                    {t(region.shortLabel)}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="text-[12px] text-ink-on-dark/80 text-center mt-3">
            {t({
              en: 'Stylized origin map for geographic orientation. Select any region to inspect typical characteristics.',
              am: 'የአካባቢ መለያ ካርታ። ዝርዝር መረጃ ለማየት ማንኛውንም ክልል ይምረጡ።',
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
