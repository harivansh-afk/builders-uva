<script>
  import { eventBySlug, longDate } from '../lib/events.js'
  import { calendarLinks } from '../lib/calendar.js'
  import { navigate } from '../lib/router.svelte.js'

  let { slug } = $props()
  const event = $derived(eventBySlug(slug))
  const calendar = $derived(event ? calendarLinks(event) : null)
  const registered = localStorage.getItem(`registered:${slug}`)

  $effect(() => { if (!registered) navigate(`/events/${slug}/register`, { replace: true }) })
</script>

{#if event && registered}
  <div class="registered">
    <a class="back" href="/events/{slug}" aria-label="Back to {event.name}"><svg viewBox="0 0 3 5" aria-hidden="true"><circle cx="2.5" cy="0.5" r="0.36"/><circle cx="1.5" cy="1.5" r="0.36"/><circle cx="0.5" cy="2.5" r="0.36"/><circle cx="1.5" cy="3.5" r="0.36"/><circle cx="2.5" cy="4.5" r="0.36"/></svg> {event.name}</a>
    <header>
      <h1 class="lede">You're registered.</h1>
      <p class="meta details">Q&amp;A with {event.name}, {longDate(event.date)}{#if event.time}, {event.time}{/if}{#if event.location}, {event.location}{/if}</p>
    </header>
    <p class="links">
      <a class="ink" href={calendar.googleUrl} target="_blank" rel="noopener noreferrer">Google Calendar</a>
      <a class="ink" href={calendar.icsHref} download={`builders-uva-${event.slug}.ics`}>Apple or Outlook</a>
    </p>
  </div>
{/if}

<style>
  .registered { display: grid; gap: var(--s5); }
  .lede { max-width: 30ch; }
  .details { margin-top: var(--s3); }
  .links { display: flex; flex-wrap: wrap; gap: var(--s3); font-size: 20px; }
  @media (max-width: 899px) { .registered { gap: var(--s4); } }
</style>
