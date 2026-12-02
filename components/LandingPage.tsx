'use client';

import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import type { Station } from '@/lib/labStore';
import { soundFx } from '@/lib/soundEffects';
import { useInstall, enterImmersive } from '@/lib/pwa';
import ProgressModal from '@/components/ProgressModal';
import { EXPERIMENTS } from '@/lib/experiments';
import { PRACTICAL_META, SUBJECT_ORDER } from '@/lib/practicalMeta';

interface LandingPageProps {
  onEnterLab: (initialStation?: Station) => void;
  onDirectOpenMicroscope: () => void;
}

const display = { fontFamily: '"Space Grotesk", Inter, system-ui, sans-serif', letterSpacing: '-0.03em' };

const STEPS = [
  { n: '01', title: 'Walk up to Dr. Curie', body: 'She runs the lab. Tell her what you want to practise and she takes you to the bench.' },
  { n: '02', title: 'Do it with your own hands', body: 'Fill the burette, focus the microscope, wire the circuit. Make mistakes and see what they do to your result.' },
  { n: '03', title: 'Get marked like the exam', body: 'Your readings, technique and safety are scored, and she tells you exactly what to do better next time.' },
];

const TILE = 'rounded-[28px] border border-[#26372F] bg-[#14211E]';

export default function LandingPage({ onEnterLab }: LandingPageProps) {
  const { mode: installMode, install } = useInstall();
  const [showIosHelp, setShowIosHelp] = React.useState(false);
  const [showProgress, setShowProgress] = React.useState(false);

  const start = (station?: Station) => {
    soundFx.playSuccessChime();
    enterImmersive(); // phones: fullscreen + landscape, like a game (no-op on desktop)
    onEnterLab(station);
  };

  return (
    <div className="min-h-screen bg-[#0C1513] text-[#EEF2EC]">
      {showProgress && <ProgressModal onClose={() => setShowProgress(false)} />}
      {showIosHelp && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-6" onClick={() => setShowIosHelp(false)}>
          <div className={`max-w-sm ${TILE} p-6 text-sm text-[#9AABA4]`}>
            <p className="font-semibold text-[#EEF2EC] mb-2">Install LabBridge on your iPhone</p>
            <p>In Safari, tap <b className="text-[#EEF2EC]">Share</b>, then <b className="text-[#EEF2EC]">Add to Home Screen</b>. It opens full screen like an app.</p>
          </div>
        </div>
      )}

      <header className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <span className="text-xl font-bold flex items-center gap-2" style={display}>
          <span className="w-2.5 h-2.5 rounded-full bg-[#C8F25C]" aria-hidden /> LabBridge
        </span>
        <nav className="flex items-center gap-1 sm:gap-2 text-sm">
          <button onClick={() => setShowProgress(true)} className="px-3 min-h-10 rounded-full text-[#9AABA4] hover:text-[#EEF2EC]">My progress</button>
          {installMode && (
            <button onClick={() => (installMode === 'prompt' ? install() : setShowIosHelp(true))} className="hidden sm:flex items-center gap-1.5 px-3 min-h-10 rounded-full text-[#9AABA4] hover:text-[#EEF2EC]">
              <Download className="w-4 h-4" /> Install
            </button>
          )}
          <button onClick={() => start()} className="px-5 min-h-10 rounded-full bg-[#C8F25C] text-[#0C1513] font-semibold hover:bg-[#B5E04A]">Enter the lab</button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-[32px] border border-[#26372F] mt-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/landing/lab.jpg" alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-40" loading="eager" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0C1513_0%,rgba(12,21,19,0.92)_50%,rgba(12,21,19,0.3)_100%)]" />
          <div className="relative px-6 sm:px-12 py-14 sm:py-24 max-w-3xl">
            <p className="text-sm font-semibold text-[#C8F25C]">For students who don’t have a science lab</p>
            <h1 className="mt-4 text-[2.9rem] sm:text-7xl font-bold leading-[0.98]" style={display}>
              A science lab in every <span className="text-[#C8F25C]">student’s pocket.</span>
            </h1>
            <p className="mt-6 text-[17px] sm:text-lg leading-relaxed text-[#9AABA4] max-w-xl">
              Practise titration, microscopy, flame tests, Ohm’s law and five more in a 3D lab that runs in your browser. Dr. Curie shows you what to do, explains why, and marks your work like an examiner.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button onClick={() => start()} className="group inline-flex items-center gap-2 px-6 min-h-12 rounded-full bg-[#C8F25C] text-[#0C1513] text-[15px] font-semibold hover:bg-[#B5E04A]">
                Enter the lab <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <a href="#practicals" className="px-6 min-h-12 inline-flex items-center rounded-full border border-[#26372F] bg-[#1B2B27] text-[15px] hover:bg-[#26372F]">See the practicals</a>
            </div>
            <p className="mt-5 text-[13px] text-[#6E7F78]">Free. No sign-up. Works on a laptop or a phone.</p>
          </div>
        </section>

        {/* Bento */}
        <section className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="col-span-2 md:col-span-1 md:row-span-2 rounded-[28px] bg-[#C8F25C] text-[#0C1513] p-7 flex flex-col justify-between min-h-[220px]">
            <p className="text-sm font-semibold text-[#2B3A1A]">Dr. Curie</p>
            <div>
              <h3 className="text-3xl font-bold leading-tight" style={display}>An AI lab manager who teaches the why.</h3>
              <p className="mt-3 text-[15px] text-[#2B3A1A]">She can show you a step, then lets you do it. Less help as you improve.</p>
            </div>
          </div>
          {[
            ['9', 'real practicals'],
            ['3', 'subjects: biology, chemistry, physics'],
            ['0', 'glassware broken'],
          ].map(([big, label]) => (
            <div key={label} className={`${TILE} p-7`}>
              <p className="text-6xl font-bold leading-none" style={display}>{big}</p>
              <p className="mt-3 text-[15px] text-[#9AABA4]">{label}</p>
            </div>
          ))}
          <div className={`${TILE} col-span-2 md:col-span-3 p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4`}>
            <div>
              <p className="text-sm font-semibold text-[#C8F25C]">Built for real conditions</p>
              <h3 className="mt-2 text-2xl font-semibold" style={display}>Runs on cheap phones. Keeps helping offline.</h3>
            </div>
            <p className="text-[15px] text-[#9AABA4] sm:max-w-xs">Install it like an app. Dr. Curie still guides you when the network drops.</p>
          </div>
        </section>

        {/* How it works */}
        <section className="mt-24">
          <p className="text-sm font-semibold text-[#C8F25C]">How it works</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold" style={display}>Watch less. Do more.</h2>
          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            {STEPS.map((s) => (
              <div key={s.n} className={`${TILE} p-7`}>
                <span className="text-sm font-semibold text-[#C8F25C]" style={display}>{s.n}</span>
                <h3 className="mt-6 text-xl font-semibold" style={display}>{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#9AABA4]">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Practicals */}
        <section id="practicals" className="mt-24 scroll-mt-6">
          <p className="text-sm font-semibold text-[#C8F25C]">The practicals</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold" style={display}>Nine practicals, three subjects.</h2>
          <p className="mt-4 text-[15px] text-[#9AABA4] max-w-xl">The ones that come up in school practical exams. Pick one to go straight to its bench.</p>
          <div className="mt-10 grid md:grid-cols-3 gap-4">
            {SUBJECT_ORDER.map((subject) => (
              <div key={subject} className={`${TILE} p-3`}>
                <h3 className="px-4 pt-4 pb-2 text-lg font-semibold capitalize" style={display}>{subject}</h3>
                <ul>
                  {EXPERIMENTS.filter((e) => PRACTICAL_META[e.id]?.subject === subject).map((e) => (
                    <li key={e.id}>
                      <button onClick={() => start(e.station)} className="group w-full text-left px-4 py-3.5 rounded-2xl hover:bg-[#1B2B27] flex items-start gap-3">
                        <span className="flex-1">
                          <span className="block text-[15px] font-medium group-hover:text-[#C8F25C]">{e.title}</span>
                          <span className="block text-[13px] text-[#9AABA4] mt-0.5">{PRACTICAL_META[e.id].learn}</span>
                        </span>
                        <span className="text-[12px] text-[#6E7F78] whitespace-nowrap pt-0.5">{PRACTICAL_META[e.id].minutes} min</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Closing */}
        <section className="mt-24 rounded-[32px] bg-[#C8F25C] text-[#0C1513] px-6 sm:px-12 py-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h2 className="text-4xl sm:text-5xl font-bold leading-[1.02] max-w-xl" style={display}>Ready before lab day.</h2>
          <button onClick={() => start()} className="self-start sm:self-auto inline-flex items-center gap-2 px-6 min-h-12 rounded-full bg-[#0C1513] text-[#EEF2EC] text-[15px] font-semibold hover:bg-[#14211E]">
            Enter the lab <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-5 sm:px-8 py-10 text-[13px] text-[#6E7F78] flex flex-wrap gap-2 justify-between">
        <span>LabBridge · a science lab for every student</span>
        <span>Built on AWS</span>
      </footer>
    </div>
  );
}
