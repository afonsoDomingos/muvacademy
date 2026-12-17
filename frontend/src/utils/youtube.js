export const DEFAULT_YOUTUBE_SHORTS = [
  {
    title: 'MUV Academy Short #1',
    url: 'https://www.youtube.com/shorts/OTfRuJ5C8d0',
    active: true
  },
  {
    title: 'MUV Academy Short #2',
    url: 'https://www.youtube.com/shorts/61ALbHp9t7s',
    active: true
  },
  {
    title: 'MUV Academy Short #3',
    url: 'https://www.youtube.com/shorts/5DD5-ZlrpjE',
    active: true
  },
  {
    title: 'MUV Academy Short #4',
    url: 'https://www.youtube.com/shorts/ThBMRqZHF1E',
    active: true
  },
  {
    title: 'MUV Academy Short #5',
    url: 'https://www.youtube.com/shorts/IoZXFBq8CMA',
    active: true
  },
  {
    title: 'MUV Academy Short #6',
    url: 'https://www.youtube.com/shorts/mFIHpDlCLq8',
    active: true
  }
]

/**
 * Extracts an 11-character YouTube video ID from Shorts, watch, share, or embed URLs.
 */
export function extractYouTubeId(url) {
  if (!url || typeof url !== 'string') return null
  const trimmed = url.trim()
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed

  const patterns = [
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /[?&]v=([a-zA-Z0-9_-]{11})/
  ]

  for (const pattern of patterns) {
    const match = trimmed.match(pattern)
    if (match && match[1]) return match[1]
  }
  return null
}

export function getYouTubeEmbedUrl(url, autoplay = false) {
  const id = extractYouTubeId(url)
  if (!id) return null
  return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1${autoplay ? '&autoplay=1' : ''}`
}

export function getYouTubeThumbnailUrl(url) {
  const id = extractYouTubeId(url)
  if (!id) return null
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
}

/**
 * Merges API shorts with DEFAULT_YOUTUBE_SHORTS, preserving saved order and active state
 * while ensuring any default short whose video ID is missing is always included.
 */
export function mergeYouTubeShorts(apiShorts) {
  const saved = Array.isArray(apiShorts) ? apiShorts : []
  const existingIds = new Set(
    saved.map(item => extractYouTubeId(item?.url)).filter(Boolean)
  )
  const missingDefaults = DEFAULT_YOUTUBE_SHORTS.filter(item => {
    const id = extractYouTubeId(item.url)
    return id && !existingIds.has(id)
  })
  return [...saved, ...missingDefaults]
}
