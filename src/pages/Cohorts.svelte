<h1 class="sr-only">Cohorts</h1>
<ul class="rows">
  <li class="row">
    <span class="name">build 001</span>
    <span class="fig">soon</span>
  </li>
</ul>

<style>
  .rows { list-style: none; margin: 0 -0.55rem; padding: 0; }
  .row {
    display: grid;
    grid-template-columns: minmax(0, max-content) minmax(1.5rem, 1fr) auto;
    align-items: center;
    gap: 1.5rem;
    padding: 0.5rem 0.55rem;
  }
  .row::after {
    content: "";
    grid-row: 1;
    grid-column: 2;
    height: 3px;
    background: var(--faint);
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='3'%3E%3Ccircle cx='4.5' cy='1.5' r='1.25'/%3E%3C/svg%3E") 0 0 / 9px 3px repeat-x;
    opacity: 0.35;
  }
  .fig { grid-column: 3; text-transform: uppercase; }
  .name { font-size: 25px; letter-spacing: -0.008em; }
  @media (max-width: 599px) {
    .name { font-size: 22px; }
  }
</style>
