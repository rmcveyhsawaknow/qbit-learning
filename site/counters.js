// Do not send URL fragments, page text, credentials, referrers or user identifiers.
export async function counter(name, action) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 6500)
  try {
    const key = 'rmcveyhsawaknow.qbit-learning.' + name
    const response = await fetch('https://countapi.mileshilliard.com/api/v1/' + action + '/' + key, {
      cache: 'no-store',
      keepalive: action === 'hit',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      redirect: 'error',
      signal: controller.signal,
    })
    const data = await response.json()
    if (action === 'get' && response.status === 404 && data.error === 'Key not found') return 0
    const n = Number(data.value)
    if (!response.ok || data.key !== key || !/^\d+$/.test(String(data.value)) || !Number.isSafeInteger(n)) {
      throw new Error('Counter unavailable')
    }
    return n
  } finally {
    clearTimeout(timer)
  }
}
