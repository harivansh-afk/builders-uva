<script>
  import { events, dayDate, registrationOpen } from '../lib/events.js'
  const today = new Date()
</script>

<h1 class="sr-only">Events</h1>
<ul class="rows">
  {#each events as e}
    <li class="row">
      <a class="name" href="/events/{e.slug}">{e.name}{#if e.tag}<span class="tag">, {e.tag}</span>{/if}</a>
      <span class="end">
        <time class="fig" datetime={e.date}>{dayDate(e.date)}</time>
        {#if registrationOpen(e, today)}<a class="ink" href="/events/{e.slug}/register" aria-label="Register for {e.name}">Register</a>{/if}
      </span>
    </li>
  {/each}
</ul>

<style>
  .rows {
    list-style: none;
    display: grid;
    gap: 0.15rem;
    margin: 0 -0.55rem;
    padding: 0;
  }
  .row {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, max-content) minmax(1.5rem, 1fr) auto;
    align-items: center;
    gap: 1.5rem;
    padding: 0.5rem 0.55rem;
    border-radius: 3px;
  }
  .row::after {
    content: "";
    grid-row: 1;
    grid-column: 2;
    height: 3px;
    background: var(--faint);
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='3'%3E%3Ccircle cx='4.5' cy='1.5' r='1.25'/%3E%3C/svg%3E") 0 0 / 9px 3px repeat-x;
    opacity: 0.35;
    pointer-events: none;
  }
  .end { grid-column: 3; display: flex; align-items: center; gap: 0.9rem; }
  .name { font-size: 25px; letter-spacing: -0.008em; }
  .name::after { content: ""; position: absolute; z-index: 1; inset: 0; border-radius: 3px; }
  .ink { position: relative; z-index: 2; font-size: 20px; }
  @media (hover: hover) {
    .row:hover { background: var(--fill); }
  }
  @media (max-width: 599px) {
    .name { font-size: 22px; }
    .row { grid-template-columns: minmax(0, 1fr) auto; gap: 1rem; }
    .row::after { display: none; }
    .end { grid-column: 2; }
  }
</style>
