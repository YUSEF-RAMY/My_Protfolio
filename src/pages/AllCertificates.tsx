import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Award, ExternalLink, Eye, FileText, X, BadgeCheck } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import Modal from '../components/ui/Modal';
import { categories, certificates, fileUrl, thumbUrl, type Certificate } from '../data/certificates';
import { preloadAssetsSequential } from '../lib/preloadAssets';

const AllCertificates = () => {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All');
  const [selected, setSelected] = useState<Certificate | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const filtered = useMemo(() => {
    const list = filter === 'All' ? certificates : certificates.filter((c) => c.category === filter);
    return [...list].sort((a, b) => {
      if (b.year !== a.year) return Number(b.year) - Number(a.year);
      return a.title.localeCompare(b.title);
    });
  }, [filter]);

  // preload thumbnails then full files sequentially in the background (browser cache)
  useEffect(() => {
    const thumbs = filtered.map((c) => thumbUrl(c)).filter((u): u is string => Boolean(u));
    const files = filtered.map((c) => fileUrl(c));
    preloadAssetsSequential([...thumbs, ...files]);
  }, [filtered]);

  useEffect(() => {
    if (!selected) return;
    preloadAssetsSequential([fileUrl(selected)]);
  }, [selected]);

  return (
    <main className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto mb-8 flex items-center justify-between gap-4">
          <a
            href="#/"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white bg-[#111] border border-gray-800 hover:border-[#3a5a40]/50 px-4 py-2 rounded-full transition-colors text-sm font-medium"
          >
            <ArrowLeft size={16} /> Back to Home
          </a>
          <div className="hidden sm:flex items-center gap-2 text-gray-500 text-sm">
            <BadgeCheck size={16} className="text-[#3a5a40]" />
            <span>{filtered.length} shown</span>
          </div>
        </div>

        <SectionHeading title="All Certificates" subtitle="Sorted by newest first — browse, preview, and open the originals" />

        <div className="flex justify-center flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                filter === cat
                  ? 'bg-[#3a5a40] text-white border-[#3a5a40] shadow-lg shadow-[#1a2f1a]/40'
                  : 'bg-[#111] text-gray-400 border-gray-800 hover:border-[#3a5a40]/40 hover:text-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((cert) => {
              const src = fileUrl(cert);
              const thumb = thumbUrl(cert);
              return (
                <motion.div
                  key={`${cert.title}-${cert.issuer}-${cert.file}`}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="group bg-[#111] rounded-2xl overflow-hidden border border-gray-800 hover:border-[#3a5a40]/50 transition-all flex flex-col"
                >
                  <div className="relative h-44 bg-[#0d0d0d] overflow-hidden">
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={cert.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_top,rgba(58,90,64,0.25),transparent_60%)]">
                        <div className="w-14 h-14 rounded-2xl bg-[#3a5a40]/15 text-[#3a5a40] flex items-center justify-center">
                          <FileText size={28} />
                        </div>
                        <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">Certificate</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute inset-0 bg-black/10 md:bg-black/50 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <button
                        onClick={() => setSelected(cert)}
                        className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-[#3a5a40] transition-colors"
                        aria-label="Preview certificate"
                      >
                        <Eye size={20} />
                      </button>
                      <a
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-[#8b5e3c] transition-colors"
                        aria-label="Open certificate"
                      >
                        <ExternalLink size={20} />
                      </a>
                    </div>
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur text-[10px] font-bold text-gray-200 border border-white/10 uppercase tracking-wider">
                        {cert.category}
                      </span>
                      {cert.highlight && (
                        <span className="px-2.5 py-1 rounded-full bg-[#3a5a40]/85 backdrop-blur text-[10px] font-bold text-white uppercase tracking-wider">
                          {cert.highlight}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 flex flex-col gap-3 grow">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-bold text-gray-100 leading-snug group-hover:text-[#a7c4a0] transition-colors">
                        {cert.title}
                      </h3>
                      <Award size={16} className="text-[#8b5e3c] shrink-0 mt-1" />
                    </div>
                    <div className="mt-auto flex items-center justify-between text-sm">
                      <span className="text-gray-400 truncate pr-2">{cert.issuer}</span>
                      <span className="text-gray-500 font-medium">{cert.year}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div className="bg-[#0f0f0f] rounded-2xl md:rounded-3xl border border-gray-800 overflow-hidden max-h-[85vh] flex flex-col w-full max-w-5xl mx-auto">
            <div className="flex items-center justify-between gap-4 p-5 md:p-6 border-b border-gray-800">
              <div className="min-w-0">
                <p className="text-[#3a5a40] text-[10px] font-bold tracking-[0.2em] uppercase mb-1">
                  {selected.issuer} · {selected.year}
                </p>
                <h3 className="text-xl md:text-2xl font-bold text-white truncate pr-8">{selected.title}</h3>
              </div>
              <button onClick={() => setSelected(null)} className="md:hidden p-2 bg-white/5 rounded-full text-gray-300 border border-white/10" aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="bg-[#0a0a0a] grow overflow-auto">
              {selected.type === 'image' ? (
                <img src={fileUrl(selected)} alt={selected.title} className="w-full max-h-[65vh] object-contain mx-auto" />
              ) : (
                <iframe src={fileUrl(selected)} title={selected.title} className="w-full h-[65vh] bg-white" />
              )}
            </div>
            <div className="p-4 md:p-5 border-t border-gray-800 flex justify-end gap-3">
              <a href={fileUrl(selected)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3a5a40] text-white rounded-xl hover:bg-[#2d4330] transition-colors font-semibold text-sm">
                <ExternalLink size={16} /> Open Full
              </a>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
};

export default AllCertificates;
