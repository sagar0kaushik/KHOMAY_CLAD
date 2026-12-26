import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import SquashToggle from './SquashToggle';
import FacadeCanvas, { type Surface } from './FacadeCanvas';

const surfaces: Surface[] = ['Louvers', 'Wave fins', 'Coin matrix', 'Scales', 'Pyramids'];
const finishes = [['Gold', '#b59a52'], ['Copper', '#a9633a'], ['Bronze', '#8c6a3c'], ['Graphite', '#565a61'], ['Silver', '#a9adb3']];

// Openings cut into the dark mask: these show the chosen cladding on the house.
const cladding = 'M305 60H470V430H305Z M490 60H900V100H490Z M490 190H900V222H490Z M490 312H900V344H490Z';
const windows = [[520, 112], [650, 112], [780, 112], [520, 234], [650, 234], [780, 234]];

// A house elevation: pick a cladding and finish, then switch the lights on.
export default function DesktopHero() {
  const [surface, setSurface] = useState<Surface>('Coin matrix');
  const [finish, setFinish] = useState(finishes[0]);
  const [lit, setLit] = useState(false);
  return (
    <section className="h-screen min-h-[660px] flex flex-col gap-4 px-8 xl:px-12 py-6">
      <header className="flex items-center justify-between">
        <Link to="/" aria-label="KHOMAY CLAD home"><img src="/khomay-clad-white.png" alt="KHOMAY CLAD" width="792" height="132" className="w-24 h-auto" /></Link>
        <ThemeToggle />
      </header>
      <div className="flex items-end justify-between gap-8">
        <p className="text-4xl xl:text-6xl font-light leading-[1.05] text-white">Your house front,<br />designed in metal.</p>
        <div className="flex gap-3 pb-1">
          <Link to="/send-a-drawing" className="hero-button is-solid">Design my elevation <ArrowRight size={16} /></Link>
          <Link to="/projects" className="hero-button">See real projects <ArrowRight size={16} /></Link>
        </div>
      </div>
      <div className="on-media relative flex-1 min-h-0 overflow-hidden rounded-[32px] bg-[#0b0d14] cursor-crosshair">
        <FacadeCanvas surface={surface} colour={finish[1]} />
        <svg viewBox="0 0 1200 480" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none">
          <path fillRule="evenodd" fill="#0b0d14" d={`M0 0H1200V480H0Z ${cladding}`} />
          <path fill="#1b1d25" d="M290 45H915V60H290Z M470 60H490V430H470Z M900 60H915V430H900Z M490 100H900V190H490Z M490 222H900V312H490Z M490 344H900V430H490Z" />
          {windows.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="100" height="66" rx="2" fill={lit ? '#ffcf7a' : '#26334a'} style={{ transition: 'fill .7s' }} />)}
          {[176, 298].map(y => <path key={y} d={`M500 ${y}H890`} stroke="#aeb9cc" strokeOpacity=".5" strokeWidth="3" />)}
          <rect x="520" y="356" width="90" height="74" fill={lit ? '#e9a94f' : '#141720'} style={{ transition: 'fill .7s' }} />
          <path d="M640 362H880V430H640Z" fill="#262a35" />
          <path d="M0 430H1200V480H0Z" fill="#14161d" />
        </svg>
        <button type="button" aria-pressed={lit} onClick={() => setLit(!lit)} className="absolute right-5 top-5 rounded-full border border-white/20 bg-black/50 px-5 py-2.5 text-sm text-white backdrop-blur-md">{lit ? 'Lights off' : 'Evening lights'}</button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        <SquashToggle label="Cladding" options={surfaces} value={surface} onChange={setSurface} />
        <div role="group" aria-label="Finish preview" className="flex items-center gap-2">
          {finishes.map(f => (
            <button key={f[0]} type="button" title={f[0]} aria-label={f[0]} aria-pressed={f === finish} onClick={() => setFinish(f)} className={`w-9 h-9 rounded-full border-2 p-[2px] ${f === finish ? 'border-[#295bff]' : 'border-white/20'}`}>
              <span className="on-media block w-full h-full rounded-full" style={{ background: f[1] }} />
            </button>
          ))}
        </div>
        <p className="text-xs text-neutral-500">Illustrative preview</p>
      </div>
    </section>
  );
}
