import ViewportPortal from './ViewportPortal';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Shield, Trees, Layers, MapPin, Factory } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function ConceptToCreationJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const basePathRef = useRef<SVGPathElement>(null);
  const actPathRef = useRef<SVGPathElement>(null);
  const checkpointsRef = useRef<SVGGElement>(null);
  const trackerRef = useRef<SVGGElement>(null);
  const progressLabelRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let isCancelled = false;
    let st: ScrollTrigger | null = null;
    let R3: THREE.WebGLRenderer | null = null;
    let scene3: THREE.Scene | null = null;
    let cam: THREE.PerspectiveCamera;
    let sg: { g: THREE.Group; u: (p: number) => void }[] = [];
    let dirty = false;
    let ox = 2.4;

    const journeyEl = journeyRef.current;
    const svgEl = svgRef.current;
    const basePath = basePathRef.current;
    const actPath = actPathRef.current;
    const checkpointsGroup = checkpointsRef.current;
    const tracker = trackerRef.current;
    const progressLabel = progressLabelRef.current;
    const progressBar = progressBarRef.current;

    if (!journeyEl || !canvasEl || !svgEl || !basePath || !actPath || !checkpointsGroup || !tracker) {
      return;
    }

    const journey = journeyEl;
    const canvas = canvasEl;
    const svg = svgEl;
    const base = basePath;
    const act = actPath;
    const cpsG = checkpointsGroup;
    const trk = tracker;

    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const sm = (v: number) => {
      const clamped = cl(v);
      return clamped * clamped * (3 - 2 * clamped);
    };
    const rg = (p: number, a: number, b: number) => cl((p - a) / (b - a));

    /* Route coordinates */
    const R: Record<string, [number, number][]> = {
      d: [
        [0.5, 0], [0.06, 0.5], [0.3, 0.98], [0.78, 1.2], [0.94, 1.5],
        [0.62, 2.02], [0.27, 2.28], [0.43, 2.5], [0.7, 3.02], [0.9, 3.28],
        [0.8, 3.5], [0.46, 4],
      ],
      t: [
        [0.5, 0], [0.12, 0.5], [0.34, 1], [0.76, 1.22], [0.88, 1.5],
        [0.58, 2.04], [0.3, 2.3], [0.42, 2.5], [0.66, 3.02], [0.84, 3.28],
        [0.76, 3.5], [0.48, 4],
      ],
      m: [
        [0.5, 0], [0.1, 0.5], [0.5, 1.0], [0.9, 1.5], [0.55, 2.0],
        [0.2, 2.5], [0.6, 3.0], [0.88, 3.5], [0.5, 4],
      ],
    };

    const A = [0.35, 0.55, 0.25, 0.5, 0.4, 0.6, 0.3];
    const B = [0.7, 0.5, 0.85, 0.6, 0.8, 0.55, 0.9];
    let L = 0;
    let H = 0;
    let W = 0;
    let lut: [number, number][] = [];
    let cps: SVGCircleElement[] = [];
    let mode: 'd' | 't' | 'm' = 'd';
    const NS = 'http://www.w3.org/2000/svg';

    function lenAt(y: number) {
      if (!lut.length) return 0;
      let lo = 0;
      let hi = lut.length - 1;
      while (hi - lo > 1) {
        const m = (lo + hi) >> 1;
        if (lut[m][0] < y) {
          lo = m;
        } else {
          hi = m;
        }
      }
      const a = lut[lo];
      const b = lut[hi];
      const t = (y - a[0]) / ((b[0] - a[0]) || 1);
      return a[1] + (b[1] - a[1]) * cl(t);
    }

    function build() {
      if (isCancelled) return;
      W = journey.clientWidth || window.innerWidth;
      H = journey.clientHeight || window.innerHeight * 4;
      const sh = H / 4;
      const P = R[mode].map(([x, y]) => [x * W, y * sh]);

      svg.setAttribute('width', String(W));
      svg.setAttribute('height', String(H));
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

      let d = `M${P[0][0]} ${P[0][1]}`;
      for (let i = 1; i < P.length; i++) {
        const [a, b] = [P[i - 1], P[i]];
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        const k = A[i % 7];
        const q = B[(i + 3) % 7];
        d += `C${a[0] + dx * k * 0.3} ${a[1] + dy * q} ${b[0] - dx * A[(i + 2) % 7] * 0.3} ${b[1] - dy * B[i % 7]} ${b[0]} ${b[1]}`;
      }

      base.setAttribute('d', d);
      act.setAttribute('d', d);
      L = act.getTotalLength();
      act.style.strokeDasharray = String(L);

      // Optimized LUT with 150 points for fast non-blocking calculation
      lut = [];
      const lutSteps = 150;
      for (let i = 0; i <= lutSteps; i++) {
        const l = (L * i) / lutSteps;
        const p = act.getPointAtLength(l);
        lut.push([p.y, l]);
      }

      cpsG.innerHTML = '';
      cps = [];
      for (let s = 0; s < 4; s++) {
        const y = (s + 0.5) * sh;
        const l = lenAt(y);
        const p = act.getPointAtLength(l);
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', String(p.x));
        c.setAttribute('cy', String(p.y));
        c.setAttribute('r', '8');
        c.setAttribute('fill', '#050505');
        c.setAttribute('stroke', '#A5A8AE');
        c.setAttribute('stroke-width', '2');
        cpsG.appendChild(c);
        cps.push(c);
      }

      sizeGL();
      render();
    }

    const O = (
      c: THREE.ColorRepresentation,
      m = 0.6,
      r = 0.4,
      x: Partial<THREE.MeshStandardMaterialParameters> = {}
    ) => new THREE.MeshStandardMaterial(Object.assign({ color: c, metalness: m, roughness: r }, x));

    const BLUE = 0x295bff;
    const SIL = 0xc9ccd2;

    // Fast lightweight canvas textures (128x128)
    function cv(f: (x: CanvasRenderingContext2D) => void) {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const x = c.getContext('2d');
      if (x) f(x);
      const t = new THREE.CanvasTexture(c);
      t.anisotropy = 2;
      return t;
    }

    function init3D() {
      if (R3 || isCancelled) return;
      try {
        R3 = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch (err) {
        console.warn('WebGL init skipped:', err);
        return;
      }

      cam = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      cam.position.set(0, 0.4, 8);
      cam.lookAt(0, 0, 0);

      scene3 = new THREE.Scene();
      scene3.add(new THREE.AmbientLight(0xffffff, 0.65));

      const d1 = new THREE.DirectionalLight(0xffffff, 1.8);
      d1.position.set(3, 4, 5);
      scene3.add(d1);

      const d2 = new THREE.DirectionalLight(0x88a4ff, 1.2);
      d2.position.set(-4, 1, 3);
      scene3.add(d2);

      const d3 = new THREE.DirectionalLight(0xffffff, 0.8);
      d3.position.set(0, -2, -4);
      scene3.add(d3);

      const mk = (f: (g: THREE.Group) => { u: (p: number) => void }) => {
        const g = new THREE.Group();
        g.visible = false;
        scene3?.add(g);
        return Object.assign({ g }, f(g));
      };

      sg = [mk(s1), mk(s2), mk(s3), mk(s4)];
      sizeGL();
      dirty = true;
    }

    function s1(g: THREE.Group) {
      const brushed = cv((x) => {
        x.fillStyle = '#8e939b';
        x.fillRect(0, 0, 128, 128);
        x.fillStyle = 'rgba(255,255,255,0.15)';
        for (let i = 0; i < 80; i++) {
          x.fillRect(0, Math.random() * 128, 128, 1);
        }
      });

      const wpc = cv((x) => {
        x.fillStyle = '#6d5946';
        x.fillRect(0, 0, 128, 128);
        x.fillStyle = 'rgba(0,0,0,0.3)';
        for (let i = 0; i < 128; i += 12) {
          x.fillRect(i, 0, 2, 128);
        }
      });

      const perf = cv((x) => {
        x.fillStyle = '#b8bcc4';
        x.fillRect(0, 0, 128, 128);
        x.fillStyle = '#0a0a0a';
        for (let i = 10; i < 128; i += 20) {
          for (let j = 10; j < 128; j += 20) {
            x.beginPath();
            x.arc(i, j, 4, 0, Math.PI * 2);
            x.fill();
          }
        }
      });

      const mats = [
        O(0xd9dce0, 0.55, 0.25),
        O(0xffffff, 0.9, 0.35, { map: brushed }),
        O(0xffffff, 0.05, 0.85, { map: wpc }),
        O(0xffffff, 0.8, 0.4, { map: perf }),
      ];

      const ps = mats.map((m) => {
        const p = new THREE.Mesh(new THREE.BoxGeometry(1, 1.55, 0.06), m);
        g.add(p);
        return p;
      });

      return {
        u(p: number) {
          const sep = sm(rg(p, 0.05, 0.5));
          const rv = sm(rg(p, 0.3, 0.9));
          ps.forEach((m, i) => {
            m.position.set((i - 1.5) * 1.18 * sep, 0, (i - 1.5) * 0.1 * (1 - sep));
            m.rotation.y = 0.5 * sep * (i % 2 ? -1 : 1) * 0.5 + p * 0.6 - 0.3;
            m.rotation.x = 0.1 * Math.sin(p * 3 + i);
            m.material.color.setScalar(i ? 0.12 + 0.88 * rv : 1);
          });
        },
      };
    }

    function s2(g: THREE.Group) {
      const F = 6;
      const fh = 0.36;
      const fw = 1.5;
      const fd = 1;
      const gr = new THREE.GridHelper(3.4, 16, 0x295bff, 0x2a3358);
      gr.position.y = -1.15;
      g.add(gr);

      const sol = O(SIL, 0.7, 0.35, { transparent: true, opacity: 0 });
      const wm = new THREE.LineBasicMaterial({ color: 0xf5f5f5 });
      const fl: THREE.Group[] = [];
      const geo = new THREE.BoxGeometry(fw, fh, fd);
      const eg = new THREE.EdgesGeometry(geo);

      for (let i = 0; i < F; i++) {
        const f = new THREE.Group();
        f.position.y = -1.1 + i * fh + fh / 2;
        f.add(new THREE.LineSegments(eg, wm), new THREE.Mesh(geo, sol));
        g.add(f);
        fl.push(f);
      }

      const wg = new THREE.PlaneGeometry(0.16, 0.16);
      const wmat = new THREE.MeshBasicMaterial({ color: BLUE });
      const N = F * 8;
      const iw = new THREE.InstancedMesh(wg, wmat, N);
      const m4 = new THREE.Matrix4();
      let k = 0;

      for (let i = 0; i < F; i++) {
        for (let c = 0; c < 8; c++) {
          if (c < 4) {
            m4.identity();
          } else {
            m4.makeRotationY(Math.PI);
          }
          m4.setPosition(
            -0.56 + (c % 4) * 0.37 * (c < 4 ? 1 : -1),
            -1.1 + i * fh + fh / 2,
            (c < 4 ? 1 : -1) * (fd / 2 + 0.005)
          );
          iw.setMatrixAt(k++, m4);
        }
      }
      g.add(iw);

      return {
        u(p: number) {
          const e = rg(p, 0.28, 0.66);
          fl.forEach((f, i) => {
            const t = sm(rg(e, (i / F) * 0.7, (i / F) * 0.7 + 0.3));
            f.scale.y = Math.max(0.001, t);
            f.position.y = -1.1 + i * fh * t + (fh * t) / 2;
          });
          iw.count = Math.floor(N * sm(rg(p, 0.56, 0.82)));
          sol.opacity = 0.92 * sm(rg(p, 0.74, 1));
          gr.material.opacity = 1 - 0.7 * sm(rg(p, 0.3, 0.5));
          gr.material.transparent = true;
          g.rotation.y = -0.6 + p * 1.1;
          g.rotation.x = 0.08;
        },
      };
    }

    function s3(g: THREE.Group) {
      const cols = 8;
      const rows = 5;
      const sheet = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.5, 0.04), O(SIL, 0.85, 0.3));
      const pt: [number, number][] = [];
      g.add(sheet);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          pt.push([(-0.9 + c * 0.257) * (r % 2 ? -1 : 1), 0.55 - r * 0.275]);
        }
      }

      const hm = new THREE.MeshBasicMaterial({ color: 0x050505 });
      const holes = new THREE.InstancedMesh(new THREE.CircleGeometry(0.07, 16), hm, pt.length);
      const m4 = new THREE.Matrix4();
      pt.forEach((q, i) => {
        m4.setPosition(q[0], q[1], 0.022);
        holes.setMatrixAt(i, m4);
      });
      holes.count = 0;
      g.add(holes);

      const tool = new THREE.Mesh(
        new THREE.ConeGeometry(0.07, 0.38, 16),
        O(BLUE, 0.4, 0.3, { emissive: BLUE, emissiveIntensity: 0.5 })
      );
      tool.rotation.x = Math.PI;
      g.add(tool);

      return {
        u(p: number) {
          const a = sm(rg(p, 0, 0.16));
          const cut = rg(p, 0.16, 0.74);
          const n = cut * (pt.length - 1);
          const i = Math.floor(n);
          const f = n - i;
          const A = pt[i];
          const Bp = pt[Math.min(i + 1, pt.length - 1)];

          holes.count = Math.floor(cut * pt.length);
          sheet.scale.set(a, a, 1);
          tool.position.set(A[0] + (Bp[0] - A[0]) * f, A[1] + (Bp[1] - A[1]) * f, 0.3);
          tool.visible = cut > 0 && cut < 1;

          const l = sm(rg(p, 0.78, 1));
          g.position.z = l * 0.9;
          g.rotation.set(-0.15 + l * 0.25, -0.2 + l * 0.7, 0);
        },
      };
    }

    function s4(g: THREE.Group) {
      const bw = 1.5;
      const bh = 2.5;
      const bd = 1;
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(bw, bh, bd),
        O(0x2b2e34, 0.2, 0.8, { transparent: true, opacity: 0 })
      );
      const rails: THREE.Mesh[] = [];
      const pn: THREE.Mesh[] = [];
      g.add(body);

      const rg_ = new THREE.BoxGeometry(0.04, bh, 0.05);
      const rm_ = O(0x888c94, 0.9, 0.4);
      for (let i = 0; i < 5; i++) {
        const r = new THREE.Mesh(rg_, rm_);
        r.position.set(-0.6 + i * 0.3, 0, bd / 2 + 0.03);
        g.add(r);
        rails.push(r);
      }

      const pg = new THREE.BoxGeometry(0.27, 0.4, 0.03);
      const pm = O(0xcfd2d8, 0.85, 0.3);
      for (let c = 0; c < 4; c++) {
        for (let r = 0; r < 6; r++) {
          const m = new THREE.Mesh(pg, pm);
          m.userData = {
            x: -0.45 + c * 0.3,
            y: -1.05 + r * 0.42,
            s: (c * 6 + r) / 24,
            j: (((c * 7 + r * 3) % 5) - 2) * 0.4,
          };
          g.add(m);
          pn.push(m);
        }
      }

      return {
        u(p: number) {
          const a = sm(rg(p, 0, 0.15));
          body.material.opacity = a;
          body.scale.setScalar(0.8 + 0.2 * a);

          rails.forEach((r, i) => {
            const t = sm(rg(p, 0.14 + i * 0.03, 0.3 + i * 0.03));
            r.scale.y = Math.max(0.001, t);
          });

          pn.forEach((m) => {
            const d = m.userData;
            const t = sm(rg(p, 0.3 + d.s * 0.35, 0.45 + d.s * 0.35));
            const e = 1 - t;
            m.position.set(d.x + d.j * e, d.y + e * 0.5, bd / 2 + 0.07 + e * 1.4);
            m.rotation.set(e * d.j, e * d.j * 0.8, 0);
            m.visible = t > 0;
          });

          g.rotation.y = -0.45 + p * 0.6;
          g.scale.setScalar(1 + 0.08 * sm(rg(p, 0.8, 1)));
        },
      };
    }

    function sizeGL() {
      if (!R3 || isCancelled) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      R3.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      R3.setSize(w, h, false);
      cam.aspect = w / h;
      cam.fov = w < 640 ? 42 : 35;
      cam.updateProjectionMatrix();
      ox = w < 640 ? 0 : w < 1024 ? 1.7 : 2.4;
      dirty = true;
    }

    const side = [1, -1, 1, -1];
    const S = { p: 0 };

    function render() {
      if (isCancelled) return;
      const p = S.p;
      const y = p * H;
      const len = lenAt(y);
      act.style.strokeDashoffset = String(L - len);

      const pt = act.getPointAtLength(len);
      trk.setAttribute('transform', `translate(${pt.x} ${pt.y})`);

      const q = p * 4;
      const idx = Math.min(3, Math.floor(q));

      cps.forEach((c, i) => {
        const on = q >= i + 0.5;
        c.setAttribute('fill', on ? '#295BFF' : '#050505');
        c.setAttribute('stroke', on ? '#295BFF' : '#A5A8AE');
      });

      if (progressLabel) {
        progressLabel.textContent = `0${idx + 1} / 04`;
      }
      if (progressBar) {
        progressBar.style.transform = `scaleX(${p})`;
      }

      cardsRef.current.forEach((c, i) => {
        if (!c) return;
        const x = q - i;
        const v = sm(rg(x, 0.12, 0.3)) * sm(rg(1.02 - x, 0, 0.2));
        c.style.opacity = String(v);
        c.style.pointerEvents = v > 0.5 ? 'auto' : 'none';
      });

      if (!sg.length) return;
      const mob = window.innerWidth < 640;

      sg.forEach((s, i) => {
        const x = q - i;
        let v = cl(Math.min((x + 0.05) / 0.2, (1.05 - x) / 0.2));
        if (i === 3 && x > 1) v = 1;
        if (i === 0 && x < 0) v = 0;

        s.g.visible = v > 0.01;
        if (!s.g.visible) return;

        s.u(cl(rg(x, 0.04, 0.96)));
        const e = sm(v);
        s.g.scale.multiplyScalar(0).addScalar(0.0001);
        s.g.scale.setScalar(
          Math.max(0.0001, (mob ? 0.62 : 1) * (0.6 + 0.4 * e) * (i === 3 ? 1 + 0.08 * sm(rg(x, 0.8, 1)) : 1))
        );
        s.g.position.set(mob ? 0 : side[i] * ox, mob ? 1.25 : 0, 0);
      });

      dirty = true;
    }

    const tickerCb = () => {
      if (dirty && R3 && scene3) {
        R3.render(scene3, cam);
        dirty = false;
      }
    };
    gsap.ticker.add(tickerCb);

    // Defer initialization with requestAnimationFrame to prevent freeze on route jump
    const mm = gsap.matchMedia();
    const animId = requestAnimationFrame(() => {
      if (isCancelled) return;

      mm.add(
        {
          d: '(min-width:1024px)',
          t: '(min-width:640px) and (max-width:1023px)',
          m: '(max-width:639px)',
        },
        (c) => {
          const k = c.conditions;
          mode = k?.d ? 'd' : k?.t ? 't' : 'm';
          S.p = 0;
          build();

          st = ScrollTrigger.create({
            trigger: journey,
            start: 'top center',
            end: 'bottom center',
            scrub: rm ? true : 0.8,
            invalidateOnRefresh: true,
            onRefresh: () => {
              build();
            },
            onToggle: (self) => {
              canvas.style.opacity = self.isActive ? '1' : '0';
            },
            onUpdate: (self) => {
              S.p = self.progress;
              render();
            },
          });

          return () => {
            if (st) st.kill();
          };
        }
      );
    });

    const onResize = () => {
      sizeGL();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);

    // Non-blocking IntersectionObserver to initialize 3D only when user scrolls near journey
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isCancelled) {
          io.disconnect();
          // Use requestIdleCallback or setTimeout to keep frame rate high
          setTimeout(() => {
            if (!isCancelled) {
              init3D();
              render();
            }
          }, 30);
        }
      },
      { rootMargin: '300px 0px' }
    );
    io.observe(journey);

    return () => {
      isCancelled = true;
      cancelAnimationFrame(animId);
      mm.revert();
      window.removeEventListener('resize', onResize);
      io.disconnect();
      if (st) st.kill();
      gsap.ticker.remove(tickerCb);
      if (scene3) {
        scene3.traverse((o: any) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) {
            if (Array.isArray(o.material)) {
              o.material.forEach((m: any) => m.dispose());
            } else {
              o.material.dispose();
            }
          }
        });
      }
      if (R3) {
        R3.dispose();
        R3.forceContextLoss();
      }
    };
  }, [canvasEl]);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden bg-[#050505]">
      {/* Fixed 3D WebGL Canvas with smooth GPU compositing */}
      <ViewportPortal><canvas
        ref={setCanvasEl}
        id="gl"
        className="fixed inset-0 w-screen h-screen pointer-events-none z-10 opacity-0 transition-opacity duration-700 will-change-transform"
      /></ViewportPortal>

      {/* Floating Progress Bar Pill on Scroll */}
      <div className="sticky top-24 z-30 mx-auto w-fit flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
        <span className="text-[10px] font-mono tracking-widest text-[#A5A8AE] uppercase">
          ELEVATION JOURNEY //
        </span>
        <span ref={progressLabelRef} className="text-xs font-mono font-medium text-white">
          01 / 04
        </span>
        <div className="w-16 h-[2px] bg-white/20 relative overflow-hidden rounded-full">
          <div
            ref={progressBarRef}
            className="absolute inset-0 bg-[#295BFF] origin-left transform scale-x-0 transition-transform duration-100"
          />
        </div>
      </div>

      {/* Header Intro */}
      <header className="min-h-[82vh] flex flex-col justify-end px-6 sm:px-12 lg:px-20 pb-20 max-w-7xl mx-auto relative z-20">
        <p className="text-[11px] font-mono tracking-[0.25em] text-[#A5A8AE] uppercase mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#295BFF] animate-pulse" />
          <span>Architectural Facade Engineering — Metal · WPC · ACP · HPL</span>
        </p>

        <h1 className="text-5xl sm:text-7xl lg:text-[7.5rem] font-medium tracking-tight uppercase leading-[0.92] text-white">
          <span className="block overflow-hidden">
            <span>From concept.</span>
          </span>
          <span className="block overflow-hidden pl-0 sm:pl-16 lg:pl-32">
            <span className="text-transparent" style={{ WebkitTextStroke: '1px #A5A8AE' }}>
              To{' '}
            </span>
            <span className="relative inline-block px-2 py-0.5 rounded-lg border border-white/20 bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-md">
              creation.
            </span>
          </span>
        </h1>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mt-10">
          <p className="max-w-md text-base sm:text-lg text-[#A5A8AE] leading-relaxed font-light">
            3D elevation design, structural calculation, CNC fabrication and installation — one continuous line from the architect's initial sketch to the finished facade skin.
          </p>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A5A8AE]">
            <span>Scroll To Explore</span>
            <span className="inline-block w-4 h-[1px] bg-[#295BFF]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#295BFF]" />
          </div>
        </div>
      </header>

      {/* Main Journey with SVG Curve and 4 Stages */}
      <main ref={journeyRef} id="journey" className="relative w-full z-20">
        {/* SVG Route overlay */}
        <svg
          ref={svgRef}
          id="rt"
          className="absolute left-0 top-0 pointer-events-none overflow-visible z-10"
          aria-hidden="true"
        >
          <path
            ref={basePathRef}
            id="base"
            fill="none"
            stroke="rgba(245,245,245,0.12)"
            strokeWidth="1"
          />
          <path
            ref={actPathRef}
            id="act"
            fill="none"
            stroke="#295BFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <g ref={checkpointsRef} id="cps" />
          <g ref={trackerRef} id="tk">
            <circle r="16" fill="rgba(41,91,255,0.22)" />
            <circle r="6" fill="#295BFF" />
          </g>
        </svg>

        {/* STAGE 01: MATERIAL SELECTION */}
        <section className="h-[130vh] relative flex items-center">
          <article
            ref={(el) => {
              cardsRef.current[0] = el;
            }}
            className="absolute right-6 sm:right-16 lg:right-24 top-1/2 -translate-y-1/2 w-[min(440px,90vw)] p-8 sm:p-10 rounded-2xl bg-white/[0.04] border border-white/15 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] z-20 opacity-0 transition-opacity duration-300 pointer-events-none"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#295BFF] block mb-2 font-medium">
              01 — Material Selection
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white mb-4">
              Choose the skin.
            </h2>
            <p className="text-sm sm:text-base text-[#cfd1d5] leading-relaxed mb-6 font-light">
              Parametric metal, brushed aluminum, co-extruded WPC louvers, and compact exterior samples — separated, turned and inspected in 3D for finish reflection, weight, and climate response.
            </p>
            <div className="flex flex-wrap gap-2 text-[10px] font-mono uppercase tracking-wider text-[#A5A8AE]">
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">01 Metal Facades</span>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">02 WPC Pan-India</span>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">03 ACP Delhi NCR</span>
            </div>
          </article>
        </section>

        {/* STAGE 02: 3D BUILDING MODELLING */}
        <section className="h-[130vh] relative flex items-center">
          <article
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="absolute left-6 sm:left-16 lg:left-24 top-1/2 -translate-y-1/2 w-[min(440px,90vw)] p-8 sm:p-10 rounded-2xl bg-white/[0.04] border border-white/15 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] z-20 opacity-0 transition-opacity duration-300 pointer-events-none"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#295BFF] block mb-2 font-medium">
              02 — 3D Building Modelling
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white mb-4">
              Draw it into form.
            </h2>
            <p className="text-sm sm:text-base text-[#cfd1d5] leading-relaxed mb-6 font-light">
              A 2D elevation drawing is converted into a multi-storey BIM coordinate model. Structural mullions, wind deflection vectors (3.5+ kPa), and facade module alignments resolve before the first cut.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-[#A5A8AE]">
              <Compass size={14} className="text-[#295BFF]" />
              <span>PARAMETRIC COMPUTATION &amp; SHOP DRAWINGS</span>
            </div>
          </article>
        </section>

        {/* STAGE 03: CUSTOM CNC FABRICATION */}
        <section className="h-[130vh] relative flex items-center">
          <article
            ref={(el) => {
              cardsRef.current[2] = el;
            }}
            className="absolute right-6 sm:right-16 lg:right-24 top-1/2 -translate-y-1/2 w-[min(440px,90vw)] p-8 sm:p-10 rounded-2xl bg-white/[0.04] border border-white/15 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] z-20 opacity-0 transition-opacity duration-300 pointer-events-none"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#295BFF] block mb-2 font-medium">
              03 — Custom Fabrication
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white mb-4">
              Cut with precision.
            </h2>
            <p className="text-sm sm:text-base text-[#cfd1d5] leading-relaxed mb-6 font-light">
              High-precision 5-axis CNC cutters follow digital paths. Perforations open progressively, cassette folds lock with zero distortion, and architectural metal sheets lift clean and ready for installation.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-[#A5A8AE]">
              <Shield size={14} className="text-[#295BFF]" />
              <span>TOLERANCE ±0.5MM // NATHUPUR, SONIPAT PLANT</span>
            </div>
          </article>
        </section>

        {/* STAGE 04: FACADE INSTALLATION */}
        <section className="h-[130vh] relative flex items-center">
          <article
            ref={(el) => {
              cardsRef.current[3] = el;
            }}
            className="absolute left-6 sm:left-16 lg:left-24 top-1/2 -translate-y-1/2 w-[min(440px,90vw)] p-8 sm:p-10 rounded-2xl bg-white/[0.04] border border-white/15 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] z-20 opacity-0 transition-opacity duration-300 pointer-events-none"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#295BFF] block mb-2 font-medium">
              04 — Facade Installation
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white mb-4">
              Mount. Align. Reveal.
            </h2>
            <p className="text-sm sm:text-base text-[#cfd1d5] leading-relaxed mb-6 font-light">
              Engineered structural rails and brackets mount first. Individual cassettes, louvers, and perforated panels lock in with hidden fasteners until the elevation reads as one unified monolithic skin.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-[#A5A8AE]">
              <Layers size={14} className="text-[#295BFF]" />
              <span>ON-SITE SUPERVISION &amp; ALIGNMENT</span>
            </div>
          </article>
        </section>
      </main>

      {/* Transition Banner to Manufacturing Infrastructure */}
      <section className="py-20 px-6 sm:px-12 max-w-7xl mx-auto border-t border-white/10 relative z-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#295BFF] block mb-3 font-medium">
              ENGINEERED ELEVATION EXECUTION
            </span>
            <h2 className="text-4xl sm:text-6xl font-medium tracking-tight text-white leading-[1.05]">
              Your vision.
              <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1px #A5A8AE' }}>
                Built into{' '}
              </span>
              <span className="text-[#295BFF]">reality.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/send-a-drawing"
              className="px-8 py-4 rounded-full bg-[#295BFF] hover:bg-[#2049d4] text-xs font-mono uppercase tracking-widest text-white transition-all transform  shadow-lg shadow-[#295BFF]/25 flex items-center gap-2"
            >
              <span>Send Us Your Drawing</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/products"
              className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-widest text-white transition-all"
            >
              <span>Explore All Systems</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
