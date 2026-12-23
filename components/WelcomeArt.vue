<template>
  <div class="welcome-art" aria-hidden="true">
    <svg class="welcome-art__svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" role="presentation">
      <defs>
        <linearGradient id="wa-ink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#67e8f9" />
          <stop offset="100%" stop-color="#a78bfa" />
        </linearGradient>
        <path id="wa-star" d="M0 -10 Q1.5 -1.5 10 0 Q1.5 1.5 0 10 Q-1.5 1.5 -10 0 Q-1.5 -1.5 0 -10Z" />
      </defs>

      <rect width="1280" height="720" fill="#050816" />

      <!-- quiet corner glyphs -->
      <g class="wa-glyph" text-anchor="middle" dominant-baseline="central">
        <text x="150" y="170" font-size="130" fill="#67e8f9" opacity="0.15">{</text>
        <text x="1130" y="520" font-size="130" fill="#a78bfa" opacity="0.15">}</text>
        <text x="185" y="520" font-size="105" fill="#a78bfa" opacity="0.11">&lt;</text>
        <text x="1130" y="170" font-size="105" fill="#67e8f9" opacity="0.11">&gt;</text>
      </g>

      <!-- one soft arc + point stars -->
      <circle cx="640" cy="320" r="238" fill="none" stroke="url(#wa-ink)" stroke-width="1.4" opacity="0.16" />
      <g fill="#67e8f9" opacity="0.55">
        <use href="#wa-star" class="wa-twinkle" transform="translate(345 165) scale(0.8)" />
        <use href="#wa-star" class="wa-twinkle" transform="translate(955 465) scale(0.65)" fill="#a78bfa" style="animation-delay:1.6s" />
      </g>
      <g fill="#a78bfa" opacity="0.45">
        <circle cx="985" cy="165" r="3" />
        <circle cx="300" cy="470" r="2.5" fill="#67e8f9" />
      </g>

      <!-- central accent -->
      <text class="wa-core" x="640" y="320" text-anchor="middle" dominant-baseline="central" fill="url(#wa-ink)">&lt;/&gt;</text>
    </svg>

    <div class="welcome-art__caption">Добро пожаловать</div>
  </div>
</template>

<style scoped>
.welcome-art { position: absolute; inset: 0; overflow: hidden; pointer-events: none; background: #050816; }
.welcome-art__svg { display: block; width: 100%; height: 100%; }
.wa-glyph { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 700; }
.wa-core {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 700;
  font-size: 168px; letter-spacing: -0.04em;
  transform-box: fill-box; transform-origin: center;
  animation: wa-breathe 4s ease-in-out infinite;
}
.wa-twinkle { transform-box: fill-box; transform-origin: center; animation: wa-twinkle 3.4s ease-in-out infinite; }
.welcome-art__caption {
  position: absolute; left: 50%; bottom: 7%; transform: translateX(-50%);
  padding: 10px 30px; border-radius: 999px;
  border: 1px solid rgba(103, 232, 249, 0.5);
  background: linear-gradient(90deg, rgba(14, 30, 62, 0.86), rgba(30, 20, 62, 0.86));
  color: #e0f2fe; font-size: 1.05rem; font-weight: 700; letter-spacing: 0.14em;
  text-transform: uppercase; white-space: nowrap;
}
@keyframes wa-breathe { 0%, 100% { opacity: 0.92; transform: scale(1); } 50% { opacity: 1; transform: scale(1.04); } }
@keyframes wa-twinkle { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.85; } }
@media (prefers-reduced-motion: reduce) {
  .wa-core, .wa-twinkle { animation: none; }
}
</style>
