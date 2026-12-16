import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import {
  PRINCIPIOS_MANIFIESTO,
  type BookMotif,
  type ObraEditorial,
} from '../data/editorial';
import { SolarEyeEmblem } from './BrandEmblem';

gsap.registerPlugin(ScrollTrigger);

export interface MasterBookCanvasProps {
  theme: 'dark' | 'light';
  activeObra: ObraEditorial;
  activeManifestoPage: number | null;
  motionPaused: boolean;
  resetSignal: number;
  onTelemetryChange: (angleDeg: number, actIndex: number) => void;
}

const _targetBg = new THREE.Color();
const _targetFog = new THREE.Color();
const _targetRing = new THREE.Color();
const _targetStar = new THREE.Color();
const _targetRim = new THREE.Color();

function drawMotifOnCanvas(
  ctx: CanvasRenderingContext2D,
  motif: BookMotif,
  cx: number,
  cy: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;

  if (motif === 'cuantico') {
    ctx.lineWidth = 3;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.42);
    ctx.beginPath();
    ctx.ellipse(0, 0, 148, 56, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.rotate(0.95);
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.ellipse(0, 0, 148, 56, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === 'brujula') {
    ctx.lineWidth = 2.5;
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 138, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 125);
    ctx.lineTo(cx + 24, cy - 24);
    ctx.lineTo(cx + 125, cy);
    ctx.lineTo(cx + 24, cy + 24);
    ctx.lineTo(cx, cy + 125);
    ctx.lineTo(cx - 24, cy + 24);
    ctx.lineTo(cx - 125, cy);
    ctx.lineTo(cx - 24, cy - 24);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === 'ondas') {
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.arc(cx, cy, 86, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.45;
    ctx.setLineDash([8, 10]);
    ctx.beginPath();
    ctx.arc(cx, cy, 132, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === 'horizonte') {
    ctx.lineWidth = 2.4;
    ctx.globalAlpha = 0.4;
    ctx.beginPath();
    ctx.arc(cx, cy, 135, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx - 120, cy + 36);
    ctx.quadraticCurveTo(cx, cy - 12, cx + 120, cy + 36);
    ctx.stroke();
    ctx.lineWidth = 2.2;
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.moveTo(cx - 90, cy + 72);
    ctx.quadraticCurveTo(cx, cy + 36, cx + 90, cy + 72);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(cx, cy - 58, 28, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx - 42, cy, 84, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.68;
    ctx.beginPath();
    ctx.arc(cx + 42, cy, 84, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawSolarEyeSmall(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  color: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-36, 0);
  ctx.quadraticCurveTo(0, -24, 36, 0);
  ctx.quadraticCurveTo(0, 24, -36, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(2, 0, 5.5, 0.4, Math.PI * 1.6);
  ctx.fill();
  ctx.restore();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = `${line}${words[i]} `;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = `${words[i]} `;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
  }
}

function createFrontCoverMaps(
  obra: ObraEditorial,
  anisotropy: number
): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const w = 1024;
  const h = 1440;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = w;
  albedoCanvas.height = h;
  const ctx = albedoCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bctx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rctx = roughCanvas.getContext('2d')!;

  ctx.fillStyle = obra.coverBg;
  ctx.fillRect(0, 0, w, h);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, w, h);

  rctx.fillStyle = '#dadada';
  rctx.fillRect(0, 0, w, h);

  // Subtle bookbinding linen texture
  for (let y = 0; y < h; y += 5) {
    ctx.fillStyle =
      y % 10 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.045)';
    ctx.fillRect(0, y, w, 2);
    bctx.fillStyle = y % 10 === 0 ? '#8a8a8a' : '#767676';
    bctx.fillRect(0, y, w, 2);
  }
  for (let x = 0; x < w; x += 5) {
    ctx.fillStyle =
      x % 10 === 0 ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(x, 0, 2, h);
    bctx.fillStyle = x % 10 === 0 ? '#888888' : '#787878';
    bctx.fillRect(x, 0, 2, h);
  }

  // French groove / hinge depression near spine
  const hingeGrad = ctx.createLinearGradient(0, 0, 74, 0);
  hingeGrad.addColorStop(0, 'rgba(0,0,0,0.42)');
  hingeGrad.addColorStop(0.32, 'rgba(0,0,0,0.18)');
  hingeGrad.addColorStop(0.55, 'rgba(255,255,255,0.04)');
  hingeGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = hingeGrad;
  ctx.fillRect(0, 0, 74, h);

  bctx.fillStyle = '#4e4e4e';
  bctx.fillRect(42, 0, 14, h);

  const renderArt = (
    c: CanvasRenderingContext2D,
    color: string,
    isData: boolean
  ) => {
    const cx = w / 2 + 12;
    c.save();
    c.strokeStyle = color;
    c.fillStyle = color;
    c.globalAlpha = isData ? 0.92 : 0.44;
    c.lineWidth = 2.5;
    c.strokeRect(86, 86, w - 160, h - 172);

    c.globalAlpha = isData ? 0.96 : 0.95;
    drawSolarEyeSmall(c, cx, 185, 1.0, color);

    c.textAlign = 'center';
    c.font = '700 20px Lato, sans-serif';
    c.fillText('PU. · PERCEPCIÓN UNIVERSAL', cx, 250);

    drawMotifOnCanvas(c, obra.motif, cx, 570, color);

    c.font = '900 50px Lato, sans-serif';
    wrapCanvasText(c, obra.titulo.toUpperCase(), cx, 885, w - 230, 60);

    c.globalAlpha = isData ? 0.9 : 0.74;
    c.font = '300 italic 26px Lato, sans-serif';
    wrapCanvasText(c, obra.subtitulo, cx, 1020, w - 250, 36);

    c.globalAlpha = isData ? 0.92 : 0.8;
    c.font = '700 18px Lato, sans-serif';
    c.fillText(obra.coleccion.toUpperCase(), cx, 1230);

    c.font = '700 18px Lato, sans-serif';
    c.fillText('ERICK NAVARRETE', cx, 1272);
    c.restore();
  };

  renderArt(ctx, obra.foilColor, false);
  renderArt(bctx, '#424242', true);
  renderArt(rctx, '#303030', true);

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.anisotropy = anisotropy;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.anisotropy = anisotropy;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.anisotropy = anisotropy;

  return { albedo, bump, roughness };
}

function createInnerEndpaperTexture(
  obra: ObraEditorial,
  anisotropy: number
): THREE.CanvasTexture {
  const w = 1024;
  const h = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#E6DEC9';
  ctx.fillRect(0, 0, w, h);

  // Subtle paper fiber grain
  ctx.fillStyle = 'rgba(25,25,25,0.025)';
  for (let y = 0; y < h; y += 6) {
    ctx.fillRect(0, y, w, 1.5);
  }

  // Spine crease shadow on the right edge (since inside cover opens left)
  const g = ctx.createLinearGradient(w - 90, 0, w, 0);
  g.addColorStop(0, 'rgba(30,24,18,0)');
  g.addColorStop(1, 'rgba(30,24,18,0.2)');
  ctx.fillStyle = g;
  ctx.fillRect(w - 90, 0, 90, h);

  ctx.strokeStyle = '#73654E';
  ctx.fillStyle = '#3B342A';
  ctx.globalAlpha = 0.36;
  ctx.lineWidth = 2;
  ctx.strokeRect(86, 94, w - 172, h - 188);

  ctx.globalAlpha = 0.72;
  drawSolarEyeSmall(ctx, w / 2, h * 0.42, 1.1, '#5F513D');
  ctx.textAlign = 'center';
  ctx.font = '700 20px Lato, sans-serif';
  ctx.fillText('EX LIBRIS · PERCEPCIÓN UNIVERSAL', w / 2, h * 0.52);

  ctx.globalAlpha = 0.55;
  ctx.font = '300 italic 22px Lato, sans-serif';
  ctx.fillText(obra.titulo, w / 2, h * 0.56);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function createSpineTexture(
  obra: ObraEditorial,
  anisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1440;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = obra.spineBg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Cloth texture & edge shading
  ctx.fillStyle = 'rgba(255,255,255,0.028)';
  for (let y = 0; y < canvas.height; y += 6) {
    ctx.fillRect(0, y, canvas.width, 2);
  }
  const edgeGrad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  edgeGrad.addColorStop(0, 'rgba(0,0,0,0.34)');
  edgeGrad.addColorStop(0.18, 'rgba(255,255,255,0.03)');
  edgeGrad.addColorStop(0.5, 'rgba(255,255,255,0.05)');
  edgeGrad.addColorStop(0.82, 'rgba(255,255,255,0.03)');
  edgeGrad.addColorStop(1, 'rgba(0,0,0,0.34)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = obra.foilColor;
  ctx.strokeStyle = obra.foilColor;
  ctx.textAlign = 'center';

  // Top PU. monogram
  ctx.font = '900 34px Lato, sans-serif';
  ctx.fillText('PU.', canvas.width / 2, 130);

  // Thin spine rules
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 175);
  ctx.lineTo(192, 175);
  ctx.moveTo(64, 1260);
  ctx.lineTo(192, 1260);
  ctx.stroke();

  // Vertical title along spine (reads upward nicely on shelf & 90° spine showcase)
  ctx.save();
  ctx.globalAlpha = 0.95;
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.font = '700 32px Lato, sans-serif';
  ctx.fillText(obra.titulo.toUpperCase(), 0, 11);
  ctx.restore();

  // Bottom emblem + edition number
  ctx.globalAlpha = 0.85;
  drawSolarEyeSmall(ctx, canvas.width / 2, 1320, 0.72, obra.foilColor);
  ctx.font = '700 18px Lato, sans-serif';
  ctx.fillText(obra.numero, canvas.width / 2, 1378);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

function createBackCoverTexture(
  obra: ObraEditorial,
  anisotropy: number
): THREE.CanvasTexture {
  const w = 1024;
  const h = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = obra.coverBg;
  ctx.fillRect(0, 0, w, h);

  for (let y = 0; y < h; y += 5) {
    ctx.fillStyle =
      y % 10 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(0, y, w, 2);
  }

  // Spine hinge shadow near right edge of back cover
  const hingeGrad = ctx.createLinearGradient(w - 72, 0, w, 0);
  hingeGrad.addColorStop(0, 'rgba(0,0,0,0)');
  hingeGrad.addColorStop(1, 'rgba(0,0,0,0.38)');
  ctx.fillStyle = hingeGrad;
  ctx.fillRect(w - 72, 0, 72, h);

  ctx.strokeStyle = obra.foilColor;
  ctx.fillStyle = obra.foilColor;
  ctx.globalAlpha = 0.36;
  ctx.lineWidth = 2;
  ctx.strokeRect(78, 86, w - 156, h - 172);

  ctx.globalAlpha = 0.88;
  drawSolarEyeSmall(ctx, w / 2, 260, 1.35, obra.foilColor);
  ctx.textAlign = 'center';
  ctx.font = '700 18px Lato, sans-serif';
  ctx.fillText('SELLO EDITORIAL INDEPENDIENTE', w / 2, 336);

  ctx.globalAlpha = 0.94;
  ctx.font = '300 italic 34px Lato, sans-serif';
  wrapCanvasText(ctx, obra.citaContraportada, w / 2, 540, w - 240, 50);

  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 90, 770);
  ctx.lineTo(w / 2 + 90, 770);
  ctx.stroke();

  ctx.globalAlpha = 0.9;
  ctx.font = '700 22px Lato, sans-serif';
  ctx.fillText('ERICK NAVARRETE', w / 2, 850);
  ctx.globalAlpha = 0.65;
  ctx.font = '400 20px Lato, sans-serif';
  ctx.fillText(`${obra.paginas} · ${obra.dimensiones}`, w / 2, 895);

  ctx.globalAlpha = 0.72;
  const codeStart = w / 2 - 96;
  for (let i = 0; i < 28; i++) {
    const barW = i % 3 === 0 ? 5 : i % 2 === 0 ? 3 : 2;
    ctx.fillRect(codeStart + i * 7, 1130, barW, 56);
  }
  ctx.font = '700 16px Lato, sans-serif';
  ctx.fillText(obra.codigoGrafico, w / 2, 1222);

  ctx.globalAlpha = 0.8;
  ctx.font = '700 18px Lato, sans-serif';
  ctx.fillText('PU. · PERCEPCIÓN UNIVERSAL', w / 2, 1285);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

function drawPrincipleIllustration(
  ctx: CanvasRenderingContext2D,
  principioIndex: number,
  cx: number,
  cy: number
) {
  ctx.save();
  ctx.strokeStyle = '#191919';
  ctx.fillStyle = '#191919';
  ctx.lineWidth = 2.6;
  ctx.globalAlpha = 0.85;

  if (principioIndex === 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, 130, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.arc(cx, cy, 84, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.92;
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
  } else if (principioIndex === 1) {
    ctx.strokeRect(cx - 105, cy - 105, 210, 210);
    ctx.beginPath();
    ctx.moveTo(cx, cy - 140);
    ctx.lineTo(cx, cy + 140);
    ctx.moveTo(cx - 140, cy);
    ctx.lineTo(cx + 140, cy);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(cx - 48, cy, 88, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.arc(cx + 48, cy, 88, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

// Recto (+Z side before page turns): sits on RIGHT side when closed/next to be read
function createPageRectoTexture(
  pageIndex: number,
  anisotropy: number
): THREE.CanvasTexture {
  const w = 1024;
  const h = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F2ECE0';
  ctx.fillRect(0, 0, w, h);

  // Subtle spine gutter shadow on left edge (x = 0 is spine)
  const g = ctx.createLinearGradient(0, 0, 96, 0);
  g.addColorStop(0, 'rgba(40, 32, 22, 0.24)');
  g.addColorStop(1, 'rgba(40, 32, 22, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, h);

  ctx.fillStyle = '#191919';
  ctx.strokeStyle = '#191919';
  ctx.textAlign = 'center';

  if (pageIndex === 0) {
    ctx.globalAlpha = 0.55;
    ctx.font = '700 18px Lato, sans-serif';
    ctx.fillText('PORTADILLA INTERIOR', w / 2, 160);

    drawSolarEyeSmall(ctx, w / 2, 470, 1.8, '#191919');

    ctx.globalAlpha = 0.92;
    ctx.font = '900 42px Lato, sans-serif';
    ctx.fillText('PERCEPCIÓN UNIVERSAL', w / 2, 650);

    ctx.globalAlpha = 0.72;
    ctx.font = '300 italic 28px Lato, sans-serif';
    wrapCanvasText(
      ctx,
      '«No se trata de escapar del mundo, sino de aprender a mirarlo distinto.»',
      w / 2,
      780,
      w - 220,
      44
    );

    ctx.globalAlpha = 0.45;
    ctx.font = '700 18px Lato, sans-serif';
    ctx.fillText('ERICK NAVARRETE', w / 2, 1270);
  } else {
    const p = PRINCIPIOS_MANIFIESTO[Math.min(pageIndex, 2)];
    ctx.globalAlpha = 0.52;
    ctx.font = '700 18px Lato, sans-serif';
    ctx.fillText(`CAPÍTULO ${p.numero}`, w / 2, 160);

    ctx.globalAlpha = 0.88;
    ctx.font = '900 34px Lato, sans-serif';
    wrapCanvasText(ctx, p.titulo.toUpperCase(), w / 2, 320, w - 220, 46);

    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 90, 430);
    ctx.lineTo(w / 2 + 90, 430);
    ctx.stroke();

    ctx.globalAlpha = 0.76;
    ctx.font = '300 28px Lato, sans-serif';
    wrapCanvasText(ctx, p.descripcion, w / 2, 540, w - 230, 46);

    ctx.globalAlpha = 0.35;
    ctx.font = '700 18px Lato, sans-serif';
    ctx.fillText(`0${pageIndex * 2 + 1}`, w - 120, 1320);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

// Verso (visible on LEFT after page turns around spine!)
function createPageVersoTexture(
  principioIndex: number,
  anisotropy: number
): THREE.CanvasTexture {
  const w = 1024;
  const h = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#EFE8D8';
  ctx.fillRect(0, 0, w, h);

  // Subtle spine gutter shadow on RIGHT edge (because verso sits on LEFT of spine!)
  const g = ctx.createLinearGradient(w - 96, 0, w, 0);
  g.addColorStop(0, 'rgba(40, 32, 22, 0)');
  g.addColorStop(1, 'rgba(40, 32, 22, 0.24)');
  ctx.fillStyle = g;
  ctx.fillRect(w - 96, 0, 96, h);

  const p = PRINCIPIOS_MANIFIESTO[principioIndex];

  ctx.fillStyle = '#191919';
  ctx.textAlign = 'center';

  ctx.globalAlpha = 0.55;
  ctx.font = '700 20px Lato, sans-serif';
  ctx.fillText(`MANIFIESTO EDITORIAL · PRINCIPIO ${p.numero}`, w / 2, 150);

  drawPrincipleIllustration(ctx, principioIndex, w / 2, 460);

  ctx.globalAlpha = 0.92;
  ctx.font = '900 38px Lato, sans-serif';
  ctx.fillText(p.diagramaTitulo, w / 2, 730);

  ctx.globalAlpha = 0.65;
  ctx.font = '700 20px Lato, sans-serif';
  ctx.fillText(p.diagramaSubtitulo.toUpperCase(), w / 2, 780);

  ctx.globalAlpha = 0.25;
  ctx.strokeStyle = '#191919';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 120, 840);
  ctx.lineTo(w / 2 + 120, 840);
  ctx.stroke();

  ctx.globalAlpha = 0.88;
  ctx.font = '300 italic 30px Lato, sans-serif';
  wrapCanvasText(ctx, `«${p.descripcion}»`, w / 2, 920, w - 220, 46);

  ctx.globalAlpha = 0.5;
  ctx.font = '700 18px Lato, sans-serif';
  ctx.fillText('PU. · PERCEPCIÓN UNIVERSAL', w / 2, 1300);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

// Right-side fixed facing page glued atop the cotton block
function createRightBlockFacingTexture(
  obra: ObraEditorial,
  anisotropy: number
): THREE.CanvasTexture {
  const w = 1024;
  const h = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F2ECE0';
  ctx.fillRect(0, 0, w, h);

  const g = ctx.createLinearGradient(0, 0, 96, 0);
  g.addColorStop(0, 'rgba(40, 32, 22, 0.26)');
  g.addColorStop(1, 'rgba(40, 32, 22, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, h);

  ctx.fillStyle = '#191919';
  ctx.strokeStyle = '#191919';
  ctx.textAlign = 'center';

  ctx.globalAlpha = 0.5;
  ctx.font = '700 18px Lato, sans-serif';
  ctx.fillText('OBSERVACIÓN Y PRESENCIA', w / 2, 155);

  drawMotifOnCanvas(ctx, obra.motif, w / 2, 460, '#191919');

  ctx.globalAlpha = 0.92;
  ctx.font = '900 38px Lato, sans-serif';
  wrapCanvasText(ctx, obra.titulo.toUpperCase(), w / 2, 740, w - 220, 48);

  ctx.globalAlpha = 0.78;
  ctx.font = '300 italic 28px Lato, sans-serif';
  wrapCanvasText(ctx, obra.citaContraportada, w / 2, 890, w - 230, 44);

  ctx.globalAlpha = 0.45;
  ctx.font = '700 18px Lato, sans-serif';
  ctx.fillText('PU. · PERCEPCIÓN UNIVERSAL', w / 2, 1300);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function createPageBlockTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#EAE2D2';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 512; i += 2) {
    const shade = 216 + Math.floor(Math.sin(i * 0.55) * 9);
    ctx.fillStyle = `rgb(${shade}, ${shade - 7}, ${shade - 18})`;
    ctx.fillRect(i, 0, 1.2, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function createSoftStarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.65)');
  grad.addColorStop(0.75, 'rgba(255,255,255,0.1)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

interface CurvedPageHandle {
  pivot: THREE.Group;
  frontGeo: THREE.PlaneGeometry;
  backGeo: THREE.PlaneGeometry;
  baseFrontZ: Float32Array;
  baseBackZ: Float32Array;
  leafW: number;
}

export const MasterBookCanvas: React.FC<MasterBookCanvasProps> = ({
  theme,
  activeObra,
  activeManifestoPage,
  motionPaused,
  resetSignal,
  onTelemetryChange,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  const motionPausedRef = useRef(motionPaused);
  const activeObraRef = useRef(activeObra);
  const manifestoOverrideRef = useRef<number | null>(activeManifestoPage);
  const telemetryCbRef = useRef(onTelemetryChange);

  const [webglReady, setWebglReady] = useState(true);

  const dragOffsetRef = useRef({ rotX: 0, rotY: 0 });
  const currentDragRef = useRef({ rotX: 0, rotY: 0 });
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, rotX: 0, rotY: 0 });
  const pointerTiltRef = useRef({ x: 0, y: 0 });

  // Dynamic obra swap handler + expressive 3D impulse
  const swapObraTexturesRef = useRef<((obra: ObraEditorial) => void) | null>(
    null
  );
  const swapImpulseRef = useRef({
    spinRemaining: 0,
    spinCurrent: 0,
    liftCurrent: 0,
  });
  const isFirstObraRenderRef = useRef(true);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    motionPausedRef.current = motionPaused;
  }, [motionPaused]);

  useEffect(() => {
    manifestoOverrideRef.current = activeManifestoPage;
  }, [activeManifestoPage]);

  useEffect(() => {
    telemetryCbRef.current = onTelemetryChange;
  }, [onTelemetryChange]);

  useEffect(() => {
    activeObraRef.current = activeObra;
    if (swapObraTexturesRef.current) {
      swapObraTexturesRef.current(activeObra);
      if (!isFirstObraRenderRef.current && !motionPausedRef.current) {
        // Trigger a silky 360° celebratory micro-spin + soft levitation impulse on book swap
        swapImpulseRef.current.spinRemaining += Math.PI * 2;
      }
    }
    isFirstObraRenderRef.current = false;
  }, [activeObra]);

  useEffect(() => {
    dragOffsetRef.current = { rotX: 0, rotY: 0 };
    swapImpulseRef.current = {
      spinRemaining: 0,
      spinCurrent: 0,
      liftCurrent: 0,
    };
  }, [resetSignal]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const isSoftwareGl = (() => {
      try {
        const testCanvas = document.createElement('canvas');
        const gl =
          testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const disposables: Array<{ dispose: () => void }> = [];
    const width = window.innerWidth;
    const height = window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvasEl = renderer.domElement;
    canvasEl.style.width = '100%';
    canvasEl.style.height = '100%';
    canvasEl.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(canvasEl);

    const scene = new THREE.Scene();
    const initialDark = themeRef.current === 'dark';
    const initialBgHex = initialDark ? 0x191919 : 0xffffff;
    scene.background = new THREE.Color(initialBgHex);
    scene.fog = new THREE.FogExp2(initialBgHex, 0.055);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    disposables.push(envTarget);
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 0.05, width < 768 ? 8.8 : 6.7);

    // 3-point + softbox + foil rim lighting
    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.25);
    keyLight.position.set(4.5, 6.2, 5.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(
      initialDark ? 0xb7c6d9 : 0xf4f0ea,
      initialDark ? 0x24211d : 0xd9d3c8,
      initialDark ? 0.92 : 1.18
    );
    scene.add(hemiLight);

    const initialObra = activeObraRef.current;
    const rimLight = new THREE.DirectionalLight(initialObra.foilColor, 1.45);
    rimLight.position.set(-5.0, -1.8, -4.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xfff3e0, 2.5, 5, 3);
      softbox.position.set(2.5, 4.0, 4.0);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Master Book Hierarchy
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const bookRoot = new THREE.Group();
    stageGroup.add(bookRoot);

    const W = 1.72;
    const H = 2.46;
    const D = 0.34;
    const boardT = 0.036;
    const pageW = W - 0.065;
    const pageH = H - 0.085;
    const pageBlockD = D - boardT * 2 - 0.022;

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    let currentMaps = createFrontCoverMaps(initialObra, maxAniso);
    let currentEndpaperTex = createInnerEndpaperTexture(initialObra, maxAniso);
    let currentSpineTex = createSpineTexture(initialObra, maxAniso);
    let currentBackTex = createBackCoverTexture(initialObra, maxAniso);
    let currentRightFacingTex = createRightBlockFacingTexture(
      initialObra,
      maxAniso
    );
    const pageEdgeTex = createPageBlockTexture(maxAniso);
    disposables.push(pageEdgeTex);

    const clothMat = new THREE.MeshStandardMaterial({
      color: initialObra.coverBg,
      roughness: 0.9,
      metalness: 0.04,
    });
    const frontCoverMat = new THREE.MeshStandardMaterial({
      map: currentMaps.albedo,
      bumpMap: currentMaps.bump,
      bumpScale: 0.015,
      roughnessMap: currentMaps.roughness,
      roughness: 0.85,
      metalness: 0.16,
    });
    const innerEndpaperMat = new THREE.MeshStandardMaterial({
      map: currentEndpaperTex,
      roughness: 0.92,
      metalness: 0.0,
    });
    const endpaperMat = new THREE.MeshStandardMaterial({
      color: '#E6DEC9',
      roughness: 0.92,
      metalness: 0.0,
    });
    const spineMat = new THREE.MeshStandardMaterial({
      map: currentSpineTex,
      roughness: 0.82,
      metalness: 0.12,
    });
    const backCoverMat = new THREE.MeshStandardMaterial({
      map: currentBackTex,
      roughness: 0.84,
      metalness: 0.12,
    });
    const pageEdgeMat = new THREE.MeshStandardMaterial({
      map: pageEdgeTex,
      roughness: 0.94,
      metalness: 0.0,
    });
    const rightFacingMat = new THREE.MeshStandardMaterial({
      map: currentRightFacingTex,
      roughness: 0.92,
      metalness: 0.0,
    });
    const foilMat = new THREE.MeshStandardMaterial({
      color: initialObra.foilColor,
      roughness: 0.24,
      metalness: 0.88,
    });
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: initialObra.foilColor,
      roughness: 0.45,
      metalness: 0.28,
      side: THREE.DoubleSide,
    });
    disposables.push(
      clothMat,
      frontCoverMat,
      innerEndpaperMat,
      endpaperMat,
      spineMat,
      backCoverMat,
      pageEdgeMat,
      rightFacingMat,
      foilMat,
      ribbonMat
    );

    // 1. Articulated Front Cover Pivot (hinged at left spine x = -W/2)
    const frontCoverPivot = new THREE.Group();
    frontCoverPivot.position.set(-W / 2, 0, D / 2 - boardT / 2);
    bookRoot.add(frontCoverPivot);

    const frontGeo = new THREE.BoxGeometry(W, H, boardT);
    const frontMesh = new THREE.Mesh(frontGeo, [
      clothMat,
      clothMat,
      clothMat,
      clothMat,
      frontCoverMat,
      innerEndpaperMat,
    ]);
    frontMesh.position.x = W / 2;
    frontMesh.castShadow = true;
    frontMesh.receiveShadow = true;
    frontCoverPivot.add(frontMesh);
    disposables.push(frontGeo);

    // French-groove flexible cloth hinge joint linking front cover edge to spine cylinder
    const frontJointGeo = new THREE.CylinderGeometry(
      boardT * 0.56,
      boardT * 0.56,
      H,
      12,
      1,
      false,
      Math.PI,
      Math.PI
    );
    const frontJointMesh = new THREE.Mesh(frontJointGeo, clothMat);
    frontJointMesh.position.set(0.004, 0, 0);
    frontCoverPivot.add(frontJointMesh);
    disposables.push(frontJointGeo);

    // 2. Back Cover Board
    const backGeo = new THREE.BoxGeometry(W, H, boardT);
    const backMesh = new THREE.Mesh(backGeo, [
      clothMat,
      clothMat,
      clothMat,
      clothMat,
      endpaperMat,
      backCoverMat,
    ]);
    backMesh.position.z = -D / 2 + boardT / 2;
    backMesh.castShadow = true;
    backMesh.receiveShadow = true;
    bookRoot.add(backMesh);
    disposables.push(backGeo);

    // 3. Recessed Cotton Page Block + Right-Side Facing Page
    const blockGeo = new THREE.BoxGeometry(pageW, pageH, pageBlockD);
    const blockMesh = new THREE.Mesh(blockGeo, pageEdgeMat);
    blockMesh.position.set(-W / 2 + 0.02 + pageW / 2, 0, -0.008);
    blockMesh.castShadow = true;
    blockMesh.receiveShadow = true;
    bookRoot.add(blockMesh);
    disposables.push(blockGeo);

    const rightFacingGeo = new THREE.PlaneGeometry(pageW - 0.012, pageH - 0.012);
    const rightFacingMesh = new THREE.Mesh(rightFacingGeo, rightFacingMat);
    rightFacingMesh.position.set(
      -W / 2 + 0.02 + (pageW - 0.012) / 2,
      0,
      -0.008 + pageBlockD / 2 + 0.0025
    );
    rightFacingMesh.receiveShadow = true;
    bookRoot.add(rightFacingMesh);
    disposables.push(rightFacingGeo);

    // 4. Three Articulated Archable Cotton Pages (non-mirrored recto + verso!)
    const curvedPages: CurvedPageHandle[] = [];
    const leafW = pageW - 0.022;
    const leafH = pageH - 0.022;
    const segX = 20;
    const segY = 2;

    for (let i = 0; i < 3; i++) {
      const rectoTex = createPageRectoTexture(i, maxAniso);
      const versoTex = createPageVersoTexture(i, maxAniso);

      const rectoMat = new THREE.MeshStandardMaterial({
        map: rectoTex,
        roughness: 0.92,
        metalness: 0.0,
        side: THREE.FrontSide,
      });
      const versoMat = new THREE.MeshStandardMaterial({
        map: versoTex,
        roughness: 0.92,
        metalness: 0.0,
        side: THREE.FrontSide,
      });
      disposables.push(rectoTex, versoTex, rectoMat, versoMat);

      const frontGeo = new THREE.PlaneGeometry(leafW, leafH, segX, segY);
      frontGeo.translate(leafW / 2, 0, 0);

      // Rotate Y by PI first so normal points -Z and u runs fore-edge->spine cleanly on LEFT when opened!
      const backGeo = new THREE.PlaneGeometry(leafW, leafH, segX, segY);
      backGeo.rotateY(Math.PI);
      backGeo.translate(leafW / 2, 0, -0.0024);

      const frontBase = Float32Array.from(
        (frontGeo.attributes.position as THREE.BufferAttribute).array
      );
      const backBase = Float32Array.from(
        (backGeo.attributes.position as THREE.BufferAttribute).array
      );

      const pivot = new THREE.Group();
      pivot.position.set(-W / 2 + 0.022, 0, D / 2 - boardT - 0.006 - i * 0.008);

      const frontLeaf = new THREE.Mesh(frontGeo, rectoMat);
      frontLeaf.castShadow = !isSoftwareGl;
      frontLeaf.receiveShadow = true;

      const backLeaf = new THREE.Mesh(backGeo, versoMat);
      backLeaf.castShadow = !isSoftwareGl;
      backLeaf.receiveShadow = true;

      pivot.add(frontLeaf, backLeaf);
      bookRoot.add(pivot);
      disposables.push(frontGeo, backGeo);

      curvedPages.push({
        pivot,
        frontGeo,
        backGeo,
        baseFrontZ: frontBase,
        baseBackZ: backBase,
        leafW,
      });
    }

    // 5. Anatomically Correct Rounded Spine (thetaStart = PI -> spans -Z -> -X -> +Z cleanly)
    const spineRadius = D / 2;
    const spineGeo = new THREE.CylinderGeometry(
      spineRadius,
      spineRadius,
      H,
      28,
      1,
      false,
      Math.PI,
      Math.PI
    );
    const spineMesh = new THREE.Mesh(spineGeo, spineMat);
    spineMesh.position.x = -W / 2 + 0.006;
    spineMesh.castShadow = true;
    spineMesh.receiveShadow = true;
    bookRoot.add(spineMesh);

    const bandGeo = new THREE.CylinderGeometry(
      spineRadius + 0.007,
      spineRadius + 0.007,
      0.018,
      24,
      1,
      false,
      Math.PI * 1.05,
      Math.PI * 0.9
    );
    [-H * 0.37, H * 0.37].forEach((yPos) => {
      const band = new THREE.Mesh(bandGeo, foilMat);
      band.position.set(-W / 2 + 0.006, yPos, 0);
      bookRoot.add(band);
    });

    // Woven Headband & Tailband (cabezadas) tucked between spine and page block
    const headbandGeo = new THREE.CylinderGeometry(
      pageBlockD * 0.45,
      pageBlockD * 0.45,
      0.036,
      18,
      1,
      false,
      Math.PI,
      Math.PI
    );
    [pageH / 2 - 0.008, -pageH / 2 + 0.008].forEach((yPos) => {
      const hb = new THREE.Mesh(headbandGeo, foilMat);
      hb.position.set(-W / 2 + 0.025, yPos, -0.008);
      bookRoot.add(hb);
    });
    disposables.push(spineGeo, bandGeo, headbandGeo);

    // 6. Curved Silk Ribbon Bookmark emerging from bottom page block
    const ribbonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.08, -pageH / 2 + 0.06, -0.012),
      new THREE.Vector3(0.11, -pageH / 2 - 0.14, 0.02),
      new THREE.Vector3(0.18, -pageH / 2 - 0.32, 0.055),
      new THREE.Vector3(0.14, -pageH / 2 - 0.48, 0.02),
    ]);
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 18, 0.013, 6, false);
    ribbonGeo.scale(1.6, 1, 0.32);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonMesh.castShadow = !isSoftwareGl;
    bookRoot.add(ribbonMesh);
    disposables.push(ribbonGeo);

    // Live texture swap handler when user selects any of the 5 works
    swapObraTexturesRef.current = (nextObra: ObraEditorial) => {
      const nextMaps = createFrontCoverMaps(nextObra, maxAniso);
      const nextEndpaper = createInnerEndpaperTexture(nextObra, maxAniso);
      const nextSpine = createSpineTexture(nextObra, maxAniso);
      const nextBack = createBackCoverTexture(nextObra, maxAniso);
      const nextRightFacing = createRightBlockFacingTexture(
        nextObra,
        maxAniso
      );

      frontCoverMat.map = nextMaps.albedo;
      frontCoverMat.bumpMap = nextMaps.bump;
      frontCoverMat.roughnessMap = nextMaps.roughness;
      frontCoverMat.needsUpdate = true;

      innerEndpaperMat.map = nextEndpaper;
      innerEndpaperMat.needsUpdate = true;

      spineMat.map = nextSpine;
      spineMat.needsUpdate = true;

      backCoverMat.map = nextBack;
      backCoverMat.needsUpdate = true;

      rightFacingMat.map = nextRightFacing;
      rightFacingMat.needsUpdate = true;

      clothMat.color.set(nextObra.coverBg);
      foilMat.color.set(nextObra.foilColor);
      ribbonMat.color.set(nextObra.foilColor);

      currentMaps.albedo.dispose();
      currentMaps.bump.dispose();
      currentMaps.roughness.dispose();
      currentEndpaperTex.dispose();
      currentSpineTex.dispose();
      currentBackTex.dispose();
      currentRightFacingTex.dispose();

      currentMaps = nextMaps;
      currentEndpaperTex = nextEndpaper;
      currentSpineTex = nextSpine;
      currentBackTex = nextBack;
      currentRightFacingTex = nextRightFacing;
    };

    // Celestial Orbital Rings + Subtle Orbiting Node
    const ringsGroup = new THREE.Group();
    stageGroup.add(ringsGroup);

    const ringMat1 = new THREE.MeshStandardMaterial({
      color: initialDark ? 0xd8c29d : 0x8f754b,
      roughness: 0.5,
      metalness: 0.35,
      transparent: true,
      opacity: 0.16,
    });
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: initialDark ? 0xa39f98 : 0x55524d,
      roughness: 0.65,
      metalness: 0.25,
      transparent: true,
      opacity: 0.1,
    });
    const nodeMat = new THREE.MeshStandardMaterial({
      color: initialObra.foilColor,
      emissive: initialObra.foilColor,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.85,
      transparent: true,
      opacity: 0.72,
    });
    disposables.push(ringMat1, ringMat2, nodeMat);

    const ringGeo1 = new THREE.TorusGeometry(2.38, 0.004, 12, 160);
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(1.18, 0.22, 0.1);
    ringsGroup.add(ring1);

    const nodeGeo = new THREE.SphereGeometry(0.036, 16, 16);
    const orbitNode = new THREE.Mesh(nodeGeo, nodeMat);
    orbitNode.position.set(2.38, 0, 0);
    ring1.add(orbitNode);

    const ringGeo2 = new THREE.TorusGeometry(2.98, 0.003, 12, 160);
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-0.92, 0.42, 0.34);
    ringsGroup.add(ring2);

    const orbitNode2 = new THREE.Mesh(nodeGeo, nodeMat);
    orbitNode2.position.set(-2.98, 0, 0);
    orbitNode2.scale.setScalar(0.75);
    ring2.add(orbitNode2);

    disposables.push(ringGeo1, ringGeo2, nodeGeo);

    // Subtle radial-glow starfield (far + gentle drift)
    const STAR_COUNT = 190;
    const starTex = createSoftStarTexture();
    const starPositions = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 18;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      starPositions[i * 3 + 2] = -1.8 - Math.random() * 8.5;
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      map: starTex,
      color: initialDark ? 0xebe4d8 : 0x5c574f,
      size: 0.115,
      transparent: true,
      opacity: initialDark ? 0.56 : 0.34,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const starsPoints = new THREE.Points(starsGeo, starMat);
    scene.add(starsPoints);
    disposables.push(starTex, starsGeo, starMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // GSAP ScrollTrigger Choreography Object across the 6 Acts
    const isWide = () => window.innerWidth >= 1280;
    const isDesktop = () => window.innerWidth >= 1024;
    const xRight = () =>
      isWide() ? 1.48 : isDesktop() ? 1.24 : window.innerWidth >= 768 ? 0.92 : 0;
    const xLeft = () =>
      isWide() ? -1.48 : isDesktop() ? -1.24 : window.innerWidth >= 768 ? -0.92 : 0;
    const yMobileShift = () => (window.innerWidth < 768 ? -0.42 : 0);

    const choreo = {
      bookX: xRight(),
      bookY: yMobileShift(),
      bookZ: 0,
      rotX: 0.12,
      rotY: -0.28,
      rotZ: -0.04,
      frontOpen: 0,
      page0: 0,
      page1: 0,
      page2: 0,
      ringOpacity: 0.16,
      actProgress: 0,
    };

    const gsapCtx = gsap.context(() => {
      const storyEl = document.getElementById('scroll-story-container');
      if (!storyEl) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: storyEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.05,
        },
      });

      // Act I -> Act II: Manifiesto (frame full open double spread cleanly!)
      tl.to(choreo, {
        bookX: () => (isWide() ? 1.56 : isDesktop() ? 1.32 : 0),
        bookY: () => yMobileShift(),
        bookZ: () => (isDesktop() ? -0.45 : -0.7),
        rotX: 0.18,
        rotY: 0.12,
        rotZ: 0,
        frontOpen: -2.26,
        page0: -2.14,
        page1: -0.08,
        page2: -0.03,
        ringOpacity: 0.15,
        actProgress: 1,
        duration: 1,
        ease: 'power1.inOut',
      })
        // Sub-beat inside Act II: stagger turns page 2 & 3
        .to(choreo, {
          page1: -2.06,
          page2: -1.94,
          duration: 0.65,
          ease: 'power1.inOut',
        })
        // Act II -> Act III: Close book gracefully, slide LEFT, rotate 90° to showcase SPINE
        .to(choreo, {
          frontOpen: 0,
          page0: 0,
          page1: 0,
          page2: 0,
          bookX: () => xLeft(),
          bookY: () => yMobileShift(),
          bookZ: 0.45,
          rotX: 0.08,
          rotY: Math.PI * 0.5 - 0.14,
          rotZ: 0.02,
          ringOpacity: 0.12,
          actProgress: 2,
          duration: 1.1,
          ease: 'power2.inOut',
        })
        // Act III -> Act IV: Celestial Orbital Perspective
        .to(choreo, {
          bookX: () => xRight(),
          bookY: () => yMobileShift() + 0.06,
          bookZ: -0.2,
          rotX: 0.34,
          rotY: Math.PI * 0.78,
          rotZ: 0.15,
          ringOpacity: 0.42,
          actProgress: 3,
          duration: 1,
          ease: 'power1.inOut',
        })
        // Act IV -> Act V: Rotate 180° to showcase Back Cover & Author
        .to(choreo, {
          bookX: () => xRight(),
          bookY: () => yMobileShift(),
          bookZ: 0.18,
          rotX: 0.1,
          rotY: Math.PI - 0.2,
          rotZ: -0.03,
          ringOpacity: 0.18,
          actProgress: 4,
          duration: 1,
          ease: 'power2.inOut',
        })
        // Act V -> Act VI: Complete 360° return to Front View
        .to(choreo, {
          bookX: () => xRight(),
          bookY: () => yMobileShift(),
          bookZ: 0.08,
          rotX: 0.12,
          rotY: Math.PI * 2 - 0.24,
          rotZ: -0.03,
          ringOpacity: 0.24,
          actProgress: 5,
          duration: 1.1,
          ease: 'power2.inOut',
        });
    });

    // Pointer & touch 360° drag inspection
    const onPointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        rotX: dragOffsetRef.current.rotX,
        rotY: dragOffsetRef.current.rotY,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTiltRef.current = { x: nx, y: ny };

      if (isDraggingRef.current) {
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        dragOffsetRef.current = {
          rotY: dragStartRef.current.rotY + dx * 0.007,
          rotX: THREE.MathUtils.clamp(
            dragStartRef.current.rotX + dy * 0.005,
            -0.8,
            0.8
          ),
        };
      }
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
    };

    canvasEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
      );
      camera.position.z = w < 768 ? 8.8 : 6.7;
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    canvasEl.addEventListener('webglcontextlost', onContextLost);

    let frameId = 0;
    let disposed = false;
    let simTime = 0;
    let lastTime = performance.now();
    let lastTelemetryPush = 0;
    let lastScrollY = window.scrollY;
    let smoothScrollVel = 0;

    let smoothFrontOpen = 0;
    const smoothPages = [0, 0, 0];

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const paused = motionPausedRef.current || prefersReducedMotion;
      if (!paused) {
        simTime += delta;
      }

      // Smooth scroll-velocity tracker for responsive celestial momentum
      const currScrollY = window.scrollY;
      const rawScrollVel = (currScrollY - lastScrollY) / Math.max(delta, 0.008);
      lastScrollY = currScrollY;
      smoothScrollVel = THREE.MathUtils.damp(
        smoothScrollVel,
        THREE.MathUtils.clamp(rawScrollVel * 0.0005, -0.6, 0.6),
        6,
        delta
      );

      // Smooth theme & foil rim-light transitions
      const isDark = themeRef.current === 'dark';
      _targetBg.setHex(isDark ? 0x191919 : 0xffffff);
      _targetFog.setHex(isDark ? 0x191919 : 0xffffff);
      _targetRing.setHex(isDark ? 0xd8c29d : 0x8f754b);
      _targetStar.setHex(isDark ? 0xebe4d8 : 0x5c574f);
      _targetRim.set(activeObraRef.current.foilColor);

      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(_targetBg, 0.12);
      }
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(_targetFog, 0.12);
      }
      ringMat1.color.lerp(_targetRing, 0.12);
      ringMat1.opacity = THREE.MathUtils.lerp(
        ringMat1.opacity,
        choreo.ringOpacity,
        0.1
      );
      ringMat2.opacity = THREE.MathUtils.lerp(
        ringMat2.opacity,
        choreo.ringOpacity * 0.65,
        0.1
      );
      nodeMat.color.lerp(_targetRim, 0.1);
      nodeMat.emissive.lerp(_targetRim, 0.1);
      nodeMat.opacity = THREE.MathUtils.lerp(
        nodeMat.opacity,
        Math.min(0.95, choreo.ringOpacity * 2.2),
        0.1
      );
      rimLight.color.lerp(_targetRim, 0.1);

      starMat.color.lerp(_targetStar, 0.12);
      starMat.opacity = THREE.MathUtils.lerp(
        starMat.opacity,
        isDark ? 0.58 : 0.34,
        0.12
      );
      hemiLight.intensity = THREE.MathUtils.lerp(
        hemiLight.intensity,
        isDark ? 0.92 : 1.18,
        0.1
      );

      // Live book swap spin + gentle levitation impulse
      if (swapImpulseRef.current.spinRemaining > 0.001) {
        const stepSpin = THREE.MathUtils.damp(
          0,
          swapImpulseRef.current.spinRemaining,
          6.5,
          delta
        );
        swapImpulseRef.current.spinCurrent += stepSpin;
        swapImpulseRef.current.spinRemaining -= stepSpin;
      } else {
        swapImpulseRef.current.spinRemaining = 0;
      }
      const targetLift =
        swapImpulseRef.current.spinRemaining > 0.25 ? 0.16 : 0;
      swapImpulseRef.current.liftCurrent = THREE.MathUtils.damp(
        swapImpulseRef.current.liftCurrent,
        targetLift,
        6,
        delta
      );

      // Damped drag inspection offsets
      currentDragRef.current.rotY = THREE.MathUtils.damp(
        currentDragRef.current.rotY,
        dragOffsetRef.current.rotY,
        6,
        delta
      );
      currentDragRef.current.rotX = THREE.MathUtils.damp(
        currentDragRef.current.rotX,
        dragOffsetRef.current.rotX,
        6,
        delta
      );

      // Organic idle hover + pointer parallax tilt
      const floatY = paused ? 0 : Math.sin(simTime * 0.92) * 0.068;
      const floatRotY = paused ? 0 : Math.cos(simTime * 0.55) * 0.036;
      const floatRotZ = paused ? 0 : Math.sin(simTime * 0.42) * 0.014;
      const tiltX = paused ? 0 : pointerTiltRef.current.y * 0.08;
      const tiltY = paused ? 0 : pointerTiltRef.current.x * 0.11;

      stageGroup.position.set(
        choreo.bookX,
        choreo.bookY + floatY + swapImpulseRef.current.liftCurrent,
        choreo.bookZ
      );

      bookRoot.rotation.set(
        choreo.rotX + currentDragRef.current.rotX + tiltX,
        choreo.rotY +
          currentDragRef.current.rotY +
          swapImpulseRef.current.spinCurrent +
          floatRotY +
          tiltY,
        choreo.rotZ + floatRotZ
      );

      // Subtle breathing sway on silk ribbon bookmark
      if (!paused) {
        ribbonMesh.rotation.z = Math.sin(simTime * 1.45) * 0.045;
        ribbonMesh.rotation.x = Math.cos(simTime * 1.1) * 0.025;
      }

      // Articulated front cover & 3 turning arched cotton pages
      const mPage = manifestoOverrideRef.current;
      let targetFront = choreo.frontOpen;
      let targetPages = [choreo.page0, choreo.page1, choreo.page2];

      if (mPage !== null && Math.round(choreo.actProgress) === 1) {
        targetFront = -2.26;
        targetPages = [
          mPage >= 0 ? -2.14 : -0.04,
          mPage >= 1 ? -2.06 : -0.03,
          mPage >= 2 ? -1.94 : -0.01,
        ];
      }

      smoothFrontOpen = THREE.MathUtils.damp(
        smoothFrontOpen,
        targetFront,
        7,
        delta
      );
      frontCoverPivot.rotation.y = smoothFrontOpen;

      for (let i = 0; i < curvedPages.length; i++) {
        smoothPages[i] = THREE.MathUtils.damp(
          smoothPages[i],
          targetPages[i],
          6.5,
          delta
        );
        const handle = curvedPages[i];
        handle.pivot.rotation.y = smoothPages[i];

        // Organic paper arch during turn + gentle open-spread curvature near spine
        const turnRatio = THREE.MathUtils.clamp(-smoothPages[i] / 2.15, 0, 1);
        const midTurnCurl = Math.sin(turnRatio * Math.PI) * 0.145;
        const openSpineArch = turnRatio * 0.045;

        const fPos = handle.frontGeo.attributes.position as THREE.BufferAttribute;
        const bPos = handle.backGeo.attributes.position as THREE.BufferAttribute;

        for (let v = 0; v < fPos.count; v++) {
          const fx = fPos.getX(v);
          const uF = THREE.MathUtils.clamp(fx / handle.leafW, 0, 1);
          const archF =
            Math.sin(uF * Math.PI) * (midTurnCurl + openSpineArch) -
            uF * uF * midTurnCurl * 0.25;
          fPos.setZ(v, handle.baseFrontZ[v * 3 + 2] + archF);
        }
        fPos.needsUpdate = true;

        for (let v = 0; v < bPos.count; v++) {
          const bx = bPos.getX(v);
          const uB = THREE.MathUtils.clamp(bx / handle.leafW, 0, 1);
          const archB =
            Math.sin(uB * Math.PI) * (midTurnCurl + openSpineArch) -
            uB * uB * midTurnCurl * 0.25;
          bPos.setZ(v, handle.baseBackZ[v * 3 + 2] + archB);
        }
        bPos.needsUpdate = true;
      }

      // Celestial orbital rings & stars drift + scroll-velocity boost
      ring1.rotation.z = 0.1 + simTime * 0.055 + smoothScrollVel * 0.25;
      ring2.rotation.z = 0.34 - simTime * 0.036 - smoothScrollVel * 0.18;
      starsPoints.rotation.y =
        pointerTiltRef.current.x * 0.035 + simTime * 0.012;
      starsPoints.position.y = THREE.MathUtils.damp(
        starsPoints.position.y,
        -smoothScrollVel * 0.45,
        5,
        delta
      );

      // Push throttled telemetry (every ~90ms)
      if (now - lastTelemetryPush > 90 && telemetryCbRef.current) {
        lastTelemetryPush = now;
        const rawDeg = THREE.MathUtils.radToDeg(
          choreo.rotY + currentDragRef.current.rotY + 0.28
        );
        const normDeg = Math.round(((rawDeg % 360) + 360) % 360);
        const actIdx = Math.min(
          Math.max(Math.round(choreo.actProgress), 0),
          5
        );
        telemetryCbRef.current(normDeg, actIdx);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      gsapCtx.revert();
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);
      currentMaps.albedo.dispose();
      currentMaps.bump.dispose();
      currentMaps.roughness.dispose();
      currentEndpaperTex.dispose();
      currentSpineTex.dispose();
      currentBackTex.dispose();
      currentRightFacingTex.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="fixed inset-0 z-[1] flex items-center justify-center pointer-events-none">
        <div className="opacity-35">
          <SolarEyeEmblem size={260} animate className="text-[var(--pu-accent)]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-[1] w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Escenario 3D persistente del libro maestro de Percepción Universal"
      role="img"
    />
  );
};
