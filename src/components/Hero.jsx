import React, { useEffect, useRef, useState } from 'react';
import CradleText from './CradleText';
import DynamicText from './DynamicText';
import TypewriterTitle from './TypewriterTitle';
import EyeFollowButton from './EyeFollowButton';
import NudgeButton from './NudgeButton';
import { useNavigation } from '../context/NavigationContext';
import { usePinProgress } from '../lib/pin';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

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

// The scroll does everything: it walks her forward while the baby forms inside her, from a seed to full term,
// is born, and ends up in her arms. Stop scrolling and she stands still. Drawn by lib/motherScene.js.
function MotherScene({ trackRef, stageRef }) {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const [state, setState] = useState('loading'); // loading | live | still

  usePinProgress(trackRef, stageRef, (p) => sceneRef.current?.setProgress(p), 0.5);

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION).matches) {
      setState('still');
      return;
    }
    let cancelled = false;
    import('../lib/motherScene')
      .then(({ createMotherScene }) => createMotherScene(canvasRef.current, boxRef.current))
      .then((scene) => {
        if (cancelled) return scene.dispose();
        sceneRef.current = scene;
        setState('live');
      })
      .catch(() => !cancelled && setState('still'));
    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  return (
    <div
      ref={boxRef}
      role="img"
      aria-label="A mother walking through her pregnancy with her baby growing inside her, then holding her newborn in her arms"
      className="relative h-full w-full"
    >
      <canvas ref={canvasRef} className="absolute bottom-0 left-1/2 -translate-x-1/2" />
      {state !== 'live' && (
        <img
          src={state === 'still' ? '/mother/baby.jpg' : '/mother/poster.jpg'}
          alt=""
          className="absolute inset-0 h-full w-full object-contain object-bottom"
        />
      )}
    </div>
  );
}

export default function Hero() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);

  return (
    <section ref={trackRef} className="relative h-[520vh] bg-blush motion-reduce:h-auto" aria-label="Introduction">
      <div
        ref={stageRef}
        className="sticky top-0 h-screen supports-[height:100svh]:h-[100svh] min-h-[640px] side:min-h-[540px] landscape-phone:min-h-[340px] overflow-hidden"
      >
        <div className="relative mx-auto flex h-full max-w-7xl flex-col px-4 pt-20 sm:px-6 sm:pt-24 side:flex-row side:items-center side:px-8 side:pt-0">
          <div className="relative z-10 shrink-0 side:w-[50%] side:pt-16 landscape-phone:pt-14">
            <HeroCopy />
          </div>
          <div className="min-h-0 w-full flex-1 pt-3 side:h-full side:pt-24 landscape-phone:pt-14">
            <MotherScene trackRef={trackRef} stageRef={stageRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
