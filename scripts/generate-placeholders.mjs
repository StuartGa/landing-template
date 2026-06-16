#!/usr/bin/env node
/**
 * Generates placeholder WebP images for local dev before client assets are added.
 * Run: npm run generate:placeholders
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT_DIR = path.resolve('public/images')

/** @type {Array<{ name: string; width: number; height: number; color: string }>} */
const placeholders = [
  { name: 'hero.webp', width: 1600, height: 900, color: '#2a2a2a' },
  { name: 'operational.webp', width: 1600, height: 900, color: '#353534' },
  { name: 'capacity.webp', width: 1280, height: 720, color: '#3a3939' },
  { name: 'category-1.webp', width: 800, height: 450, color: '#594138' },
  { name: 'category-2.webp', width: 800, height: 450, color: '#594138' },
  { name: 'category-3.webp', width: 800, height: 450, color: '#594138' },
  { name: 'product-1.webp', width: 600, height: 600, color: '#201f1f' },
  { name: 'product-2.webp', width: 600, height: 600, color: '#201f1f' },
  { name: 'product-3.webp', width: 600, height: 600, color: '#201f1f' },
  { name: 'product-4.webp', width: 600, height: 600, color: '#201f1f' },
  { name: 'product-5.webp', width: 600, height: 600, color: '#201f1f' },
  { name: 'product-6.webp', width: 800, height: 450, color: '#2a2a2a' },
  { name: 'product-7.webp', width: 800, height: 450, color: '#2a2a2a' },
  { name: 'logo-header.webp', width: 400, height: 108, color: '#f26522' },
  { name: 'logo.webp', width: 400, height: 108, color: '#f26522' },
  { name: 'logo-white.webp', width: 400, height: 108, color: '#e5e2e1' },
  { name: 'logo-icon.webp', width: 192, height: 192, color: '#f26522' },
]

await mkdir(OUT_DIR, { recursive: true })

for (const { name, width, height, color } of placeholders) {
  const output = path.join(OUT_DIR, name)
  await sharp({
    create: { width, height, channels: 3, background: color },
  })
    .webp({ quality: 80 })
    .toFile(output)
  console.log(`Created ${name}`)
}

console.log(`\n${placeholders.length} placeholder images in public/images/`)
