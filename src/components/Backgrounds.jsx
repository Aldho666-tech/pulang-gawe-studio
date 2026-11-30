// Background & motion bergaya React Bits: Aurora (WebGL), Noise, ScrollVelocity.
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './hooks';

/* ---------------- Aurora (WebGL shader) ---------------- */
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
const FRAG = `
precision highp float;
uniform vec2 r; uniform float t;
uniform vec3 c1; uniform vec3 c2; uniform vec3 c3; uniform vec3 bg;
vec3 perm(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy)); vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1; i = mod(i, 289.0);
  vec3 p = perm(perm(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0; vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5); vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g; g.x = a0.x * x0.x + h.x * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
void main(){
  vec2 uv = gl_FragCoord.xy / r;
  float n = snoise(vec2(uv.x * 1.6 + t * 0.08, t * 0.18)) * 0.5 + 0.5;
  float h = 0.35 + n * 0.45;
  float band = smoothstep(h - 0.35, h, uv.y) * (1.0 - smoothstep(h, h + 0.25, uv.y));
  vec3 col = mix(c1, c2, smoothstep(0.0, 0.5, uv.x));
  col = mix(col, c3, smoothstep(0.5, 1.0, uv.x));
  float n2 = snoise(uv * 3.0 + t * 0.05) * 0.5 + 0.5;
  float a = band * (0.55 + 0.45 * n2);
  gl_FragColor = vec4(mix(bg, col, a), 1.0);
}`;

const hex = (h) => {
  const v = parseInt(h.slice(1), 16);
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
};

export function Aurora({ colors = ['#FFE45C', '#FFFFFF', '#FF9F1C'], bg = '#FBD503', speed = 1, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n) => gl.getUniformLocation(prog, n);
    gl.uniform3fv(u('c1'), hex(colors[0]));
    gl.uniform3fv(u('c2'), hex(colors[1]));
    gl.uniform3fv(u('c3'), hex(colors[2]));
    gl.uniform3fv(u('bg'), hex(bg));
    const uR = u('r'), uT = u('t');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * 0.5; // render setengah resolusi = ringan
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uR, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0, visible = true, lastDraw = 0;
    const reduced = prefersReducedMotion();
    // HP: cukup 30 fps — geraknya pelan, jadi mata tidak bisa membedakan
    const minGap = window.matchMedia('(hover: none), (pointer: coarse)').matches ? 33 : 0;
    const t0 = performance.now();
    const loop = (now) => {
      raf = 0;
      if (now - lastDraw >= minGap) {
        lastDraw = now;
        gl.uniform1f(uT, ((now - t0) / 1000) * speed);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (!reduced && visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [colors.join(), bg, speed]); // eslint-disable-line react-hooks/exhaustive-deps
  return <canvas ref={ref} className={`aurora ${className}`} aria-hidden="true" />;
}

/* ---------------- Noise (grain overlay) ---------------- */
export function Noise({ opacity = 0.06 }) {
  return <div className="noise" style={{ opacity }} aria-hidden="true" />;
}

/* ---------------- ScrollVelocity ----------------
   Marquee yang makin cepat & berbalik arah mengikuti kecepatan scroll. */
export function ScrollVelocity({ items, baseVelocity = 40, className = '', separator = '✦' }) {
  const track = useRef(null);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let x = 0, last = performance.now(), lastY = window.scrollY, vel = 0, dir = 1, raf;
    const reduced = prefersReducedMotion();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      vel += ((dy / Math.max(dt, 0.001)) * 0.004 - vel) * 0.1;
      if (dy < -1) dir = -1;
      else if (dy > 1) dir = 1;
      const speed = baseVelocity * dir * (1 + Math.min(6, Math.abs(vel)));
      const w = el.scrollWidth / 2;
      x -= (reduced ? 0 : speed) * dt;
      if (x <= -w) x += w;
      if (x > 0) x -= w;
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [baseVelocity]);
  const row = items.flatMap((it, i) => [
    <span key={`t${i}`} className="sv-item">{it}</span>,
    <span key={`s${i}`} className="sv-sep">{separator}</span>,
  ]);
  return (
    <div className={`scroll-velocity ${className}`}>
      <div ref={track} className="sv-track">
        <div className="sv-group">{row}</div>
        <div className="sv-group" aria-hidden="true">{row}</div>
      </div>
    </div>
  );
}
