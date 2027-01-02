import React, { useEffect, useRef, useState } from 'react';
import CradleText from './CradleText';
import DynamicText from './DynamicText';
import TypewriterTitle from './TypewriterTitle';
import EyeFollowButton from './EyeFollowButton';
import NudgeButton from './NudgeButton';
import { useNavigation } from '../context/NavigationContext';
import { createWalkFilm, stillUrl, KEY } from '../lib/walkFilm';

// `frame` is the matching photograph in the walking film (lib/walkFilm.js)
const STAGES = [
  { week: 4, frame: 0, length: '2 mm', weight: 'under 0.1 g', title: 'A poppy seed',
    text: 'The embryo settles into the lining of the womb and the neural tube begins to form.' },
  { week: 8, frame: 16, length: '16 mm', weight: '1 g', title: 'A beating heart',
    text: 'The heart is beating. Limb buds, spine and the first features of a face appear.' },
  { week: 12, frame: 32, length: '60 mm', weight: '14 g', title: 'Fingers and toes',
    text: 'Now called a fetus. Fingers, toes and vocal cords are developing.' },
  { week: 20, frame: 48, length: '250 mm', weight: '300 g', title: 'The first kicks',
    text: 'Many mothers feel movement around now, and the baby can hear a heartbeat.' },
  { week: 28, frame: 64, length: '360 mm', weight: '1 kg', title: 'Eyes open',
    text: 'The baby opens their eyes and practises breathing as the lungs mature.' },
  { week: 40, frame: 96, length: '510 mm', weight: '3.4 kg', title: 'Ready to meet you',
    text: 'Full term, and ready for birth.' },
];

// The edit: at each point of the scroll (0-1), which film frame shows, how far along she is,
// and how close the camera is. Values in between are interpolated.
const EDIT = [
  { at: 0, frame: 0, week: 4, zoom: 1 },
  { at: 0.2, frame: 10, week: 4, zoom: 1 },
  { at: 0.3, frame: 16, week: 8, zoom: 1.2 },
  { at: 0.43, frame: 32, week: 12, zoom: 1.35 },
  { at: 0.57, frame: 48, week: 20, zoom: 1.35 },
  { at: 0.71, frame: 64, week: 28, zoom: 1.25 },
  { at: 0.81, frame: 80, week: 34, zoom: 1.1 },
  { at: 0.93, frame: 96, week: 40, zoom: 1 },
  { at: 1, frame: 96, week: 40, zoom: 1 },
];
const CUTS = [0.09, 0.24, 0.37, 0.5, 0.64, 0.85]; // where each stage's caption comes in

// Same as the `side` screen in tailwind.config.js
const SIDE_BY_SIDE = '(min-width: 1024px), (max-height: 480px) and (min-width: 560px)';

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

function cutAt(p) {
  const i = Math.max(1, EDIT.findIndex((k) => k.at >= p));
  const [from, to] = [EDIT[i - 1], EDIT[i]];
  const t = clamp((p - from.at) / (to.at - from.at));
  const mix = (key) => from[key] + (to[key] - from[key]) * t;
  return { frame: mix('frame'), week: mix('week'), zoom: mix('zoom') };
}

function HeroCopy() {
  const { navigate } = useNavigation();

  return (
    <div className="text-left">
      <div className="inline-block landscape-phone:hidden mb-2 sm:mb-5 max-w-full overflow-visible">
        <CradleText
          text="ABC Advanced Birth Care Hospital"
          className="justify-start"
          textColor="text-[#16283d]"
          stageClassName="px-0.5 text-[13px] sm:text-base md:text-xl lg:text-2xl font-bold tracking-tight text-[#16283d]"
          railClassName="bg-slate-300 h-[1.5px]"
          threadClassName="bg-slate-400/80"
          underline={false}
          intro={true}
          bounce={0.96}
        />
      </div>

      <h1 className="text-[1.9rem] sm:text-4xl md:text-5xl xl:text-6xl font-black text-hospital-primary tracking-[-0.035em] leading-[1.12] mb-3 sm:mb-6 landscape-phone:mb-2 landscape-phone:text-3xl overflow-visible">
        <span className="relative inline-block overflow-visible whitespace-nowrap">
          <DynamicText
            words={['Empowering Care', 'Compassionate Care', 'Advanced Care', 'Maternal Care']}
            mode="morph"
            interval={3200}
            animateEntrance={true}
            className="font-black text-hospital-primary tracking-[-0.035em]"
          />
        </span>
      </h1>

      <div className="mb-4 sm:mb-8 landscape-phone:mb-3 max-w-xl">
        <TypewriterTitle
          sequences={[
            {
              text: 'Compassionate care for women, mothers and children in Khammam — from family planning to every milestone. One continuum of care under one roof.',
              deleteAfter: false,
            },
          ]}
          typingSpeed={24}
          startDelay={300}
          naturalVariance={true}
          autoLoop={false}
          as="p"
          className="justify-start text-left"
          textClassName="text-sm sm:text-lg landscape-phone:text-sm text-slate-600 leading-relaxed font-normal"
        />
      </div>

      <div className="flex flex-row items-center gap-2 sm:gap-4 max-w-full overflow-visible origin-left [@media(max-width:359px)]:scale-90">
        <EyeFollowButton
          text="Contact Us"
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            navigate('/contact');
          }}
        />
        <NudgeButton
          text="Explore Care Options"
          href="#care-options"
          buttonColor="#ffd6e8"
          textColor="#841347"
          arrowColor="#841347"
        />
      </div>

      <div className="hidden sm:grid landscape-phone:hidden grid-cols-3 gap-3 mt-8 pt-6 border-t border-[#841347]/15 max-w-lg">
        {[
          ['19+ Yrs', 'Expert Specialists', 'text-hospital-primary'],
          ['24/7', 'Level-III NICU', 'text-hospital-azure'],
          ['7 Centres', 'Of Excellence', 'text-hospital-rose'],
        ].map(([value, label, color]) => (
          <div key={label} className="flex flex-col">
            <span className={`text-2xl font-extrabold ${color}`}>{value}</span>
            <span className="text-xs font-semibold text-slate-600">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StageCopy({ stage }) {
  return (
    <>
      <h2 className="text-3xl sm:text-5xl landscape-phone:text-3xl font-black text-hospital-primary tracking-tight">{stage.title}</h2>
      <p className="mt-3 max-w-[40ch] text-base sm:text-xl landscape-phone:text-base text-slate-600 leading-relaxed">{stage.text}</p>
      <dl className="mt-4 sm:mt-6 flex gap-8">
        {[['Length', stage.length], ['Weight', stage.weight]].map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-slate-600">{label}</dt>
            <dd className="text-lg font-extrabold text-hospital-primary">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function Still({ stage, className = '' }) {
  return (
    <img
      src={stillUrl(stage.frame)}
      alt={`Illustration of a mother ${stage.week} weeks pregnant, with the baby visible in the womb`}
      width="900"
      height="1080"
      className={className}
    />
  );
}

// Reduced motion, or a browser that cannot play the film: the same story as a plain page
function StillHero() {
  return (
    <section className="bg-[#F9E9EF] pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <HeroCopy />
          <Still stage={STAGES[STAGES.length - 1]} className="mx-auto w-full max-w-[520px] h-auto" />
        </div>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {STAGES.map((s) => (
            <div key={s.week}>
              <Still stage={s} className="w-full max-w-[300px] h-auto" />
              <p className="font-bold text-[#841347]">{s.week} weeks</p>
              <StageCopy stage={s} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const copyRef = useRef(null);
  const tapeRef = useRef(null);
  const markRef = useRef(null);
  const weekRef = useRef(null);
  const [active, setActive] = useState(-1); // -1 while the opening copy is showing
  const [still, setStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (still) return;
    let film;
    let raf = 0;
    let cancelled = false;
    let last = 0;
    let lastScroll = 0;
    let target = 0; // where the scroll is
    let p = 0; // where the story is, easing after it
    let frame = 0; // where her step is
    let clearance = 1; // stacked layouts: how far she shrinks to stand clear of the opening copy

    const measure = () => {
      const section = sectionRef.current;
      const canvas = canvasRef.current;
      const copy = copyRef.current;
      target = clamp(-section.getBoundingClientRect().top / (section.offsetHeight - window.innerHeight));
      const copyEnd = copy.parentElement.offsetTop + copy.offsetHeight + 12;
      const room = canvas.offsetTop + canvas.offsetHeight - copyEnd;
      clearance = window.matchMedia(SIDE_BY_SIDE).matches ? 1 : clamp(room / canvas.offsetHeight, 0.3, 1);
    };

    const render = () => {
      const { week, zoom } = cutAt(p);
      film?.show(frame, zoom);
      const opening = clamp(1 - p / 0.075);
      copyRef.current.style.opacity = opening;
      copyRef.current.style.visibility = opening ? 'visible' : 'hidden';
      copyRef.current.style.transform = `translateY(${-40 * (1 - opening)}px)`;
      canvasRef.current.style.transform = `scale(${1 - (1 - clearance) * clamp(1 - (p - 0.04) / 0.08)})`;
      tapeRef.current.style.opacity = clamp((p - 0.06) / 0.05);
      markRef.current.style.left = `${(week / 40) * 100}%`;
      weekRef.current.style.transform = `translateX(${(-week / 40) * 100}%)`;
      weekRef.current.textContent = `${Math.round(week)} weeks`;
      setActive(CUTS.filter((cut) => p >= cut).length - 1);
    };

    const tick = (now) => {
      const dt = Math.min(50, now - last);
      last = now;
      p += (target - p) * (1 - Math.exp(-dt / 90));
      if (Math.abs(target - p) < 0.0004) p = target;
      // While scrolling her step follows the story; once it stops she finishes it on a sharp photograph
      const resting = now - lastScroll > 180;
      const goal = resting ? Math.round(cutAt(p).frame / KEY) * KEY : cutAt(p).frame;
      frame += (goal - frame) * (1 - Math.exp(-dt / (resting ? 200 : 60)));
      if (Math.abs(goal - frame) < 0.05) frame = goal;
      render();
      raf = resting && p === target && frame === goal ? 0 : requestAnimationFrame(tick);
    };

    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const before = target;
      measure();
      if (target === before) return;
      lastScroll = performance.now();
      wake();
    };
    const onResize = () => {
      measure();
      wake();
    };

    measure();
    p = target;
    frame = Math.round(cutAt(p).frame / KEY) * KEY;
    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    // The opening copy types itself out, so its height changes after load
    const observer = new ResizeObserver(onResize);
    observer.observe(copyRef.current);

    createWalkFilm(canvasRef.current)
      .then((created) => {
        if (cancelled) {
          created.dispose();
          return;
        }
        film = created;
        render();
      })
      .catch(() => !cancelled && setStill(true));

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      film?.dispose();
    };
  }, [still]);

  if (still) return <StillHero />;

  return (
    <section ref={sectionRef} className="relative h-[520svh] bg-[#F9E9EF]" aria-label="Introduction and growth week by week">
      <div className="sticky top-0 h-screen supports-[height:100svh]:h-[100svh] min-h-[540px] side:min-h-0 overflow-hidden">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute left-0 top-[max(37%,300px)] h-[calc(90%-max(37%,300px))] w-full origin-bottom side:left-[46%] side:top-[10%] side:h-[90%] side:w-[54%]"
        />

        <div className="pointer-events-none relative h-full max-w-7xl mx-auto">
          <div className="absolute inset-x-4 top-20 sm:inset-x-6 sm:top-24 side:inset-y-0 side:left-8 side:right-auto side:flex side:w-[50%] side:items-center">
            <div ref={copyRef} className="pointer-events-auto side:pt-16 landscape-phone:pt-14">
              <HeroCopy />
            </div>
          </div>

          {STAGES.map((s, i) => (
            <div
              key={s.week}
              className={`absolute inset-x-4 top-28 transition-[opacity,transform,visibility] sm:inset-x-6 side:left-8 side:right-auto side:top-[30%] side:w-[46%] ${
                active === i ? 'visible translate-y-0 opacity-100 delay-150 duration-300' : 'invisible translate-y-4 opacity-0 duration-150'
              }`}
            >
              <StageCopy stage={s} />
            </div>
          ))}

          {/* A tape measure: fundal height in cm roughly matches weeks of pregnancy */}
          <div ref={tapeRef} aria-hidden="true" className="absolute inset-x-4 bottom-8 opacity-0 sm:inset-x-6 side:left-8 side:right-[52%]">
            <div className="relative h-6">
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between">
                {Array.from({ length: 41 }, (_, i) => (
                  <span key={i} className={`w-px bg-[#841347]/60 ${i % 10 === 0 ? 'h-5' : i % 5 === 0 ? 'h-3.5' : 'h-2'}`} />
                ))}
              </div>
              <div ref={markRef} className="absolute bottom-0 h-7 w-[3px] -translate-x-1/2 rounded-full bg-[#841347]">
                <span ref={weekRef} className="absolute bottom-8 left-0 whitespace-nowrap text-lg font-extrabold text-[#841347]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
