export default defineEventHandler(async () => {
  const config = useRuntimeConfig()
  const engineUrl = (config.public.engineUrl || 'http://localhost:5173').replace(/\/$/, '')
  try {
    const data = await $fetch<{
      season?: { from: string; to: string }
      stalls?: unknown[]
    }>(`${engineUrl}/xmas.json`, {
      timeout: 1500
    })
    return {
      season: data.season || null,
      stallCount: Array.isArray(data.stalls) ? data.stalls.length : 0
    }
  } catch {
    return null
  }
})
