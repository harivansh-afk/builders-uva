<script>
  import Home from './pages/Home.svelte'
  import Event from './pages/Event.svelte'
  import Register from './pages/Register.svelte'
  import Registered from './pages/Registered.svelte'
  import Admin from './pages/Admin.svelte'
  import Footer from './lib/Footer.svelte'
  import Mark from './lib/Mark.svelte'
  import Events from './pages/Events.svelte'
  import Cohorts from './pages/Cohorts.svelte'
  import Apply from './pages/Apply.svelte'
  import Manifesto from './pages/Manifesto.svelte'
  import { route } from './lib/router.svelte.js'
  import { eventBySlug } from './lib/events.js'

  const page = $derived.by(() => {
    const p = route.path
    if (p === '/') return { name: 'home', title: 'builders@uva' }
    if (p === '/events') return { name: 'events', title: 'Events' }
    if (p === '/cohorts') return { name: 'cohorts', title: 'Cohorts' }
    if (p === '/manifesto') return { name: 'manifesto', title: 'Manifesto' }
    const registration = p.match(/^\/events\/([^/]+)\/register\/?$/)
    if (registration) return { name: 'register', slug: registration[1], title: 'Register' }
    const registered = p.match(/^\/events\/([^/]+)\/registered\/?$/)
    if (registered) return { name: 'registered', slug: registered[1], title: 'Registered' }
    if (p.startsWith('/events/')) {
      const slug = p.slice('/events/'.length)
      return { name: 'event', slug, title: eventBySlug(slug)?.name ?? 'Events' }
    }
    if (['/apply', '/apply/', '/interest', '/interest/', '/join', '/join/'].includes(p)) return { name: 'apply', title: 'Apply' }
    if (p === '/admin' || p === '/admin/') return { name: 'admin', title: 'Admin' }
    return { name: 'missing', title: 'Not found' }
  })

  $effect(() => { document.title = page.title })
</script>

{#if page.name !== 'home'}<Mark />{/if}

<div class="shell">
  {#if page.name === 'home'}
    <main class="home"><Home /></main>
  {:else}
    <main class="page" class:admin-page={page.name === 'admin'}>
      {#key route.path}
        {#if page.name === 'events'}
          <Events />
        {:else if page.name === 'cohorts'}
          <Cohorts />
        {:else if page.name === 'manifesto'}
          <Manifesto />
        {:else if page.name === 'event'}
          <Event slug={page.slug} />
        {:else if page.name === 'register'}
          <Register slug={page.slug} />
        {:else if page.name === 'registered'}
          <Registered slug={page.slug} />
        {:else if page.name === 'apply'}
          <Apply />
        {:else if page.name === 'admin'}
          <Admin />
        {:else}
          <div class="missing">
            <p class="label">404</p>
            <p class="lede">Nothing here. <a class="ink" href="/">Go home.</a></p>
          </div>
        {/if}
      {/key}
    </main>
  {/if}
  <Footer logos={page.name === 'home'} />
</div>

<style>
  .shell {
    display: grid;
    grid-template-rows: 1fr auto;
    min-height: 100dvh;
  }
  .home { display: grid; place-items: center; padding: 0 var(--gutter); }
  .page {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: center;
    width: min(1120px, 100%);
    margin: 0 auto;
    padding: var(--top) var(--gutter);
  }
  .missing { display: grid; gap: var(--s4); }
  .admin-page { width: min(1600px, 100%); }
</style>
