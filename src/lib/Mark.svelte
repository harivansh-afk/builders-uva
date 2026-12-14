<script>
  const GROW = 0.28
  const REACH = 1.2
  const EASE = 0.22
  const BAND = 80

  function magnify(el) {
    const hover = matchMedia('(hover: hover)')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const letters = [...el.children]
    const values = letters.map(() => 0)
    let rest = null
    let cursor = null
    let raf = 0

    const measure = () => {
      const box = el.getBoundingClientRect()
      rest = {
        em: parseFloat(getComputedStyle(el).fontSize),
        y: box.top + scrollY + box.height / 2,
        band: Math.max(BAND, box.height),
        reach: REACH * box.height,
        xs: letters.map((node) => {
          const r = node.getBoundingClientRect()
          return r.left + r.width / 2
        }),
      }
    }

    const step = () => {
      raf = 0
      if (!rest) return
      const near = cursor && Math.abs(cursor.y - (rest.y - scrollY)) < rest.band
      let moving = false
      let offset = 0
      const shifts = []
      for (let i = 0; i < letters.length; i++) {
        const target = near ? Math.exp(-(((cursor.x - rest.xs[i]) / rest.reach) ** 2)) : 0
        if (Math.abs(target - values[i]) < 0.001) values[i] = target
        else {
          values[i] += (target - values[i]) * EASE
          moving = true
        }
        const pad = values[i] * rest.em * 0.1
        shifts.push(offset + pad)
        offset += pad * 2
      }
      const center = offset / 2
      letters.forEach((node, i) => {
        node.style.transform = values[i] ? `translateX(${(shifts[i] - center).toFixed(2)}px) scale(${(1 + GROW * values[i]).toFixed(4)})` : ''
      })
      if (moving) raf = requestAnimationFrame(step)
    }

    const wake = () => { if (!raf) raf = requestAnimationFrame(step) }
    const move = (e) => {
      if (!hover.matches || reduced.matches || e.pointerType !== 'mouse') return
      cursor = { x: e.clientX, y: e.clientY }
      wake()
    }
    const out = (e) => {
      if (e.relatedTarget || !cursor) return
      cursor = null
      wake()
    }

    document.fonts.ready.then(measure)
    addEventListener('resize', measure)
    addEventListener('pointermove', move)
    addEventListener('pointerout', out)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', measure)
      removeEventListener('pointermove', move)
      removeEventListener('pointerout', out)
    }
  }
</script>

<a class="mark" href="/" aria-label="builders@uva home" {@attach magnify}><span class="letter">*</span><span class="letter"><span class="slant">b</span></span></a>

<style>
  .mark {
    position: absolute;
    z-index: 2;
    top: max(19px, env(safe-area-inset-top));
    left: max(19px, env(safe-area-inset-left));
    display: inline-flex;
    align-items: baseline;
    font-family: var(--mono);
    font-size: var(--text-mark);
    line-height: 1;
    letter-spacing: -0.133em;
    color: var(--muted);
  }
  .mark:is(:hover, :focus-visible) { color: var(--fg); }
  .letter {
    position: relative;
    display: inline-block;
    line-height: 1;
    transform-origin: 50% 78%;
  }
  .slant { display: inline-block; transform: skewX(-12deg); }
</style>
