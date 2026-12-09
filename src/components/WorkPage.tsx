import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useAgencyData } from '../context/AgencyDataContext';
import { OrderDraft } from '../types';
import { ResilientImage } from './ResilientImage';

interface WorkPageProps {
  onOrder: (draft: OrderDraft) => void;
}

export function WorkPage({ onOrder }: WorkPageProps) {
  const { portfolio } = useAgencyData();
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(portfolio.map((p) => p.category)))];
  const visible =
    filter === 'All' ? portfolio : portfolio.filter((item) => item.category === filter);

  return (
    <div className="bg-[#0A0A0B] min-h-screen py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-3 border-b border-[#2A2D36] pb-10">
          <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase">
            Our Work
          </p>
          <h1
            className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F1E8]"
            style={{ textWrap: 'balance' }}
          >
            Demonstrations & Client Case Studies.
          </h1>
          <p className="text-base text-[#BEB7A8] leading-relaxed">
            Browse ZEVORA’s design systems, e-commerce concepts, production suites, and automation
            blueprints. Sample demonstrations are clearly marked until live client deliveries are
            published.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                filter === cat
                  ? 'bg-[#C8A45D] text-[#0A0A0B] border-[#C8A45D] font-semibold'
                  : 'bg-[#141519] text-[#BEB7A8] border-[#2A2D36] hover:text-[#F5F1E8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => (
            <article
              key={item.id}
              className="border border-[#2A2D36] bg-[#141519] flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#2A2D36] bg-[#0A0A0B]">
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#BEB7A8]">
                    <span className="text-[#C8A45D]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.industry}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.isSample ? 'Concept Project' : 'Verified Client Work'}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F1E8] mt-3">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#BEB7A8] leading-relaxed mt-2">{item.summary}</p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#2A2D36] flex items-center justify-between gap-4">
                <span className="text-xs text-[#BEB7A8] truncate">{item.deliverables}</span>
                <button
                  type="button"
                  onClick={() =>
                    onOrder({
                      serviceCategory: item.category,
                      industryType: item.industry,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A45D] hover:text-[#DEC07D] whitespace-nowrap shrink-0"
                >
                  <span>Build Similar</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
