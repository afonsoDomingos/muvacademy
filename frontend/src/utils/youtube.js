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
