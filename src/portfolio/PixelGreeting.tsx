import React, { useEffect, useRef } from 'react';

const letters = [
  ['10000', '10000', '10110', '11001', '10001', '10001', '10001'],
  ['00000', '00000', '01110', '10001', '11111', '10000', '01111'],
  ['110', '010', '010', '010', '010', '010', '001'],
  ['110', '010', '010', '010', '010', '010', '001'],
  ['00000', '00000', '01110', '10001', '10001', '10001', '01110'],
  ['00', '00', '00', '00', '00', '11', '11'],
];

/** A tiny spring simulation; idle frames stop entirely once the dots settle. */
export function PixelGreeting() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const context = element.getContext('2d');
    if (!context) return;
    let frame = 0;
    let width = 0;
    let height = 0;
    let spacing = 0;
    let ink = '';
    let accent = '';
    let points: { homeX: number; homeY: number; x: number; y: number; vx: number; vy: number; accent: boolean }[] = [];
    const pointer = { x: -1000, y: -1000 };
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');

    function draw() {
      context!.clearRect(0, 0, width, height);
      for (const point of points) {
        context!.fillStyle = point.accent ? accent : ink;
        context!.beginPath();
        context!.arc(point.x, point.y, spacing * .32, 0, Math.PI * 2);
        context!.fill();
      }
    }
    function animate() {
      frame = 0;
      let moving = false;
      for (const point of points) {
        const dx = point.x - pointer.x;
        const dy = point.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 65 && distance > .1) {
          const force = (1 - distance / 65) * 2.4;
          point.vx += dx / distance * force;
          point.vy += dy / distance * force;
        }
        point.vx = (point.vx + (point.homeX - point.x) * .045) * .82;
        point.vy = (point.vy + (point.homeY - point.y) * .045) * .82;
        point.x += point.vx;
        point.y += point.vy;
        if (Math.abs(point.vx) + Math.abs(point.vy) > .025) moving = true;
      }
      draw();
      if (moving) frame = requestAnimationFrame(animate);
    }
    function start() { if (!frame && !reduced.matches) frame = requestAnimationFrame(animate); }
    function setup() {
      cancelAnimationFrame(frame); frame = 0;
      const bounds = element!.getBoundingClientRect();
      width = bounds.width; height = bounds.height;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      element!.width = Math.round(width * ratio); element!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      const style = getComputedStyle(element!);
      ink = style.getPropertyValue('--text').trim();
      accent = style.getPropertyValue('--greeting-accent').trim();
      spacing = Math.min(10, (width - 44) / 32);
      let column = 0;
      points = [];
      letters.forEach((letter, index) => {
        letter.forEach((row, y) => [...row].forEach((pixel, x) => {
          if (pixel !== '1') return;
          const homeX = (width - 28 * spacing) / 2 + (column + x) * spacing;
          const homeY = (height - 6 * spacing) / 2 + y * spacing;
          points.push({ homeX, homeY, x: homeX, y: homeY, vx: 0, vy: 0, accent: index === letters.length - 1 });
        }));
        column += letter[0].length + 1;
      });
      draw();
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      const bounds = element!.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left; pointer.y = event.clientY - bounds.top;
      start();
    }
    function leave() { pointer.x = -1000; pointer.y = -1000; start(); }
    function burst() {
      if (reduced.matches) return;
      pointer.x = -1000; pointer.y = -1000;
      points.forEach(point => {
        const angle = Math.atan2(point.homeY - height / 2, point.homeX - width / 2);
        point.vx = Math.cos(angle) * 7; point.vy = Math.sin(angle) * 7;
      });
      start();
    }
    const resize = new ResizeObserver(setup);
    resize.observe(element);
    const theme = new MutationObserver(setup);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', leave);
    element.addEventListener('pointerdown', burst);
    reduced.addEventListener('change', setup);
    setup();
    return () => {
      cancelAnimationFrame(frame); resize.disconnect(); theme.disconnect();
      element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave); element.removeEventListener('pointerdown', burst); reduced.removeEventListener('change', setup);
    };
  }, []);
  return <canvas ref={canvas} className="pixel-greeting" aria-hidden="true" />;
}
