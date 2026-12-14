<script setup lang="ts">
// Decorative hero illustration, animated with SMIL (see CLAUDE.md). Animations are paused for
// people who ask for reduced motion.
const svg = ref<SVGSVGElement | null>(null)
onMounted(() => {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) svg.value?.pauseAnimations()
})
</script>

<template>
          <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" ref="svg" class="mx-auto w-full max-w-[480px]" aria-hidden="true" focusable="false">

            <!-- Faint concentric rings -->
            <circle cx="250" cy="250" r="195" stroke="#00475e" stroke-width="1" stroke-opacity="0.07" fill="none"/>
            <circle cx="250" cy="250" r="155" stroke="#00475e" stroke-width="1" stroke-opacity="0.10" stroke-dasharray="5 9" fill="none"/>
            <circle cx="250" cy="250" r="112" stroke="#00475e" stroke-width="1.5" stroke-opacity="0.14" stroke-dasharray="3 6" fill="none"/>

            <!-- Center ambient glow -->
            <circle cx="250" cy="250" r="88" fill="#00475e" fill-opacity="0.05"/>
            <circle cx="250" cy="250" r="66" fill="#00475e" fill-opacity="0.09"/>

            <!-- Central hexagon -->
            <polygon points="250,186 304,218 304,282 250,314 196,282 196,218" fill="#00475e"/>
            <!-- Hex top-face highlight -->
            <polygon points="250,186 304,218 277,218 250,186" fill="white" fill-opacity="0.09"/>

            <!-- Code lines inside hex -->
            <rect x="219" y="228" width="44" height="5" rx="2.5" fill="#c0e8ff" opacity="0.95"/>
            <rect x="219" y="241" width="62" height="5" rx="2.5" fill="#92cfee" opacity="0.75"/>
            <rect x="219" y="254" width="36" height="5" rx="2.5" fill="#c0e8ff" opacity="0.90"/>
            <rect x="219" y="267" width="54" height="5" rx="2.5" fill="#92cfee" opacity="0.65"/>
            <rect x="219" y="280" width="28" height="5" rx="2.5" fill="#c0e8ff" opacity="0.55"/>

            <!-- Blinking cursor -->
            <rect x="223" y="296" width="3" height="15" rx="1.5" fill="#c0e8ff">
              <animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite"/>
            </rect>

            <!-- ── Inner orbit: HTML · CSS · JS (clockwise 12s) ── -->
            <g>
              <animateTransform attributeName="transform" type="rotate"
                from="0 250 250" to="360 250 250" dur="12s" repeatCount="indefinite"/>
              <!-- HTML node — orbit pos 0° → (362, 250) -->
              <g transform="translate(362,250)">
                <rect x="-30" y="-20" width="60" height="40" rx="12" fill="#ffdcc6"/>
                <text x="0" y="6" text-anchor="middle" font-family="'Manrope',sans-serif"
                  font-size="12" font-weight="800" fill="#693100">HTML</text>
              </g>
              <!-- CSS node — orbit pos 120° → (194, 345) -->
              <g transform="translate(194,345)">
                <rect x="-28" y="-20" width="56" height="40" rx="12" fill="#c0e8ff"/>
                <text x="0" y="6" text-anchor="middle" font-family="'Manrope',sans-serif"
                  font-size="12" font-weight="800" fill="#00475e">CSS</text>
              </g>
              <!-- JS node — orbit pos 240° → (194, 155) -->
              <g transform="translate(194,155)">
                <rect x="-22" y="-20" width="44" height="40" rx="12" fill="#cfe6f2"/>
                <text x="0" y="6" text-anchor="middle" font-family="'Manrope',sans-serif"
                  font-size="12" font-weight="800" fill="#4c616c">JS</text>
              </g>
            </g>

            <!-- ── Outer orbit: symbols (counter-clockwise 20s) ── -->
            <g>
              <animateTransform attributeName="transform" type="rotate"
                from="360 250 250" to="0 250 250" dur="20s" repeatCount="indefinite"/>
              <!-- </> — orbit pos 0° → (415, 250) -->
              <g transform="translate(415,250)">
                <rect x="-30" y="-20" width="60" height="40" rx="11" fill="#00475e"/>
                <text x="0" y="6" text-anchor="middle" font-family="monospace"
                  font-size="13" font-weight="700" fill="#c0e8ff">&lt;/&gt;</text>
              </g>
              <!-- { } — orbit pos 120° → (168, 403) -->
              <g transform="translate(168,403)">
                <rect x="-28" y="-20" width="56" height="40" rx="11" fill="#1a5f7a"/>
                <text x="0" y="6" text-anchor="middle" font-family="monospace"
                  font-size="14" font-weight="700" fill="#c0e8ff">{ }</text>
              </g>
              <!-- () — orbit pos 240° → (168, 97) -->
              <g transform="translate(168,97)">
                <rect x="-26" y="-20" width="52" height="40" rx="11" fill="#92cfee"/>
                <text x="0" y="6" text-anchor="middle" font-family="monospace"
                  font-size="14" font-weight="700" fill="#00475e">( )</text>
              </g>
            </g>

            <!-- ── Floating independent decorations ── -->

            <!-- Star / sparkle — top right -->
            <g>
              <animateTransform attributeName="transform" type="translate"
                values="0,0; 0,-11; 0,0" dur="3s" repeatCount="indefinite"/>
              <polygon points="430,88 434,100 447,100 437,108 441,121 430,113 419,121 423,108 413,100 426,100"
                fill="#00475e" opacity="0.55"/>
            </g>

            <!-- Diamond — bottom left -->
            <g>
              <animateTransform attributeName="transform" type="translate"
                values="0,0; 0,-9; 0,0" dur="4.2s" begin="1s" repeatCount="indefinite"/>
              <rect x="44" y="356" width="22" height="22" rx="4"
                fill="#92cfee" transform="rotate(45 55 367)"/>
            </g>

            <!-- Circle cluster — top left -->
            <g>
              <animateTransform attributeName="transform" type="translate"
                values="0,0; 0,-10; 0,0" dur="3.6s" begin="0.5s" repeatCount="indefinite"/>
              <circle cx="72" cy="148" r="15" fill="#cfe6f2"/>
              <circle cx="93" cy="135" r="9" fill="#00475e" opacity="0.28"/>
              <circle cx="59" cy="134" r="6" fill="#92cfee"/>
            </g>

            <!-- `npm run` pill — bottom left -->
            <g>
              <animateTransform attributeName="transform" type="translate"
                values="0,0; 0,-7; 0,0" dur="5.1s" begin="2s" repeatCount="indefinite"/>
              <rect x="34" y="364" width="78" height="30" rx="10" fill="#00475e" fill-opacity="0.09"/>
              <text x="73" y="383" text-anchor="middle" font-family="monospace"
                font-size="11" fill="#00475e" font-weight="600" opacity="0.75">npm run dev</text>
            </g>

            <!-- Floating dot particles -->
            <circle cx="388" cy="128" r="5" fill="#92cfee" opacity="0.7">
              <animate attributeName="cy" values="128;116;128" dur="2.8s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.7;1;0.7" dur="2.8s" repeatCount="indefinite"/>
            </circle>
            <circle cx="148" cy="386" r="4" fill="#00475e" opacity="0.35">
              <animate attributeName="cy" values="386;376;386" dur="3.5s" repeatCount="indefinite"/>
            </circle>
            <circle cx="458" cy="324" r="6" fill="#cfe6f2">
              <animate attributeName="cy" values="324;312;324" dur="4.3s" repeatCount="indefinite"/>
            </circle>
            <circle cx="52" cy="244" r="4" fill="#92cfee" opacity="0.5">
              <animate attributeName="cy" values="244;234;244" dur="3.1s" repeatCount="indefinite"/>
            </circle>
            <circle cx="420" cy="188" r="3.5" fill="#ffdcc6" opacity="0.8">
              <animate attributeName="cy" values="188;178;188" dur="2.4s" begin="0.8s" repeatCount="indefinite"/>
            </circle>

          </svg>
</template>
