// Loads the room's pictures and models as separate files, then starts room.js.
// Before this they were all packed inside one 21.7 MB page.
{
  const $ = (id) => document.getElementById(id)

  async function boot() {
    const names = { ...window.hubFiles }
    for (const c of window.hubCovers) names[c + '.jpg'] = [c + '.webp', 32000]
    // These twelve pictures only show while Splash Force is one of the games on the TV.
    if (!window.hubGames.some((g) => g.id === 'park'))
      for (const k of Object.keys(names)) if (/^(splash|duck\d+)\.jpg$/.test(k)) delete names[k]
    const all = Object.entries(names),
      total = all.reduce((n, [, f]) => n + f[1], 0)
    let done = 0
    window.tape = {}
    const get = async ([key, [file, size]]) => {
      for (let attempt = 0; ; attempt++) {
        try {
          const res = await fetch('assets/' + file)
          if (!res.ok) throw Error(file + ' ' + res.status)
          const body = file.endsWith('.gz') ? new Response(res.body.pipeThrough(new DecompressionStream('gzip'))) : res
          window.tape[key] = new Uint8Array(await body.arrayBuffer())
          break
        } catch (err) {
          if (attempt > 1) throw err
        }
      }
      done += size
      $('load').textContent = 'Warming up the TV… ' + Math.min(99, Math.round((100 * done) / total)) + '%'
    }
    const queue = all.sort((a, b) => b[1][1] - a[1][1])
    await Promise.all(
      Array.from({ length: 6 }, async () => {
        while (queue.length) await get(queue.shift())
      }),
    )
    const s = document.createElement('script')
    s.src = 'room.js'
    s.onerror = () => ($('load').textContent = 'The room did not load. Please open it again.')
    document.body.append(s)
  }
  boot().catch((e) => {
    console.error(e)
    $('load').textContent = 'Some of the room did not load. Please open it again.'
  })
}
