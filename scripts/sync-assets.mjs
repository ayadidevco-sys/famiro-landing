/**
 * Syncs the responsive brand image variants and the 22 verified Phosphor SVGs
 * into the Vite public directory.
 *
 * Sources:
 *   - ../famiro_logo_transparent.png (logo)
 *   - ../stitch-export/assets/famiro_adaptive_app_icon.jpeg (app icon)
 *   - ../stitch-export/assets/icons/web/{colored,currentColor}/*.svg
 *
 * Only the resized variants are published; the full-size originals stay at
 * those source paths and are never served.
 *
 * Override the source root with FAMIRO_ASSETS_DIR when the exported assets
 * live somewhere else.
 */
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const EXPECTED_ICON_FILES = [
  'ph-backpack-regular.svg',
  'ph-bell-ringing-duotone.svg',
  'ph-car-profile-duotone.svg',
  'ph-caret-down-regular.svg',
  'ph-chat-circle-slash-duotone.svg',
  'ph-check-circle-duotone.svg',
  'ph-clock-countdown-duotone.svg',
  'ph-device-mobile-duotone.svg',
  'ph-eye-slash-duotone.svg',
  'ph-globe-duotone.svg',
  'ph-globe-regular.svg',
  'ph-heart-duotone.svg',
  'ph-info-duotone.svg',
  'ph-lock-simple-duotone.svg',
  'ph-map-pin-line-duotone.svg',
  'ph-minus-regular.svg',
  'ph-plus-regular.svg',
  'ph-shield-check-duotone.svg',
  'ph-trash-duotone.svg',
  'ph-user-check-duotone.svg',
  'ph-user-duotone.svg',
  'ph-users-three-duotone.svg',
]

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(scriptDir, '..')
const assetsRoot = process.env.FAMIRO_ASSETS_DIR
  ? path.resolve(process.env.FAMIRO_ASSETS_DIR)
  : path.resolve(projectRoot, '..', 'stitch-export', 'assets')

const imagesDir = path.join(projectRoot, 'public', 'images')
const iconsDir = path.join(projectRoot, 'public', 'icons')

// Header and footer logos render at <=128 CSS px; 384w covers 3x screens.
const LOGO_WIDTHS = [128, 256, 384]
// Hero mockup renders at 32 CSS px, the early access banner at 64 CSS px.
const APP_ICON_WIDTHS = [64, 96, 128, 192]

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`

function assertPng(buffer, label) {
  if (buffer.length === 0 || !buffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error(`${label} is not a valid PNG file.`)
  }
}

async function writeVariants(buffer, baseName, widths) {
  const summary = []

  for (const width of widths) {
    const resized = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toBuffer()
    await writeFile(path.join(imagesDir, `${baseName}-${width}.png`), resized)
    summary.push(`${width}w ${kb(resized.length)}`)
  }

  return summary.join(', ')
}

async function syncLogo() {
  const sourcePath = path.resolve(projectRoot, '..', 'famiro_logo_transparent.png')
  const pngBuffer = await readFile(sourcePath)

  assertPng(pngBuffer, 'Famiro transparent logo')
  return writeVariants(pngBuffer, 'famiro-logo', LOGO_WIDTHS)
}

async function syncAppIcon() {
  const sourcePath = path.join(assetsRoot, 'famiro_adaptive_app_icon.jpeg')
  const pngBuffer = await readFile(sourcePath)

  assertPng(pngBuffer, 'Famiro adaptive app icon')
  return writeVariants(pngBuffer, 'famiro-app-icon', APP_ICON_WIDTHS)
}

async function syncIconVariant(variant) {
  const sourceDir = path.join(assetsRoot, 'icons', 'web', variant)
  const targetDir = path.join(iconsDir, variant)
  const entries = await readdir(sourceDir, { withFileTypes: true })
  const sourceFiles = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.svg'))
    .map((entry) => entry.name)
    .sort()

  const missing = EXPECTED_ICON_FILES.filter((name) => !sourceFiles.includes(name))
  const unexpected = sourceFiles.filter((name) => !EXPECTED_ICON_FILES.includes(name))
  if (missing.length > 0 || unexpected.length > 0) {
    throw new Error(
      `Icon manifest mismatch in ${variant}: missing [${missing.join(', ')}], unexpected [${unexpected.join(', ')}]`,
    )
  }

  await mkdir(targetDir, { recursive: true })
  const existing = await readdir(targetDir, { withFileTypes: true })
  await Promise.all(
    existing
      .filter((entry) => entry.isFile() && entry.name.endsWith('.svg') && !EXPECTED_ICON_FILES.includes(entry.name))
      .map((entry) => rm(path.join(targetDir, entry.name))),
  )

  let bytes = 0
  for (const name of EXPECTED_ICON_FILES) {
    const sourcePath = path.join(sourceDir, name)
    const outputPath = path.join(targetDir, name)
    const buffer = await readFile(sourcePath)
    if (!buffer.toString('utf8').includes('<svg')) {
      throw new Error(`${variant}/${name} is not an SVG file.`)
    }
    await copyFile(sourcePath, outputPath)
    bytes += buffer.length
  }

  return { targetDir, count: EXPECTED_ICON_FILES.length, bytes }
}

async function main() {
  const sourceEntries = await readdir(assetsRoot).catch(() => {
    throw new Error(`Asset source directory not found: ${assetsRoot}`)
  })
  if (!sourceEntries.length) {
    throw new Error(`Asset source directory is empty: ${assetsRoot}`)
  }

  await mkdir(imagesDir, { recursive: true })
  await mkdir(iconsDir, { recursive: true })

  const logo = await syncLogo()
  const appIcon = await syncAppIcon()
  const colored = await syncIconVariant('colored')
  const currentColor = await syncIconVariant('currentColor')

  console.log(`[sync-assets] source: ${assetsRoot}`)
  console.log(`[sync-assets] logo: ${logo}`)
  console.log(`[sync-assets] app icon: ${appIcon}`)
  console.log(`[sync-assets] ${colored.count} colored icons (${kb(colored.bytes)}) -> ${path.relative(projectRoot, colored.targetDir)}`)
  console.log(`[sync-assets] ${currentColor.count} currentColor icons (${kb(currentColor.bytes)}) -> ${path.relative(projectRoot, currentColor.targetDir)}`)
}

main().catch((error) => {
  console.error(`[sync-assets] ${error.message}`)
  process.exitCode = 1
})
