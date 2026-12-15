import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, FileText, Download, Eye, X, BadgeCheck, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Modal from '../ui/Modal';
import { categories, cvPath, fileUrl, sortedCertificates, thumbUrl, type Certificate } from '../../data/certificates';
import { preloadAssetsSequential } from '../../lib/preloadAssets';

const Certificates = () => {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All');
  const [selected, setSelected] = useState<Certificate | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const featured = useMemo(() => {
    const list = filter === 'All' ? sortedCertificates : sortedCertificates.filter((c) => c.category === filter);
    return list.slice(0, 10);
  }, [filter]);

  const updateArrows = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateArrows();
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => updateArrows();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [featured.length]);

  const scrollBy = (dir: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.max(320, Math.floor(el.clientWidth * 0.85)) * dir;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  // preload thumbs in the background, one-by-one (cached by the browser)
  useEffect(() => {
    const urls = sortedCertificates.map((c) => thumbUrl(c)).filter((u): u is string => Boolean(u));
    preloadAssetsSequential(urls);
  }, []);

  // when a certificate is opened, warm its full file so the "Open Full" feels instant
  useEffect(() => {
    if (!selected) return;
    preloadAssetsSequential([fileUrl(selected)]);
  }, [selected]);

  return (
    <section id="certificates" className="py-20 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/3 w-72 h-72 bg-[#3a5a40]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading title="CV & Certificates" subtitle="My resume and verified credentials — newest first" />

        <div className="max-w-5xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#111]/70 backdrop-blur-md border border-gray-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#3a5a40]/15 text-[#3a5a40] flex items-center justify-center shrink-0">
                <FileText size={28} />
              </div>
              <div>
                <p className="text-[#8b5e3c] text-xs font-bold tracking-[0.2em] uppercase mb-2">Resume</p>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Yusef Ramy</h3>
                <p className="text-gray-400 text-sm md:text-base max-w-xl">
                  Full-Stack Developer & Cloud Enthusiast. View or download my CV for the full picture of my experience, skills, and education.
                </p>
              </div>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <a
                href={encodeURI(cvPath)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#3a5a40] text-white rounded-xl hover:bg-[#2d4330] transition-colors font-semibold text-sm"
              >
                <Eye size={16} /> View CV
              </a>
              <a
                href={encodeURI(cvPath)}
                download
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 text-gray-200 border border-white/10 rounded-xl hover:border-[#3a5a40]/50 hover:text-white transition-colors font-semibold text-sm"
              >
                <Download size={16} /> Download
              </a>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div className="flex justify-center md:justify-start flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setFilter(cat); scrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' }); }}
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
          <div className="hidden md:flex items-center gap-2 self-end">
            <button onClick={() => scrollBy(-1)} disabled={!canLeft} aria-label="Previous" className={`p-2.5 rounded-full border transition-colors ${canLeft ? 'bg-[#111] border-gray-700 text-gray-200 hover:border-[#3a5a40] hover:text-white' : 'bg-[#0d0d0d] border-gray-800 text-gray-600 cursor-not-allowed'}`}>
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => scrollBy(1)} disabled={!canRight} aria-label="Next" className={`p-2.5 rounded-full border transition-colors ${canRight ? 'bg-[#111] border-gray-700 text-gray-200 hover:border-[#3a5a40] hover:text-white' : 'bg-[#0d0d0d] border-gray-800 text-gray-600 cursor-not-allowed'}`}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 hidden md:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 hidden md:block" />

          <div
            ref={scrollerRef}
            className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:thin] [scrollbar-color:#3a5a40_#111]"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            <AnimatePresence mode="popLayout">
              {featured.map((cert, idx) => {
                const src = fileUrl(cert);
                const thumb = thumbUrl(cert);
                return (
                  <motion.div
                    key={`${cert.title}-${cert.issuer}-${cert.file}`}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="group bg-[#111] rounded-2xl overflow-hidden border border-gray-800 hover:border-[#3a5a40]/50 transition-all flex flex-col snap-start shrink-0 w-[82%] sm:w-[320px] lg:w-[340px]"
                  >
                    <div className="relative h-44 bg-[#0d0d0d] overflow-hidden">
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={cert.title}
                          loading={idx < 2 ? 'eager' : 'lazy'}
                          fetchPriority={idx < 2 ? 'high' : 'auto'}
                          decoding="async"
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                          onLoad={updateArrows}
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
                      <span className="absolute bottom-3 right-3 text-[10px] font-bold text-gray-300 bg-black/50 backdrop-blur px-2 py-1 rounded-md border border-white/10">
                        {cert.type.toUpperCase()}
                      </span>
                    </div>

                    <div className="p-5 flex flex-col gap-3 grow">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-base font-bold text-gray-100 leading-snug group-hover:text-[#a7c4a0] transition-colors line-clamp-2">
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
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <BadgeCheck size={16} className="text-[#3a5a40]" />
            <span>{sortedCertificates.length} certificates — newest first</span>
          </div>
          <a
            href="#/certificates"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3a5a40] text-white font-semibold text-sm hover:bg-[#2d4330] transition-colors shadow-lg shadow-[#1a2f1a]/40"
          >
            View all certificates <ArrowRight size={16} />
          </a>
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
      </div>
    </section>
  );
};

export default Certificates;
