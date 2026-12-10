// Theme colors shared by every canvas glass control, calibrated to QìωíQ monochrome ink tokens.
export type GlassThemeName = 'light' | 'dark'

export type GlassTokens = {
  /** Page color the glass refracts where nothing is drawn beneath it. */
  surface: string
  track: string
  accent: string
  accentDeep: string
  onAccent: string
  frostCenter: string
  frostEdge: string
  text: string
  textMuted: string
  well: string
}

export const glassTokens: Record<GlassThemeName, GlassTokens> = {
  light: {
    surface: '#f7f7f6',
    track: '#d6d5d0',
    accent: '#17181A',
    accentDeep: '#0A0A0A',
    onAccent: '#FFFFFF',
    frostCenter: '#ffffff',
    frostEdge: '#ecebe7',
    text: '#17181A',
    textMuted: '#5C5B56',
    well: 'rgba(23, 24, 26, 0.06)',
  },
  dark: {
    surface: '#141414',
    track: '#333336',
    accent: '#F4F3F1',
    accentDeep: '#D6D5D0',
    onAccent: '#0A0A0A',
    frostCenter: '#262629',
    frostEdge: '#1a1a1d',
    text: '#FFFFFF',
    textMuted: '#9A9A9A',
    well: 'rgba(255, 255, 255, 0.07)',
  },
}

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h.slice(0, 6), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
