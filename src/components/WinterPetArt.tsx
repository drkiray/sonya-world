import { useEffect, useRef } from 'react';
import reindeer from '../assets/winter-pets/winter-pet-reindeer.webp';
import elf from '../assets/winter-pets/winter-pet-elf.webp';
import snowman from '../assets/winter-pets/winter-pet-snowman.webp';
import owl from '../assets/winter-pets/winter-pet-owl.webp';
import fox from '../assets/winter-pets/winter-pet-fox.webp';
import './winter-pet-art.css';

export type WinterPetKind = 0 | 1 | 2 | 3 | 4;

const portraits = [
  { art: reindeer, kind: 'reindeer', name: 'Оленёнок', reaction: 'Оленёнок скачет, и бубенчик звенит.' },
  { art: elf, kind: 'elf', name: 'Лесной эльф', reaction: 'Лесной эльф кланяется и машет варежкой.' },
  { art: snowman, kind: 'snowman', name: 'Снежок', reaction: 'Снежок подпрыгивает и машет рукой.' },
  { art: owl, kind: 'owl', name: 'Зимняя сова', reaction: 'Зимняя сова взмахивает крыльями.' },
  { art: fox, kind: 'fox', name: 'Пряничный лис', reaction: 'Пряничный лис виляет хвостом.' },
] as const;

const duration = 1380;
const frameSize = 384;

// Render the moving limb in strips. The fixed edge blends back into the body.
function bendSide(ctx: CanvasRenderingContext2D, image: HTMLImageElement, amount: number,
  side: 'left' | 'right', joint: number, top: number, bottom: number) {
  const width = frameSize;
  const edge = Math.round(joint * width);
  const start = Math.round(top * width);
  const end = Math.round(bottom * width);
  const x = side === 'left' ? 0 : edge;
  const span = side === 'left' ? edge : width - edge;
  const ratio = image.naturalWidth / width;
  ctx.clearRect(x, start, span, end - start);

  for (let y = start; y < end; y += 2) {
    const height = Math.min(2, end - y);
    const distance = (end - y) / (end - start);
    const shift = amount * width * Math.sin(Math.PI * distance / 2) ** 1.3;
    ctx.drawImage(image, x * ratio, y * ratio, span * ratio, height * ratio,
      side === 'left' ? shift : x, y, side === 'left' ? span - shift : span + shift, height);
  }
}

function flapWing(ctx: CanvasRenderingContext2D, image: HTMLImageElement, amount: number, left: boolean) {
  const edge = Math.round(frameSize * (left ? .34 : .70));
  const start = left ? 0 : edge;
  const end = left ? edge : frameSize;
  const top = Math.round(frameSize * .13);
  const middle = Math.round(frameSize * .44);
  const bottom = Math.round(frameSize * .85);
  const ratio = image.naturalWidth / frameSize;
  ctx.clearRect(start, top, end - start, bottom - top);

  for (let x = start; x < end; x += 2) {
    const width = Math.min(2, end - x);
    const distance = (left ? end - x : x - start) / (end - start);
    const shift = amount * frameSize * distance ** 1.35;
    ctx.drawImage(image, x * ratio, top * ratio, width * ratio, (middle - top) * ratio,
      x, top, width, middle - top + shift);
    ctx.drawImage(image, x * ratio, middle * ratio, width * ratio, (bottom - middle) * ratio,
      x, middle + shift, width, bottom - middle - shift);
  }
}

function drawPose(ctx: CanvasRenderingContext2D, image: HTMLImageElement, kind: WinterPetKind, phase: number) {
  ctx.clearRect(0, 0, frameSize, frameSize);
  ctx.drawImage(image, 0, 0, frameSize, frameSize);
  const envelope = Math.sin(Math.PI * phase);
  if (kind === 3) {
    const lift = .115 * envelope * Math.sin(Math.PI * 4 * phase);
    flapWing(ctx, image, lift, true);
    flapWing(ctx, image, lift, false);
  } else if (kind === 4) {
    bendSide(ctx, image, .095 * envelope * Math.sin(Math.PI * 5 * phase), 'right', .60, .31, .95);
  } else {
    const elfWave = kind === 1;
    bendSide(ctx, image, .106 * envelope * Math.sin(Math.PI * (elfWave ? 8 : 6) * phase),
      'left', elfWave ? .315 : .284, elfWave ? .215 : .242, elfWave ? .452 : .505);
  }
}

export function WinterPetArt({ kind, size, silhouette, className, playable = false }: {
  kind: WinterPetKind; size: number; silhouette?: boolean; className?: string; playable?: boolean;
}) {
  const portrait = portraits[kind];
  const button = useRef<HTMLButtonElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const status = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);
  const timer = useRef(0);

  useEffect(() => () => {
    cancelAnimationFrame(frame.current);
    clearTimeout(timer.current);
  }, []);

  function play() {
    const actor = button.current;
    if (!actor) return;
    const sprite = image.current;
    const surface = canvas.current;
    cancelAnimationFrame(frame.current);
    clearTimeout(timer.current);
    delete actor.dataset.playing;
    delete actor.dataset.canvas;
    void actor.offsetWidth;
    actor.dataset.playing = 'true';
    if (status.current) status.current.textContent = portrait.reaction;

    const drawing = kind !== 0 && sprite?.naturalWidth ? surface?.getContext('2d') : null;
    if (drawing && sprite) {
      const start = performance.now();
      const run = (now: number) => {
        const phase = Math.max(0, Math.min(1, (now - start) / duration));
        drawPose(drawing, sprite, kind, phase);
        if (phase < 1) frame.current = requestAnimationFrame(run);
      };
      drawPose(drawing, sprite, kind, 0);
      actor.dataset.canvas = 'true';
      frame.current = requestAnimationFrame(run);
    }

    timer.current = window.setTimeout(() => {
      cancelAnimationFrame(frame.current);
      delete actor.dataset.playing;
      delete actor.dataset.canvas;
      if (status.current) status.current.textContent = '';
    }, duration);
  }

  const interactive = playable && !silhouette;
  const classes = `winter-pet-art${className ? ` ${className}` : ''}`;
  const sprite = <img ref={image} className="winter-pet-sprite" src={portrait.art} alt={interactive ? '' : portrait.name}
    width={size} height={size} loading={interactive ? 'eager' : 'lazy'} decoding="async" draggable={false}
    style={silhouette ? { filter: 'brightness(.25) saturate(.35)' } : undefined} />;

  if (!interactive) return <span className={classes} data-winter-pet={portrait.kind} style={{ maxWidth: size }}>{sprite}</span>;

  return (
    <>
      <button ref={button} className={classes} data-winter-pet={portrait.kind} type="button" onClick={play}
        aria-label={`Поиграть с питомцем «${portrait.name}»`} style={{ width: size }}>
        <span className="winter-pet-pose">
          {sprite}
          <canvas ref={canvas} width={frameSize} height={frameSize} aria-hidden="true" />
        </span>
        <span className="winter-pet-sparks" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i></span>
      </button>
      <span ref={status} className="sr-only" role="status" />
    </>
  );
}
