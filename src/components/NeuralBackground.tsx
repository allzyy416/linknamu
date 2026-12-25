"use client";

import { useEffect, useRef } from "react";

// 신경망 모양의 장식용 배경입니다. 마우스를 따라 주변 뉴런이 끌려오고 신호가 퍼집니다.
const CELL = 44; // 뉴런 사이의 평균 간격(px). 작을수록 촘촘합니다.
const MAX_NODES = 1100; // 아주 큰 화면에서는 간격을 넓혀 이 개수 안팎으로 유지합니다.
const REACH = 170; // 마우스에 반응하는 반경(px)
const PULL = 0.45; // 마우스 쪽으로 끌려오는 정도
const FIRE_DISTANCE = 60; // 마우스가 이만큼 움직일 때마다 신호를 보냅니다.
const MAX_SIGNALS = 90;
const SIGNAL_SPEED = 170; // px/초

type Neuron = {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  r: number;
  hub: boolean;
  glow: number;
  links: number[];
};

type Signal = { from: number; to: number; progress: number; hops: number };

// 화면 크기가 바뀌어도 같은 자리에 같은 뉴런이 놓이도록 좌표로 난수를 만듭니다.
function hash(a: number, b: number, salt: number) {
  const n = Math.sin(a * 127.1 + b * 311.7 + salt * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function createNetwork(width: number, height: number) {
  const cell = Math.max(CELL, Math.sqrt((width * height) / MAX_NODES));
  const cols = Math.ceil(width / cell) + 2;
  const rows = Math.ceil(height / cell) + 2;
  const neurons: Neuron[] = [];
  const edges: [number, number][] = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = (col - 1 + 0.1 + hash(row, col, 1) * 0.8) * cell;
      const y = (row - 1 + 0.1 + hash(row, col, 2) * 0.8) * cell;
      const hub = hash(row, col, 3) > 0.9;
      const r = hub ? 2.6 : 1.1 + hash(row, col, 4) * 0.7;
      neurons.push({ homeX: x, homeY: y, x, y, r, hub, glow: 0, links: [] });
    }
  }

  const neighbors = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      neighbors.forEach(([dr, dc], i) => {
        if (row + dr >= rows || col + dc < 0 || col + dc >= cols) return;
        const a = row * cols + col;
        const b = (row + dr) * cols + col + dc;
        const distance = Math.hypot(
          neurons[a].x - neurons[b].x,
          neurons[a].y - neurons[b].y,
        );
        if (distance > cell * 1.4 || hash(row, col, 5 + i) > 0.82) return;
        edges.push([a, b]);
        neurons[a].links.push(b);
        neurons[b].links.push(a);
      });
    }
  }

  return { neurons, edges };
}

function startNetwork(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, active: false, strength: 0, firedX: 0, firedY: 0 };
  let width = 0;
  let height = 0;
  let network = createNetwork(0, 0);
  let signals: Signal[] = [];
  let lineColor = "";
  let signalColor = "";
  let frame = 0;
  let last = 0;
  let nextAmbient = 0;

  const fire = (from: number, hops: number, count: number, except = -1) => {
    const targets = network.neurons[from].links.filter((id) => id !== except);
    for (let i = 0; i < count && targets.length > 0; i++) {
      if (signals.length >= MAX_SIGNALS) return;
      const [to] = targets.splice(Math.floor(Math.random() * targets.length), 1);
      signals.push({ from, to, progress: 0, hops });
    }
  };

  const update = (dt: number, now: number) => {
    const { neurons } = network;
    const ease = 1 - Math.exp(-dt * 9);
    pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * ease;

    for (const n of neurons) {
      const dx = pointer.x - n.homeX;
      const dy = pointer.y - n.homeY;
      const near = Math.max(0, 1 - Math.hypot(dx, dy) / REACH);
      const pull = PULL * near * near * pointer.strength;
      n.x += (n.homeX + dx * pull - n.x) * ease;
      n.y += (n.homeY + dy * pull - n.y) * ease;
      n.glow *= Math.exp(-dt * 3);
    }

    const moving = signals;
    signals = [];
    const arrived: Signal[] = [];
    for (const s of moving) {
      const a = neurons[s.from];
      const b = neurons[s.to];
      const length = Math.hypot(a.homeX - b.homeX, a.homeY - b.homeY) || 1;
      s.progress += (SIGNAL_SPEED * dt) / length;
      (s.progress < 1 ? signals : arrived).push(s);
    }
    for (const s of arrived) {
      neurons[s.to].glow = 1;
      if (s.hops > 0) fire(s.to, s.hops - 1, Math.random() > 0.6 ? 2 : 1, s.from);
    }

    if (now > nextAmbient) {
      nextAmbient = now + 900;
      fire(Math.floor(Math.random() * neurons.length), 3, 1);
    }
  };

  const draw = () => {
    const { neurons, edges } = network;
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = "round";
    ctx.strokeStyle = lineColor;
    ctx.fillStyle = lineColor;

    ctx.globalAlpha = 0.26;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (const [a, b] of edges) {
      ctx.moveTo(neurons[a].x, neurons[a].y);
      ctx.lineTo(neurons[b].x, neurons[b].y);
    }
    ctx.stroke();

    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    for (const n of neurons) {
      ctx.moveTo(n.x + n.r, n.y);
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    }
    ctx.fill();

    ctx.globalAlpha = 0.13;
    ctx.beginPath();
    for (const n of neurons) {
      if (!n.hub) continue;
      ctx.moveTo(n.x + n.r * 2.6, n.y);
      ctx.arc(n.x, n.y, n.r * 2.6, 0, Math.PI * 2);
    }
    ctx.fill();

    ctx.strokeStyle = signalColor;
    ctx.fillStyle = signalColor;

    // 마우스 주변의 연결을 밝히고, 가까운 뉴런은 마우스와 직접 잇습니다.
    if (pointer.strength > 0.01) {
      const nearness = (x: number, y: number) =>
        Math.max(0, 1 - Math.hypot(pointer.x - x, pointer.y - y) / REACH);
      ctx.lineWidth = 1.1;
      for (const [a, b] of edges) {
        const p = neurons[a];
        const q = neurons[b];
        const near = nearness((p.x + q.x) / 2, (p.y + q.y) / 2);
        if (near === 0) continue;
        ctx.globalAlpha = near * 0.75 * pointer.strength;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
      for (const n of neurons) {
        const near = nearness(n.x, n.y);
        if (near === 0) continue;
        ctx.globalAlpha = near * 0.9 * pointer.strength;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + near, 0, Math.PI * 2);
        ctx.fill();
        if (near < 0.5) continue;
        ctx.globalAlpha = (near - 0.5) * pointer.strength;
        ctx.beginPath();
        ctx.moveTo(pointer.x, pointer.y);
        ctx.lineTo(n.x, n.y);
        ctx.stroke();
      }
    }

    ctx.lineWidth = 1.7;
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    for (const s of signals) {
      const a = neurons[s.from];
      const b = neurons[s.to];
      const tail = Math.max(0, s.progress - 0.3);
      ctx.moveTo(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail);
      ctx.lineTo(a.x + (b.x - a.x) * s.progress, a.y + (b.y - a.y) * s.progress);
    }
    ctx.stroke();

    for (const n of neurons) {
      if (n.glow < 0.03) continue;
      ctx.globalAlpha = n.glow * 0.28;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r + 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = n.glow * 0.9;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r + 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    // 마우스 반응이 없을 때는 초당 30번 정도만 그려 배터리를 아낍니다.
    const idle = !pointer.active && pointer.strength < 0.01;
    if (idle && now - last < 30) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    update(dt, now);
    draw();
  };

  const start = () => {
    cancelAnimationFrame(frame);
    if (reducedMotion.matches) {
      signals = [];
      pointer.active = false;
      pointer.strength = 0;
      for (const n of network.neurons) {
        n.x = n.homeX;
        n.y = n.homeY;
        n.glow = 0;
      }
      draw();
      return;
    }
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    network = createNetwork(width, height);
    signals = [];
    draw();
  };

  const readColors = () => {
    const style = getComputedStyle(document.documentElement);
    lineColor = style.getPropertyValue("--neural").trim();
    signalColor = style.getPropertyValue("--neural-signal").trim();
    draw();
  };

  const onPointer = (event: PointerEvent) => {
    if (reducedMotion.matches) return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    const moved = Math.hypot(
      pointer.x - pointer.firedX,
      pointer.y - pointer.firedY,
    );
    if (pointer.active && moved < FIRE_DISTANCE) return;
    pointer.active = true;
    pointer.firedX = pointer.x;
    pointer.firedY = pointer.y;

    let nearest = 0;
    let best = Infinity;
    network.neurons.forEach((n, i) => {
      const distance = Math.hypot(n.x - pointer.x, n.y - pointer.y);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    network.neurons[nearest].glow = 1;
    fire(nearest, 3, 3);
  };

  const onLeave = () => {
    pointer.active = false;
  };
  const onRelease = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") onLeave();
  };

  const root = document.documentElement;
  const sizeObserver = new ResizeObserver(resize);
  const themeObserver = new MutationObserver(readColors);
  resize();
  readColors();
  sizeObserver.observe(canvas);
  themeObserver.observe(root, { attributeFilter: ["class"] });
  reducedMotion.addEventListener("change", start);
  addEventListener("pointermove", onPointer, { passive: true });
  addEventListener("pointerdown", onPointer, { passive: true });
  addEventListener("pointerup", onRelease);
  addEventListener("pointercancel", onRelease);
  root.addEventListener("pointerleave", onLeave);
  start();

  return () => {
    cancelAnimationFrame(frame);
    sizeObserver.disconnect();
    themeObserver.disconnect();
    reducedMotion.removeEventListener("change", start);
    removeEventListener("pointermove", onPointer);
    removeEventListener("pointerdown", onPointer);
    removeEventListener("pointerup", onRelease);
    removeEventListener("pointercancel", onRelease);
    root.removeEventListener("pointerleave", onLeave);
  };
}

export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) return startNetwork(canvasRef.current);
  }, []);

  return <canvas ref={canvasRef} className="neural" aria-hidden="true" />;
}
