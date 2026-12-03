'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck, Calendar, Building2 } from 'lucide-react';
import { certifications, Certification } from '@/constants/data';
import { Reveal } from '@/components/motion';
import { CertificateModal } from '@/components/certificate-modal';

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [clickedCertIds, setClickedCertIds] = useState<Record<string, boolean>>({});

  const toggleCertColor = (id: string) => {
    setClickedCertIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="certifications" className="section">
      <Reveal>
        <p className="eyebrow">04 — Verified Credentials</p>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="section-title">
            Industry recognized<br />
            <span className="text-[#168DAB]">certifications.</span>
          </h2>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {certifications.map((cert, i) => {
          const isClicked = Boolean(clickedCertIds[cert.id]);
          return (
            <Reveal key={cert.id} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                className="cert-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-5 shadow transition duration-300 sm:p-6"
              >
                <div>
                  {/* Certificate Preview Image */}
                  <button
                    type="button"
                    aria-label={`Preview ${cert.title}`}
                    onClick={() => setSelectedCert(cert)}
                    className="cert-preview relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border text-left shadow-inner transition"
                  >
                    <Image
                      src={cert.previewUrl}
                      alt={`${cert.title} preview`}
                      fill
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-200/30 bg-slate-950/80 px-3 py-1 text-[11px] font-medium text-cyan-100 backdrop-blur">
                      <Award size={13} className="text-cyan-300" />
                      {cert.organization}
                    </span>
                  </button>

                  {/* Content */}
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => toggleCertColor(cert.id)}
                      title="Click to toggle certificate title color"
                      aria-label={`Toggle color for ${cert.title}`}
                      className="text-left w-full cursor-pointer focus:outline-none !bg-transparent !text-inherit"
                    >
                      <h3
                        className={`text-lg sm:text-xl font-bold transition-colors duration-200 ${
                          isClicked
                            ? 'text-[#168DAB]'
                            : 'text-[#18324A] hover:text-[#168DAB]'
                        }`}
                      >
                        {cert.title}
                      </h3>
                    </button>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#587184]">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Building2 size={13} className="text-[#168DAB]" />
                        {cert.organization}
                      </span>
                      {(cert.date || cert.duration) && (
                        <span className="flex items-center gap-1.5 font-medium">
                          <Calendar size={13} className="text-[#e76f51]" />
                          {cert.date || cert.duration}
                        </span>
                      )}
                    </div>

                    {cert.inAssociationWith && (
                      <p className="mt-2 text-xs text-[#587184]">
                        <span className="text-[#7a93a3]">In association with:</span> {cert.inAssociationWith}
                      </p>
                    )}

                    <p className="mt-3 text-xs sm:text-sm leading-6 text-[#426276]">
                      {cert.description}
                    </p>

                    {cert.certId && (
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] font-mono text-[#587184]">
                        <ShieldCheck size={13} className="text-[#168DAB]" />
                        <span>Certificate ID: <strong className="font-bold text-[#168DAB]">{cert.certId}</strong></span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-6 pt-4 border-t border-[#168DAB]/15 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#168DAB] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#117992] shadow-sm"
                  >
                    <ExternalLink size={14} /> View Certificate
                  </button>
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-[#28566c] hover:text-[#168DAB] transition"
                  >
                    Open PDF →
                  </a>
                </div>
              </motion.article>
            </Reveal>
          );
        })}
      </div>

      {/* Certificate Viewer Modal */}
      <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
}
