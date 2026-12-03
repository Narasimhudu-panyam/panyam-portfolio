'use client';

import { useState } from 'react';
import { BriefcaseBusiness, GraduationCap, Award } from 'lucide-react';
import { Reveal } from '@/components/motion';

const education = [
  {
    title: 'Master of Computer Applications (MCA)',
    org: 'Mohan Babu University',
    meta: 'CGPA 9.1 / 10.0',
    years: '2023 – 2025',
    coursework: 'Full Stack Systems, Artificial Intelligence, Machine Learning, Data Structures & Algorithms',
  },
  {
    title: 'Bachelor of Science (Maths, Physics, CS)',
    org: 'S V Arts College',
    meta: 'CGPA 7.9 / 10.0',
    years: '2020 – 2023',
    coursework: 'Computer Science foundations, Mathematics, Database Management, OOP & MVC principles',
  },
];

export function Journey() {
  const [activeGpa, setActiveGpa] = useState<Record<number, boolean>>({});

  const toggleGpa = (index: number) => {
    setActiveGpa((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section id="journey" className="section grid gap-16 lg:grid-cols-2">
      {/* Experience */}
      <div id="experience">
        <Reveal>
          <p className="eyebrow">05 — Experience</p>
          <h2 className="section-title">
            Work that<br />
            <span className="text-[#168DAB]">compounds.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative mt-10 border-l-2 border-[#168DAB]/30 pl-7">
            <span className="absolute -left-2 top-1 grid h-4 w-4 place-items-center rounded-full bg-[#168DAB] ring-8 ring-[#168DAB]/15" />
            <article className="journey-card rounded-2xl border p-6 transition duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-3 text-[#168DAB]">
                <span className="rounded-xl border border-[#168DAB]/30 bg-[#e5f5f9] p-2 text-[#168DAB]">
                  <BriefcaseBusiness size={18} />
                </span>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#168DAB]">
                  Jan 2024 – May 2024
                </p>
              </div>
              <h3 className="mt-3 text-xl font-semibold text-[#18324A]">Python Full Stack Development Intern</h3>
              <p className="mt-1 text-sm font-medium text-[#496779]">Sattva Infotech</p>
              <p className="mt-4 text-xs sm:text-sm leading-6 text-[#496779]">
                Developed and maintained responsive web pages following MVC design principles, built backend Python components, and collaborated in an Agile team setting to deliver scalable features.
              </p>
            </article>
          </div>
        </Reveal>
      </div>

      {/* Education */}
      <div id="education">
        <Reveal>
          <p className="eyebrow">06 — Education</p>
          <h2 className="section-title">
            Always<br />
            <span className="text-[#168DAB]">learning.</span>
          </h2>
        </Reveal>
        <div className="mt-10 space-y-4">
          {education.map((item, i) => {
            const isSelected = Boolean(activeGpa[i]);
            return (
              <Reveal key={item.org} delay={i * 0.12}>
                <article className="journey-card relative overflow-hidden rounded-2xl border p-6 shadow-lg transition duration-300 hover:-translate-y-1">
                  <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#f8c95c] to-[#e76f51]" />
                  <div className="flex gap-4 sm:gap-5">
                    <span className="mt-0.5 shrink-0 rounded-xl border border-[#168DAB]/30 bg-[#e5f5f9] p-2.5 text-[#168DAB]">
                      <GraduationCap size={22} />
                    </span>
                    <div>
                      <span className="text-xs font-semibold text-[#168DAB]">{item.years}</span>
                      <h3 className="mt-1 text-lg font-semibold text-[#18324A]">{item.title}</h3>
                      <p className="text-sm font-medium text-[#496779]">{item.org}</p>
                      <p className="mt-3 text-xs leading-5 text-[#587184]">{item.coursework}</p>
                      <button
                        type="button"
                        onClick={() => toggleGpa(i)}
                        title="Click to toggle GPA highlight"
                        aria-label={`Toggle highlight for ${item.meta}`}
                        className={`mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-all duration-200 select-none shadow-sm ${
                          isSelected
                            ? 'border-[#168DAB] bg-[#168DAB] text-white ring-2 ring-[#168DAB]/30 scale-105'
                            : 'border-[#168DAB]/35 bg-[#e0f4f8] text-[#0d596c] hover:border-[#168DAB] hover:bg-[#168DAB] hover:text-white'
                        }`}
                      >
                        <Award size={14} className={isSelected ? 'text-white' : 'text-[#168DAB]'} />
                        <span className="font-extrabold tracking-wide">{item.meta}</span>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
