export type SearchService = {
  emoji: string
  title: string
  subtitle: string
  keywords: string[]
}

export const SEARCH_CATALOG: SearchService[] = [
  {
    emoji: '🔊',
    title: 'Sound & Audio',
    subtitle: 'Speaker, no sound, low volume, buzzing & audio IC repair',
    keywords: [
      'speaker', 'speakers', 'spkr', 'sound', 'audio', 'volume', 'mute', 'no sound', 'no audio',
      'low volume', 'crackling', 'buzzing', 'distortion', 'noise', 'echo', 'static',
      'headphone', 'earphone', 'soundbar', 'arc', 'earc', 'audio circuit', 'amplifier', 'voice',
    ],
  },
  {
    emoji: '💡',
    title: 'Backlight Repair',
    subtitle: 'Dark or dim display, LED strips & sound with no picture',
    keywords: [
      'backlight', 'led strip', 'strips', 'dark', 'dim', 'brightness', 'shadow',
      'black screen', 'blank screen', 'no picture', 'sound no picture', 'audio no video',
      'sound but no display', 'flashlight', 'half dark', 'flicker', 'flickering',
    ],
  },
  {
    emoji: '🖥️',
    title: 'Screen & Display',
    subtitle: 'Lines on screen, colour faults, blur & picture distortion',
    keywords: [
      'screen', 'display', 'picture', 'panel', 'lines', 'vertical lines', 'horizontal lines',
      'stripes', 'bars', 'flicker', 'flickering', 'glitch', 'blur', 'double image', 'ghosting',
      'color', 'colour', 'tint', 'green screen', 'blue screen', 'white screen', 'black screen',
      'cracked', 'crack', 'broken', 'damaged', 'dead pixel', 'spot', 'patch', 'no video',
    ],
  },
  {
    emoji: '📺',
    title: 'LED & LCD Repair',
    subtitle: 'Complete diagnosis & repair for LED and LCD TVs',
    keywords: [
      'led', 'lcd', 'tv', 'television', 'repair', 'service', 'screen', 'display',
      'samsung', 'lg', 'sony', 'mi', 'xiaomi', 'redmi', 'oneplus', 'tcl', 'vu', 'hisense',
      'panasonic', 'philips', 'toshiba', 'haier', 'kodak', 'thomson', 'sansui', 'onida', 'bpl',
    ],
  },
  {
    emoji: '✨',
    title: 'OLED & QLED Repair',
    subtitle: 'Specialised panel bonding, COF & advanced display care',
    keywords: [
      'oled', 'qled', 'neo qled', '4k', '8k', 'uhd', 'hdr', 'burn in', 'burn-in',
      'bonding', 'panel bonding', 'cof', 'ribbon', 'flex', 'curved', 'bravia',
    ],
  },
  {
    emoji: '🔌',
    title: 'Power Board Repair',
    subtitle: 'TV won’t turn on, blinking red light, restarts or no power',
    keywords: [
      'power', 'power board', 'smps', 'psu', 'not turning on', 'wont turn on', "won't turn on",
      'no power', 'dead', 'red light', 'blinking', 'standby', 'turning off', 'auto off',
      'restart', 'restarting', 'boot loop', 'fuse', 'capacitor', 'voltage', 'surge',
      'short circuit', 'spark', 'burning', 'adapter', 'cable', 'plug', 'lightning',
    ],
  },
  {
    emoji: '🧩',
    title: 'Motherboard Repair',
    subtitle: 'Main board, audio IC, logo stuck & signal circuit repair',
    keywords: [
      'motherboard', 'main board', 'mainboard', 'logic board', 'pcb', 'circuit', 'board',
      'ic', 'audio ic', 'speaker ic', 'chip', 'processor', 'stuck on logo', 'logo stuck', 'boot',
      'hanging', 'freeze', 'no signal', 'dead', 'water damage', 'moisture',
    ],
  },
  {
    emoji: '🎛️',
    title: 'T-Con Board',
    subtitle: 'Timing controller board for lines, solarized or half picture',
    keywords: [
      'tcon', 't-con', 'timing controller', 'board', 'lines', 'half picture', 'half screen',
      'solarized', 'negative color', 'inverted', 'missing picture', 'bar', 'bars',
    ],
  },
  {
    emoji: '🎮',
    title: 'HDMI Port Repair',
    subtitle: 'HDMI, ARC soundbar, USB & set-top box signal repair',
    keywords: [
      'hdmi', 'port', 'ports', 'socket', 'jack', 'usb', 'av', 'rca', 'vga', 'optical',
      'arc', 'earc', 'soundbar', 'external speaker', 'no signal', 'loose port', 'broken pin',
      'set top box', 'tata play', 'tatasky', 'airtel', 'dish', 'ps5', 'ps4', 'xbox',
      'playstation', 'console', 'laptop', 'firestick', 'fire stick', 'chromecast', 'apple tv',
      'input', 'source',
    ],
  },
  {
    emoji: '📶',
    title: 'Smart TV & Wi-Fi',
    subtitle: 'Wi-Fi drops, Bluetooth speakers, casting & network setup',
    keywords: [
      'wifi', 'wi-fi', 'smart', 'smart tv', 'internet', 'network', 'wireless', 'lan',
      'ethernet', 'hotspot', 'disconnecting', 'cant connect', "can't connect", 'connecting',
      'bluetooth', 'bluetooth speaker', 'speaker pairing', 'remote', 'pairing', 'casting',
      'screen mirror', 'miracast', 'airplay',
    ],
  },
  {
    emoji: '💻',
    title: 'Smart TV Software',
    subtitle: 'Slow TV, app crashes, Android/WebOS/Tizen & firmware fixes',
    keywords: [
      'software', 'firmware', 'update', 'android', 'android tv', 'google tv', 'webos', 'tizen',
      'os', 'app', 'apps', 'youtube', 'netflix', 'prime', 'hotstar', 'disney',
      'slow', 'lag', 'hang', 'hanging', 'freeze', 'freezing', 'crash', 'reset', 'factory reset',
    ],
  },
  {
    emoji: '🛠️',
    title: 'Wall Mount & Install',
    subtitle: 'Safe TV wall mounting, bracket setup, unmounting & relocation',
    keywords: [
      'wall', 'mount', 'mounting', 'wall mount', 'install', 'installation', 'unmount',
      'uninstall', 'relocate', 'relocation', 'shift', 'bracket', 'stand', 'table top',
      'swivel', 'tilt', 'setup', 'demo', 'hang',
    ],
  },
  {
    emoji: '🔍',
    title: 'TV Inspection',
    subtitle: 'Doorstep technician checkup, fault diagnosis & repair quote',
    keywords: [
      'inspection', 'check', 'checkup', 'check-up', 'diagnose', 'diagnosis', 'estimate',
      'quote', 'cost', 'price', 'visit', 'home visit', 'doorstep', 'technician', 'service',
      'remote', 'problem', 'issue', 'fault', 'help',
    ],
  },
]

export const POPULAR_SEARCHES = [
  'Speaker',
  'No sound',
  'Black screen',
  'Lines on screen',
  'Won’t turn on',
  'HDMI port',
  'Wi-Fi',
  'Wall mount',
]

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'at', 'be', 'but', 'coming', 'for', 'from', 'getting', 'having',
  'help', 'i', 'in', 'is', 'it', 'my', 'need', 'not', 'of', 'on', 'or', 'please', 'repair',
  'service', 'showing', 'the', 'to', 'with', 'working',
])

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

const compact = (value: string) => normalize(value).replace(/\s+/g, '')

function editDistance(a: string, b: string): number {
  if (a === b) return 0
  if (Math.abs(a.length - b.length) > 2) return 3
  const prev = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0]
    prev[0] = i
    for (let j = 1; j <= b.length; j++) {
      const nextDiag = prev[j]
      prev[j] =
        a[i - 1] === b[j - 1]
          ? diag
          : 1 + Math.min(diag, prev[j], prev[j - 1])
      diag = nextDiag
    }
  }
  return prev[b.length]
}

export function searchServices(query: string, limit = 6): SearchService[] {
  const cleanQuery = normalize(query)
  if (!cleanQuery) return []

  const compactQuery = compact(query)
  const rawTokens = cleanQuery.split(' ').filter(Boolean)
  const meaningful = rawTokens.filter((t) => !STOP_WORDS.has(t) && t !== 'tv' && t !== 'television')
  const tokens = meaningful.length > 0 ? meaningful : rawTokens

  const scored = SEARCH_CATALOG.map((item) => {
    const titleNorm = normalize(item.title)
    const titleCompact = compact(item.title)
    const subNorm = normalize(item.subtitle)
    const kwNorms = item.keywords.map(normalize)
    const kwCompacts = item.keywords.map(compact)
    const vocabWords = Array.from(
      new Set([
        ...titleNorm.split(' '),
        ...subNorm.split(' '),
        ...kwNorms.flatMap((k) => k.split(' ')),
      ].filter((w) => w.length >= 2)),
    )

    let score = 0

    // Whole-query phrase matches
    if (titleNorm === cleanQuery || titleCompact === compactQuery) score += 120
    else if (titleNorm.startsWith(cleanQuery)) score += 90
    else if (titleNorm.includes(cleanQuery) || titleCompact.includes(compactQuery)) score += 70

    if (kwNorms.some((k) => k === cleanQuery) || kwCompacts.some((k) => k === compactQuery)) {
      score += 85
    } else if (
      kwNorms.some((k) => k.includes(cleanQuery) || (cleanQuery.length >= 5 && cleanQuery.includes(k))) ||
      kwCompacts.some((k) => k.includes(compactQuery))
    ) {
      score += 55
    } else if (subNorm.includes(cleanQuery)) {
      score += 40
    }

    // Per-token matches (handles multi-word queries & typos)
    let matchedTokens = 0
    for (const token of tokens) {
      let bestTokenScore = 0
      if (titleNorm.split(' ').some((w) => w.startsWith(token))) {
        bestTokenScore = Math.max(bestTokenScore, 45)
      } else if (titleNorm.includes(token)) {
        bestTokenScore = Math.max(bestTokenScore, 35)
      }

      for (const kw of kwNorms) {
        if (kw === token) bestTokenScore = Math.max(bestTokenScore, 55)
        else if (kw.split(' ').some((w) => w === token)) bestTokenScore = Math.max(bestTokenScore, 42)
        else if (token.length >= 3 && kw.split(' ').some((w) => w.startsWith(token))) bestTokenScore = Math.max(bestTokenScore, 32)
        else if (token.length >= 4 && kw.includes(token)) bestTokenScore = Math.max(bestTokenScore, 24)
      }

      if (bestTokenScore === 0 && subNorm.split(' ').some((w) => w.startsWith(token))) {
        bestTokenScore = 20
      }

      // Fuzzy typo tolerance for >= 5 character words
      if (bestTokenScore === 0 && token.length >= 5) {
        const maxDist = token.length >= 8 ? 2 : 1
        for (const word of vocabWords) {
          if (Math.abs(word.length - token.length) > maxDist) continue
          const dist = editDistance(token, word)
          if (dist <= maxDist) {
            bestTokenScore = Math.max(bestTokenScore, dist === 1 ? 22 : 14)
          }
        }
      }

      if (bestTokenScore > 0) {
        matchedTokens += 1
        score += bestTokenScore
      }
    }

    if (tokens.length > 1 && matchedTokens > 1) {
      score += matchedTokens * 18
    }

    return { item, score }
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item)

  return scored
}
