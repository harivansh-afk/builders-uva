<script>
  import Logos from './Logos.svelte'
  // the logo strip shows on home only
  let { logos = false } = $props()
  const year = new Date().getFullYear()
</script>

<footer class="foot">
  <!-- the logos run exactly as wide as the links row beneath them -->
  <div class="col">
    {#if logos}<Logos />{/if}
    <nav class="links" aria-label="Site">
      <a href="/events">Events</a>
      <a href="/apply">Apply</a>
      <span class="copy">© {year} Builders</span>
      <span class="social">
        <a href="https://www.linkedin.com/company/buildersatuva" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="3" />
            <path d="M8 10.5V17M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17" />
            <circle cx="8" cy="7.5" r="0.6" fill="currentColor" />
          </svg>
        </a>
        <a href="https://www.instagram.com/buildersatuva" aria-label="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
            <circle cx="12" cy="12" r="4.25" />
            <circle cx="17.25" cy="6.75" r="0.6" fill="currentColor" />
          </svg>
        </a>
      </span>
    </nav>
  </div>
</footer>

<style>
  .foot {
    position: relative; /* above the hands on home */
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: center;
    gap: 12px 24px;
    /* the same distance from the right edge as from the bottom */
    padding: 20px max(20px, env(safe-area-inset-right)) max(20px, env(safe-area-inset-bottom));
    font-size: 20px; /* the size of the site's other small text: meta, Register */
    line-height: 1;
    color: var(--muted);
  }
  .col { display: grid; gap: 14px; min-width: 0; }
  /* on a narrow screen the links wrap whole, right-aligned, never mid-link */
  /* the rule spans only the footer's own content, not the page, with the
     same room above the row as below it */
  .links {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 10px 20px;
    padding-top: 20px;
    border-top: 1px solid var(--hair);
  }
  .links > * { white-space: nowrap; }
  .social {
    display: flex;
    gap: 14px;
    padding-left: 20px;
    border-left: 1px solid var(--hair);
  }
  svg { display: block; width: 1em; height: 1em; }
  /* phones: one line only. Where the whole row doesn't fit, the copyright
     goes and the links and icons stay. */
  @media (max-width: 599px) {
    .foot { font-size: 17px; container-type: inline-size; }
    .links { gap: 10px 16px; }
  }
  @container (max-width: 339px) { .copy { display: none; } }
  a { transition: color 0.15s ease; }
  a:hover { color: var(--fg); }
</style>
