/* ============================================================
   icons.js — Modern Illustrated Athletic Avatars (v3.0)
   ------------------------------------------------------------
   Flat-design athletic characters with clothing, sneakers,
   headbands, and exercise mats. Biomechanically coordinated
   for smooth frame-by-frame exercise loops in style.css.
   ============================================================ */

const EXERCISE_ICONS = {
  // 1. PUSH-UPS
  pushup: `
    <g class="avatar avatar-pushup">
      <!-- Ground Floor Mat -->
      <rect x="15" y="152" width="170" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />
      <ellipse cx="100" cy="154" rx="65" ry="4" fill="rgba(0,0,0,0.45)" class="anim-pushup-shadow" />

      <g class="pushup-body-rig">
        <!-- Back leg & sneaker -->
        <g class="pushup-leg-back">
          <line x1="125" y1="124" x2="160" y2="148" stroke="#121812" stroke-width="11" stroke-linecap="round" />
          <!-- Sneaker back -->
          <path d="M156,144 L168,149 L165,153 L152,151 Z" fill="#ffffff" />
          <path d="M157,144 L166,148 L163,149 L154,147 Z" fill="#202420" />
          <circle cx="166" cy="149" r="2" fill="#cdfb46" />
        </g>

        <!-- Torso & Athletic Tank Top -->
        <g class="pushup-torso">
          <line x1="62" y1="110" x2="128" y2="126" stroke="#1b2419" stroke-width="20" stroke-linecap="round" />
          <!-- Neon Tank Stripe -->
          <line x1="72" y1="108" x2="118" y2="122" stroke="#cdfb46" stroke-width="2.5" stroke-linecap="round" />
        </g>

        <!-- Front leg & sneaker -->
        <g class="pushup-leg-front">
          <line x1="122" y1="126" x2="155" y2="150" stroke="#182218" stroke-width="12" stroke-linecap="round" />
          <!-- Athletic Shorts -->
          <line x1="120" y1="125" x2="135" y2="134" stroke="#0e140d" stroke-width="15" stroke-linecap="round" />
          <!-- Sneaker front -->
          <path d="M151,146 L164,151 L161,155 L147,153 Z" fill="#ffffff" />
          <path d="M152,146 L162,150 L159,151 L149,149 Z" fill="#202420" />
          <circle cx="162" cy="151" r="2.2" fill="#cdfb46" />
        </g>

        <!-- Head, Hair & Headband -->
        <g class="pushup-head">
          <circle cx="48" cy="98" r="14" fill="#ffcfab" />
          <!-- Stylish Hair -->
          <path d="M38,98 Q42,84 56,86 Q62,88 62,98 Q54,92 44,95 Z" fill="#232b21" />
          <!-- Neon Headband -->
          <path d="M40,94 Q50,91 58,95 L59,99 Q49,95 40,98 Z" fill="#cdfb46" />
        </g>

        <!-- Arms (Hands planted on mat) -->
        <g class="pushup-arms">
          <!-- Back Arm -->
          <polyline points="65,114 62,134 60,152" fill="none" stroke="#e0ac82" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" class="pushup-arm-back" />
          <!-- Front Arm (Bending) -->
          <polyline points="72,112 70,135 68,152" fill="none" stroke="#ffcfab" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round" class="pushup-arm-front" />
          <!-- Wristband -->
          <circle cx="68.5" cy="148" r="4.5" fill="#cdfb46" />
        </g>
      </g>
    </g>
  `,

  // 2. AIR SQUATS
  squat: `
    <g class="avatar avatar-squat">
      <!-- Ground Shadow -->
      <ellipse cx="100" cy="172" rx="46" ry="6" fill="rgba(0,0,0,0.4)" class="anim-squat-shadow" />

      <!-- Head & Hair -->
      <g class="squat-head">
        <circle cx="100" cy="50" r="15" fill="#ffcfab" />
        <path d="M88,48 Q94,32 110,34 Q116,36 116,48 Q106,42 94,45 Z" fill="#232b21" />
        <path d="M89,45 Q100,42 111,46 L111,50 Q100,46 89,49 Z" fill="#cdfb46" />
      </g>

      <!-- Torso in Athletic Compression Shirt -->
      <g class="squat-torso">
        <path d="M84,66 L116,66 L110,110 L90,110 Z" fill="#1b2419" rx="4" />
        <line x1="100" y1="68" x2="100" y2="108" stroke="#cdfb46" stroke-width="2.5" />
      </g>

      <!-- Counterbalance Arms (Extending forward) -->
      <g class="squat-arms">
        <polyline points="87,74 72,92 60,94" fill="none" stroke="#ffcfab" stroke-width="8" stroke-linecap="round" class="squat-arm-l" />
        <polyline points="113,74 128,92 140,94" fill="none" stroke="#ffcfab" stroke-width="8" stroke-linecap="round" class="squat-arm-r" />
        <circle cx="60" cy="94" r="5" fill="#ffcfab" />
        <circle cx="140" cy="94" r="5" fill="#ffcfab" />
        <rect x="66" y="90" width="4" height="6" rx="2" fill="#cdfb46" />
        <rect x="130" y="90" width="4" height="6" rx="2" fill="#cdfb46" />
      </g>

      <!-- Shorts & Pelvis -->
      <g class="squat-pelvis">
        <path d="M86,106 L114,106 L118,124 L82,124 Z" fill="#121812" />
        <line x1="83" y1="123" x2="117" y2="123" stroke="#cdfb46" stroke-width="2" />
      </g>

      <!-- Legs & Sneakers -->
      <g class="squat-legs">
        <!-- Left Leg -->
        <g class="squat-leg-l">
          <polyline points="88,120 80,144 80,166" fill="none" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" class="squat-knee-l" />
          <!-- Left Sneaker -->
          <path d="M68,166 L86,166 L85,172 L66,172 Z" fill="#ffffff" />
          <path d="M72,163 L84,163 L83,167 L69,167 Z" fill="#202420" />
          <circle cx="75" cy="165" r="2" fill="#cdfb46" />
        </g>

        <!-- Right Leg -->
        <g class="squat-leg-r">
          <polyline points="112,120 120,144 120,166" fill="none" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" class="squat-knee-r" />
          <!-- Right Sneaker -->
          <path d="M114,166 L132,166 L134,172 L115,172 Z" fill="#ffffff" />
          <path d="M116,163 L128,163 L131,167 L117,167 Z" fill="#202420" />
          <circle cx="125" cy="165" r="2" fill="#cdfb46" />
        </g>
      </g>
    </g>
  `,

  // 3. ALTERNATING LUNGES
  lunge: `
    <g class="avatar avatar-lunge">
      <!-- Ground Shadow -->
      <ellipse cx="100" cy="172" rx="60" ry="5" fill="rgba(0,0,0,0.4)" class="anim-lunge-shadow" />

      <g class="lunge-rig">
        <!-- Back Leg (Dropping knee) -->
        <g class="lunge-back-leg">
          <polyline points="94,115 62,142 58,165" fill="none" stroke="#e0ac82" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" class="lunge-back-knee" />
          <!-- Back Sneaker on ball of foot -->
          <path d="M52,164 L64,166 L62,172 L50,170 Z" fill="#ffffff" />
          <path d="M54,163 L62,165 L60,167 L53,166 Z" fill="#202420" />
          <circle cx="61" cy="166" r="2" fill="#cdfb46" />
        </g>

        <!-- Torso & Athletic Top -->
        <g class="lunge-torso">
          <rect x="88" y="66" width="26" height="46" rx="6" fill="#1b2419" />
          <line x1="101" y1="68" x2="101" y2="110" stroke="#cdfb46" stroke-width="2.5" />
          <!-- Head -->
          <circle cx="101" cy="46" r="14" fill="#ffcfab" />
          <path d="M91,44 Q97,30 111,32 Q117,34 117,46 Q107,40 96,43 Z" fill="#232b21" />
          <path d="M92,42 Q102,39 112,43 L112,47 Q102,43 92,46 Z" fill="#cdfb46" />
        </g>

        <!-- Athletic Shorts -->
        <path d="M86,108 L116,108 L114,124 L86,124 Z" fill="#121812" />

        <!-- Front Leg (Bending to 90°) -->
        <g class="lunge-front-leg">
          <polyline points="106,116 138,136 138,166" fill="none" stroke="#ffcfab" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" class="lunge-front-knee" />
          <!-- Front Sneaker flat on floor -->
          <path d="M126,166 L148,166 L146,172 L124,172 Z" fill="#ffffff" />
          <path d="M130,163 L144,163 L143,167 L127,167 Z" fill="#202420" />
          <circle cx="141" cy="165" r="2" fill="#cdfb46" />
        </g>

        <!-- Arms in runner's sprint posture -->
        <g class="lunge-arms">
          <polyline points="92,76 76,96 82,110" fill="none" stroke="#e0ac82" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" class="lunge-arm-l" />
          <polyline points="110,76 128,88 122,104" fill="none" stroke="#ffcfab" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" class="lunge-arm-r" />
          <circle cx="82" cy="110" r="4.5" fill="#e0ac82" />
          <circle cx="122" cy="104" r="5" fill="#ffcfab" />
        </g>
      </g>
    </g>
  `,

  // 4. PLANK HOLD
  plank: `
    <g class="avatar avatar-plank">
      <!-- Ground Mat & Glow -->
      <rect x="18" y="152" width="164" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />
      <ellipse cx="100" cy="154" rx="66" ry="4.5" fill="rgba(0,0,0,0.5)" />

      <!-- Isometric Core Aura -->
      <ellipse cx="96" cy="118" rx="28" ry="12" fill="rgba(205,251,70,0.15)" class="anim-plank-core-glow" />

      <g class="plank-body-rig">
        <!-- Back leg & Sneaker -->
        <line x1="124" y1="120" x2="162" y2="148" stroke="#121812" stroke-width="11" stroke-linecap="round" />
        <path d="M158,145 L170,149 L167,153 L154,151 Z" fill="#ffffff" />
        <circle cx="168" cy="149" r="2" fill="#cdfb46" />

        <!-- Torso & Athletic Wear -->
        <line x1="58" y1="114" x2="128" y2="120" stroke="#1b2419" stroke-width="21" stroke-linecap="round" />
        <line x1="68" y1="112" x2="120" y2="117" stroke="#cdfb46" stroke-width="2.5" />

        <!-- Front Leg & Sneaker -->
        <line x1="122" y1="122" x2="158" y2="150" stroke="#182218" stroke-width="12" stroke-linecap="round" />
        <!-- Shorts -->
        <line x1="120" y1="121" x2="134" y2="127" stroke="#0e140d" stroke-width="15" stroke-linecap="round" />
        <path d="M154,147 L166,151 L163,155 L150,153 Z" fill="#ffffff" />
        <circle cx="164" cy="151" r="2.2" fill="#cdfb46" />

        <!-- Head & Headband -->
        <circle cx="44" cy="106" r="14" fill="#ffcfab" />
        <path d="M34,106 Q38,92 52,94 Q58,96 58,106 Q50,100 40,103 Z" fill="#232b21" />
        <path d="M36,102 Q46,99 54,103 L55,107 Q45,103 36,106 Z" fill="#cdfb46" />

        <!-- Forearms flat on mat -->
        <polyline points="60,118 60,150 42,150" fill="none" stroke="#ffcfab" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="60" cy="142" r="4.5" fill="#cdfb46" />
      </g>
    </g>
  `,

  // 5. JUMPING JACKS
  jack: `
    <g class="avatar avatar-jack">
      <!-- Ground Shadow that expands/contracts -->
      <ellipse cx="100" cy="172" rx="42" ry="6" fill="rgba(0,0,0,0.4)" class="anim-jack-shadow" />

      <g class="jack-char-rig">
        <!-- Head, Hair, Headband -->
        <g class="jack-head">
          <circle cx="100" cy="46" r="14" fill="#ffcfab" />
          <path d="M89,44 Q95,30 110,32 Q116,34 116,46 Q106,40 95,43 Z" fill="#232b21" />
          <path d="M90,42 Q101,39 111,43 L111,47 Q101,43 90,46 Z" fill="#cdfb46" />
        </g>

        <!-- Torso in Athletic Compression Top -->
        <g class="jack-torso">
          <rect x="88" y="62" width="24" height="42" rx="5" fill="#1b2419" />
          <line x1="100" y1="64" x2="100" y2="102" stroke="#cdfb46" stroke-width="2.5" />
        </g>

        <!-- Athletic Shorts -->
        <path d="M86,102 L114,102 L116,118 L84,118 Z" fill="#121812" />

        <!-- Arms (Swinging from sides to overhead V) -->
        <g class="jack-arms">
          <line x1="88" y1="70" x2="68" y2="98" stroke="#ffcfab" stroke-width="8" stroke-linecap="round" class="jack-arm-l" />
          <line x1="112" y1="70" x2="132" y2="98" stroke="#ffcfab" stroke-width="8" stroke-linecap="round" class="jack-arm-r" />
          <circle cx="68" cy="98" r="4.5" fill="#cdfb46" class="jack-wrist-l" />
          <circle cx="132" cy="98" r="4.5" fill="#cdfb46" class="jack-wrist-r" />
        </g>

        <!-- Legs (Jumping together and apart) -->
        <g class="jack-legs">
          <!-- Left Leg -->
          <g class="jack-leg-l">
            <line x1="90" y1="116" x2="80" y2="164" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" />
            <path d="M68,164 L86,164 L84,170 L66,170 Z" fill="#ffffff" />
            <circle cx="75" cy="165" r="2" fill="#cdfb46" />
          </g>

          <!-- Right Leg -->
          <g class="jack-leg-r">
            <line x1="110" y1="116" x2="120" y2="164" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" />
            <path d="M114,164 L132,164 L134,170 L116,170 Z" fill="#ffffff" />
            <circle cx="125" cy="165" r="2" fill="#cdfb46" />
          </g>
        </g>
      </g>
    </g>
  `,

  // 6. BICYCLE CRUNCHES
  crunch: `
    <g class="avatar avatar-crunch">
      <!-- Ground Mat -->
      <rect x="20" y="152" width="160" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />

      <g class="crunch-rig">
        <!-- Torso on mat with shoulders raised -->
        <g class="crunch-torso-group">
          <line x1="60" y1="134" x2="114" y2="138" stroke="#1b2419" stroke-width="20" stroke-linecap="round" />
          <line x1="68" y1="130" x2="108" y2="133" stroke="#cdfb46" stroke-width="2.5" />
          <!-- Head elevated -->
          <circle cx="48" cy="120" r="13" fill="#ffcfab" />
          <path d="M38,120 Q42,108 54,110 Q60,112 60,120 Q52,115 42,117 Z" fill="#232b21" />
          <!-- Hands behind head -->
          <polyline points="66,132 50,116 46,122" fill="none" stroke="#ffcfab" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" class="crunch-elbow-l" />
        </g>

        <!-- Shorts / Pelvis -->
        <circle cx="114" cy="138" r="11" fill="#121812" />

        <!-- Cycling Legs (Pedaling in air) -->
        <g class="crunch-legs">
          <!-- Left Leg (Crunching in towards elbow) -->
          <g class="crunch-leg-left">
            <polyline points="114,136 94,112 120,96" fill="none" stroke="#ffcfab" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
            <!-- Sneaker -->
            <path d="M116,92 L128,98 L125,103 L113,97 Z" fill="#ffffff" />
            <circle cx="127" cy="98" r="2" fill="#cdfb46" />
          </g>

          <!-- Right Leg (Extending out straight) -->
          <g class="crunch-leg-right">
            <polyline points="114,138 142,128 170,122" fill="none" stroke="#e0ac82" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round" />
            <!-- Sneaker -->
            <path d="M166,118 L178,122 L176,127 L164,123 Z" fill="#ffffff" />
            <circle cx="177" cy="122" r="2" fill="#cdfb46" />
          </g>
        </g>
      </g>
    </g>
  `,

  // 7. MOUNTAIN CLIMBERS
  climber: `
    <g class="avatar avatar-climber">
      <!-- Ground Mat & Shadow -->
      <rect x="15" y="152" width="170" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />
      <ellipse cx="100" cy="154" rx="65" ry="4.5" fill="rgba(0,0,0,0.5)" />

      <g class="climber-body-rig">
        <!-- Planted Arms -->
        <g class="climber-arms">
          <polyline points="58,110 54,152" stroke="#ffcfab" stroke-width="10" stroke-linecap="round" />
          <circle cx="54" cy="146" r="4.5" fill="#cdfb46" />
        </g>

        <!-- Torso & Athletic Top -->
        <line x1="56" y1="110" x2="120" y2="114" stroke="#1b2419" stroke-width="21" stroke-linecap="round" />
        <line x1="66" y1="108" x2="114" y2="112" stroke="#cdfb46" stroke-width="2.5" />

        <!-- Head -->
        <circle cx="44" cy="100" r="14" fill="#ffcfab" />
        <path d="M34,100 Q38,86 52,88 Q58,90 58,100 Q50,94 40,97 Z" fill="#232b21" />
        <path d="M35,96 Q45,93 53,97 L54,101 Q44,97 35,100 Z" fill="#cdfb46" />

        <!-- Shorts -->
        <circle cx="120" cy="114" r="11" fill="#121812" />

        <!-- Sprinting Legs -->
        <g class="climber-legs">
          <!-- Front Driving Knee (Rapid sprint forward) -->
          <g class="climber-sprint-knee">
            <polyline points="120,114 84,126 94,146" fill="none" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M90,144 L102,148 L99,153 L87,149 Z" fill="#ffffff" />
            <circle cx="101" cy="148" r="2" fill="#cdfb46" />
          </g>

          <!-- Back Extended Leg -->
          <g class="climber-back-leg">
            <polyline points="120,114 144,132 166,148" fill="none" stroke="#e0ac82" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M162,145 L174,149 L171,154 L159,150 Z" fill="#ffffff" />
            <circle cx="173" cy="149" r="2" fill="#cdfb46" />
          </g>
        </g>
      </g>
    </g>
  `,

  // 8. WALL SIT
  wallsit: `
    <g class="avatar avatar-wallsit">
      <!-- Brick Textured Wall on Left -->
      <line x1="38" y1="20" x2="38" y2="175" stroke="#2a3528" stroke-width="8" stroke-linecap="round" />
      <line x1="34" y1="20" x2="34" y2="175" stroke="#cdfb46" stroke-width="1.5" stroke-dasharray="6,4" />

      <!-- Floor Shadow -->
      <ellipse cx="88" cy="172" rx="44" ry="5" fill="rgba(0,0,0,0.4)" />

      <!-- Isometric Quad Burning Aura -->
      <ellipse cx="84" cy="116" rx="22" ry="10" fill="rgba(205,251,70,0.2)" class="anim-wallsit-quad-glow" />

      <g class="wallsit-body">
        <!-- Back and Shoulders pressed flat to wall -->
        <rect x="42" y="66" width="22" height="50" rx="4" fill="#1b2419" />
        <line x1="53" y1="68" x2="53" y2="114" stroke="#cdfb46" stroke-width="2.5" />

        <!-- Head leaning back against wall -->
        <circle cx="53" cy="48" r="14" fill="#ffcfab" />
        <path d="M43,46 Q49,32 63,34 Q69,36 69,48 Q59,42 48,45 Z" fill="#232b21" />
        <path d="M44,44 Q54,41 64,45 L65,49 Q55,45 44,48 Z" fill="#cdfb46" />

        <!-- Arms calmly crossed over chest -->
        <polyline points="46,76 68,88 56,96" fill="none" stroke="#ffcfab" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="56" cy="96" r="4" fill="#cdfb46" />

        <!-- Shorts & Thighs (Perfect 90° Horizontal Chair Pose) -->
        <path d="M42,112 L64,112 L96,112 L96,126 L42,126 Z" fill="#121812" />
        <line x1="64" y1="116" x2="98" y2="116" stroke="#ffcfab" stroke-width="12" stroke-linecap="round" />

        <!-- Calves (Vertical down from knees to sneakers) -->
        <line x1="98" y1="120" x2="98" y2="166" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" />

        <!-- Sneakers flat on floor -->
        <path d="M88,166 L112,166 L110,172 L86,172 Z" fill="#ffffff" />
        <path d="M92,163 L108,163 L107,167 L89,167 Z" fill="#202420" />
        <circle cx="106" cy="165" r="2.2" fill="#cdfb46" />
      </g>
    </g>
  `,

  // 9. HIGH KNEES
  highknees: `
    <g class="avatar avatar-highknees">
      <!-- Ground Shadow that bobs with sprint -->
      <ellipse cx="100" cy="172" rx="42" ry="5" fill="rgba(0,0,0,0.4)" class="anim-highknees-shadow" />

      <g class="highknees-rig">
        <!-- Head -->
        <circle cx="100" cy="44" r="14" fill="#ffcfab" />
        <path d="M89,42 Q95,28 110,30 Q116,32 116,44 Q106,38 95,41 Z" fill="#232b21" />
        <path d="M90,40 Q101,37 111,41 L111,45 Q101,41 90,44 Z" fill="#cdfb46" />

        <!-- Torso in Athletic Compression Top -->
        <rect x="88" y="60" width="24" height="44" rx="5" fill="#1b2419" />
        <line x1="100" y1="62" x2="100" y2="102" stroke="#cdfb46" stroke-width="2.5" />

        <!-- Shorts -->
        <path d="M86,102 L114,102 L116,118 L84,118 Z" fill="#121812" />

        <!-- Running Arms Pumping -->
        <g class="highknees-arms">
          <polyline points="88,68 70,86 78,102" fill="none" stroke="#e0ac82" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" class="highknees-arm-l" />
          <polyline points="112,68 128,82 122,98" fill="none" stroke="#ffcfab" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" class="highknees-arm-r" />
          <circle cx="78" cy="102" r="4.5" fill="#cdfb46" />
          <circle cx="122" cy="98" r="4.5" fill="#cdfb46" />
        </g>

        <!-- High Knee Running Legs -->
        <g class="highknees-legs">
          <!-- Raised Knee (Driven to 90° waist height) -->
          <g class="highknee-up">
            <polyline points="92,116 72,112 72,142" fill="none" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M62,142 L78,142 L76,148 L60,148 Z" fill="#ffffff" />
            <circle cx="74" cy="144" r="2" fill="#cdfb46" />
          </g>

          <!-- Standing Ground Leg (Springing on ball of foot) -->
          <g class="highknee-down">
            <polyline points="108,116 112,142 112,166" fill="none" stroke="#e0ac82" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M104,166 L122,166 L120,172 L102,172 Z" fill="#ffffff" />
            <circle cx="118" cy="168" r="2" fill="#cdfb46" />
          </g>
        </g>
      </g>
    </g>
  `,

  // 10. PLANK SHOULDER TAPS
  shouldertap: `
    <g class="avatar avatar-shouldertap">
      <!-- Ground Mat & Shadow -->
      <rect x="15" y="152" width="170" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />
      <ellipse cx="100" cy="154" rx="66" ry="4.5" fill="rgba(0,0,0,0.5)" />

      <g class="tap-body-rig">
        <!-- Back leg & Sneaker -->
        <line x1="122" y1="116" x2="160" y2="148" stroke="#121812" stroke-width="11" stroke-linecap="round" />
        <path d="M156,145 L168,149 L165,153 L152,151 Z" fill="#ffffff" />
        <circle cx="166" cy="149" r="2" fill="#cdfb46" />

        <!-- Torso & Athletic Top -->
        <line x1="58" y1="110" x2="124" y2="118" stroke="#1b2419" stroke-width="21" stroke-linecap="round" />
        <line x1="68" y1="108" x2="116" y2="115" stroke="#cdfb46" stroke-width="2.5" />

        <!-- Front leg & Sneaker -->
        <line x1="120" y1="118" x2="156" y2="150" stroke="#182218" stroke-width="12" stroke-linecap="round" />
        <path d="M152,147 L164,151 L161,155 L148,153 Z" fill="#ffffff" />
        <circle cx="162" cy="151" r="2.2" fill="#cdfb46" />

        <!-- Head -->
        <circle cx="44" cy="98" r="14" fill="#ffcfab" />
        <path d="M34,98 Q38,84 52,86 Q58,88 58,98 Q50,92 40,95 Z" fill="#232b21" />
        <path d="M35,94 Q45,91 53,95 L54,99 Q44,95 35,98 Z" fill="#cdfb46" />

        <!-- Left Arm planted on mat -->
        <polyline points="62,114 62,152" stroke="#ffcfab" stroke-width="9.5" stroke-linecap="round" />
        <circle cx="62" cy="146" r="4.5" fill="#cdfb46" />

        <!-- Right Arm (Lifting to tap opposite shoulder) -->
        <polyline points="72,112 56,122 66,112" fill="none" stroke="#ffcfab" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" class="tap-hand-motion" />
        <circle cx="66" cy="112" r="4" fill="#cdfb46" />
      </g>
    </g>
  `,

  // 11. LYING LEG RAISES
  legraise: `
    <g class="avatar avatar-legraise">
      <!-- Ground Mat -->
      <rect x="15" y="152" width="170" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />

      <!-- Isometric Lower Abs Glow -->
      <ellipse cx="106" cy="138" rx="18" ry="10" fill="rgba(205,251,70,0.2)" class="anim-legraise-abs-glow" />

      <g class="legraise-body">
        <!-- Head flat on mat -->
        <circle cx="44" cy="142" r="13" fill="#ffcfab" />
        <path d="M34,142 Q38,130 50,132 Q56,134 56,142 Q48,137 38,139 Z" fill="#232b21" />
        <circle cx="44" cy="136" r="3" fill="#cdfb46" />

        <!-- Torso flat on mat -->
        <line x1="56" y1="144" x2="114" y2="144" stroke="#1b2419" stroke-width="18" stroke-linecap="round" />
        <line x1="64" y1="140" x2="108" y2="140" stroke="#cdfb46" stroke-width="2.5" />

        <!-- Arms by sides for support -->
        <line x1="68" y1="146" x2="108" y2="148" stroke="#ffcfab" stroke-width="7" stroke-linecap="round" />

        <!-- Shorts / Pelvis -->
        <circle cx="114" cy="144" r="10" fill="#121812" />

        <!-- Legs lifting from horizontal to 90° vertical -->
        <g class="legraise-legs-rig">
          <line x1="114" y1="144" x2="114" y2="76" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" />
          <!-- Sneakers pointing up -->
          <path d="M106,76 L122,76 L120,68 L104,68 Z" fill="#ffffff" />
          <path d="M108,74 L120,74 L119,70 L107,70 Z" fill="#202420" />
          <circle cx="114" cy="72" r="2.2" fill="#cdfb46" />
        </g>
      </g>
    </g>
  `,

  // 12. DELTOID ARM CIRCLES
  armcircles: `
    <g class="avatar avatar-armcircles">
      <!-- Ground Shadow -->
      <ellipse cx="100" cy="172" rx="44" ry="5.5" fill="rgba(0,0,0,0.4)" />

      <!-- Orbital Particle Trail Rings around hands -->
      <circle cx="34" cy="72" r="16" fill="none" stroke="rgba(205,251,70,0.4)" stroke-width="1.5" stroke-dasharray="4,4" class="anim-arm-ring-l" />
      <circle cx="166" cy="72" r="16" fill="none" stroke="rgba(205,251,70,0.4)" stroke-width="1.5" stroke-dasharray="4,4" class="anim-arm-ring-r" />

      <!-- Head, Hair, Headband -->
      <circle cx="100" cy="46" r="14" fill="#ffcfab" />
      <path d="M89,44 Q95,30 110,32 Q116,34 116,46 Q106,40 95,43 Z" fill="#232b21" />
      <path d="M90,42 Q101,39 111,43 L111,47 Q101,43 90,46 Z" fill="#cdfb46" />

      <!-- Torso in Athletic Compression Top -->
      <rect x="88" y="62" width="24" height="44" rx="5" fill="#1b2419" />
      <line x1="100" y1="64" x2="100" y2="104" stroke="#cdfb46" stroke-width="2.5" />

      <!-- Athletic Shorts -->
      <path d="M86,104 L114,104 L116,120 L84,120 Z" fill="#121812" />

      <!-- Standing Legs & Sneakers -->
      <line x1="92" y1="118" x2="88" y2="166" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" />
      <line x1="108" y1="118" x2="112" y2="166" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" />
      <path d="M78,166 L98,166 L96,172 L76,172 Z" fill="#ffffff" />
      <path d="M102,166 L122,166 L124,172 L104,172 Z" fill="#ffffff" />
      <circle cx="88" cy="167" r="2" fill="#cdfb46" />
      <circle cx="112" cy="167" r="2" fill="#cdfb46" />

      <!-- Arms extended in horizontal T-Pose (Rotating in tight circles) -->
      <g class="armcircles-rig">
        <!-- Left Arm -->
        <g class="armcircle-arm-l">
          <line x1="88" y1="72" x2="36" y2="72" stroke="#ffcfab" stroke-width="8.5" stroke-linecap="round" />
          <circle cx="36" cy="72" r="5" fill="#ffcfab" />
          <rect x="44" y="69" width="4" height="6" rx="2" fill="#cdfb46" />
        </g>

        <!-- Right Arm -->
        <g class="armcircle-arm-r">
          <line x1="112" y1="72" x2="164" y2="72" stroke="#ffcfab" stroke-width="8.5" stroke-linecap="round" />
          <circle cx="164" cy="72" r="5" fill="#ffcfab" />
          <rect x="152" y="69" width="4" height="6" rx="2" fill="#cdfb46" />
        </g>
      </g>
    </g>
  `
,

  // 13. GLUTE BRIDGES
  glutebridge: `
    <g class="avatar avatar-glutebridge">
      <rect x="15" y="152" width="170" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />
      <ellipse cx="104" cy="134" rx="18" ry="10" fill="rgba(205,251,70,0.18)" class="anim-glute-glow" />
      <g class="glutebridge-body">
        <!-- Head & shoulders planted -->
        <circle cx="44" cy="140" r="13" fill="#ffcfab" />
        <path d="M34,140 Q38,128 50,130 Q56,132 56,140 Q48,135 38,137 Z" fill="#232b21" />
        <circle cx="44" cy="134" r="3" fill="#cdfb46" />
        <!-- Arms flat -->
        <line x1="60" y1="146" x2="102" y2="148" stroke="#e0ac82" stroke-width="7.5" stroke-linecap="round" />
        <!-- Torso + Hips hinging up -->
        <g class="glutebridge-hips">
          <line x1="58" y1="142" x2="112" y2="140" stroke="#1b2419" stroke-width="19" stroke-linecap="round" />
          <line x1="66" y1="138" x2="106" y2="136" stroke="#cdfb46" stroke-width="2.5" />
          <circle cx="114" cy="140" r="11" fill="#121812" />
          <!-- Thigh to Knee -->
          <line x1="114" y1="138" x2="138" y2="114" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" />
        </g>
        <!-- Shin & Sneaker planted -->
        <line x1="138" y1="114" x2="144" y2="148" stroke="#ffcfab" stroke-width="10.5" stroke-linecap="round" class="glutebridge-shin" />
        <path d="M136,148 L156,148 L154,154 L134,154 Z" fill="#ffffff" />
        <circle cx="148" cy="150" r="2.2" fill="#cdfb46" />
      </g>
    </g>
  `,

  // 14. SUPERMAN BACK EXTENSIONS
  superman: `
    <g class="avatar avatar-superman">
      <rect x="15" y="152" width="170" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />
      <ellipse cx="96" cy="134" rx="28" ry="10" fill="rgba(205,251,70,0.16)" class="anim-superman-glow" />
      <g class="superman-rig">
        <!-- Torso lying prone -->
        <line x1="72" y1="142" x2="124" y2="142" stroke="#1b2419" stroke-width="18" stroke-linecap="round" />
        <line x1="78" y1="138" x2="118" y2="138" stroke="#cdfb46" stroke-width="2.5" />
        <!-- Lifting Chest, Head & Extended Arms -->
        <g class="superman-front">
          <circle cx="60" cy="134" r="13" fill="#ffcfab" />
          <path d="M50,132 Q56,120 68,122 Q72,126 70,134 Q62,128 52,130 Z" fill="#232b21" />
          <line x1="68" y1="138" x2="32" y2="132" stroke="#ffcfab" stroke-width="8" stroke-linecap="round" />
          <circle cx="32" cy="132" r="4" fill="#cdfb46" />
        </g>
        <!-- Lifting Straight Legs -->
        <g class="superman-legs">
          <line x1="124" y1="142" x2="168" y2="138" stroke="#ffcfab" stroke-width="10.5" stroke-linecap="round" />
          <path d="M164,134 L176,138 L174,143 L162,139 Z" fill="#ffffff" />
          <circle cx="174" cy="138" r="2" fill="#cdfb46" />
        </g>
      </g>
    </g>
  `,

  // 15. FLOOR TRICEP DIPS
  tricepdip: `
    <g class="avatar avatar-tricepdip">
      <rect x="15" y="152" width="170" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />
      <g class="tricepdip-body">
        <!-- Planted Hands & Bending Arms -->
        <polyline points="72,120 62,136 68,150" fill="none" stroke="#ffcfab" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" class="tricepdip-arm" />
        <circle cx="68" cy="146" r="4" fill="#cdfb46" />
        <!-- Torso -->
        <g class="tricepdip-torso">
          <line x1="72" y1="102" x2="96" y2="130" stroke="#1b2419" stroke-width="20" stroke-linecap="round" />
          <line x1="76" y1="102" x2="94" y2="124" stroke="#cdfb46" stroke-width="2.5" />
          <circle cx="68" cy="84" r="13" fill="#ffcfab" />
          <path d="M58,82 Q64,70 76,72 Q82,76 80,84 Q72,78 62,80 Z" fill="#232b21" />
          <path d="M59,80 Q68,77 77,81 L78,84 Q68,81 59,83 Z" fill="#cdfb46" />
        </g>
        <!-- Pelvis & Legs -->
        <circle cx="98" cy="132" r="10" fill="#121812" />
        <polyline points="98,132 128,118 140,148" fill="none" stroke="#ffcfab" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round" class="tricepdip-legs" />
        <path d="M134,148 L152,148 L150,154 L132,154 Z" fill="#ffffff" />
        <circle cx="146" cy="150" r="2" fill="#cdfb46" />
      </g>
    </g>
  `,

  // 16. SUMO SQUATS
  sumosquat: `
    <g class="avatar avatar-sumosquat">
      <ellipse cx="100" cy="172" rx="56" ry="5.5" fill="rgba(0,0,0,0.4)" class="anim-sumo-shadow" />
      <g class="sumo-upper">
        <circle cx="100" cy="48" r="14" fill="#ffcfab" />
        <path d="M89,46 Q95,32 110,34 Q116,36 116,48 Q106,42 95,45 Z" fill="#232b21" />
        <path d="M90,44 Q101,41 111,45 L111,49 Q101,45 90,48 Z" fill="#cdfb46" />
        <path d="M84,64 L116,64 L110,108 L90,108 Z" fill="#1b2419" />
        <line x1="100" y1="66" x2="100" y2="106" stroke="#cdfb46" stroke-width="2.5" />
        <!-- Hands clasped center -->
        <polyline points="86,72 98,96 102,96 114,72" fill="none" stroke="#ffcfab" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="100" cy="96" r="5" fill="#cdfb46" />
        <path d="M86,106 L114,106 L118,122 L82,122 Z" fill="#121812" />
      </g>
      <!-- Wide Stance Sumo Legs -->
      <g class="sumo-leg-l">
        <polyline points="88,120 62,144 58,166" fill="none" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M46,166 L64,166 L62,172 L44,172 Z" fill="#ffffff" />
        <circle cx="55" cy="167" r="2" fill="#cdfb46" />
      </g>
      <g class="sumo-leg-r">
        <polyline points="112,120 138,144 142,166" fill="none" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M136,166 L154,166 L156,172 L138,172 Z" fill="#ffffff" />
        <circle cx="145" cy="167" r="2" fill="#cdfb46" />
      </g>
    </g>
  `,

  // 17. DONKEY KICKS
  donkeykick: `
    <g class="avatar avatar-donkeykick">
      <rect x="15" y="152" width="170" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />
      <ellipse cx="122" cy="108" rx="16" ry="10" fill="rgba(205,251,70,0.18)" class="anim-donkey-glow" />
      <g class="donkey-body">
        <!-- Head & Ponytail -->
        <circle cx="52" cy="96" r="13" fill="#ffcfab" />
        <path d="M42,96 Q46,82 58,84 Q64,86 64,96 Q56,90 46,93 Z" fill="#232b21" />
        <path d="M44,92 Q54,89 62,93 L63,97 Q53,93 44,96 Z" fill="#cdfb46" />
        <!-- Planted Arms -->
        <line x1="66" y1="108" x2="64" y2="150" stroke="#ffcfab" stroke-width="9" stroke-linecap="round" />
        <circle cx="64" cy="144" r="4" fill="#cdfb46" />
        <!-- Tabletop Torso -->
        <line x1="64" y1="108" x2="122" y2="108" stroke="#1b2419" stroke-width="19" stroke-linecap="round" />
        <line x1="72" y1="104" x2="114" y2="104" stroke="#cdfb46" stroke-width="2.5" />
        <!-- Supporting Kneeling Leg -->
        <polyline points="122,110 120,148 148,148" fill="none" stroke="#e0ac82" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Kicking Glute Leg -->
        <g class="donkey-kick-leg">
          <polyline points="122,108 148,118 148,88" fill="none" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M140,88 L156,88 L154,80 L138,80 Z" fill="#ffffff" />
          <circle cx="148" cy="84" r="2.2" fill="#cdfb46" />
        </g>
      </g>
    </g>
  `,

  // 18. KNEE PUSH-UPS
  kneepushup: `
    <g class="avatar avatar-kneepushup">
      <rect x="15" y="152" width="170" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />
      <g class="kneepushup-rig">
        <!-- Lower Shins resting on mat -->
        <polyline points="134,148 164,140" fill="none" stroke="#e0ac82" stroke-width="10" stroke-linecap="round" />
        <path d="M160,136 L172,140 L169,145 L157,141 Z" fill="#ffffff" />
        <!-- Thighs & Torso diagonal line from knees -->
        <line x1="134" y1="148" x2="62" y2="106" stroke="#1b2419" stroke-width="19" stroke-linecap="round" />
        <line x1="110" y1="134" x2="72" y2="112" stroke="#cdfb46" stroke-width="2.5" />
        <circle cx="48" cy="94" r="13" fill="#ffcfab" />
        <path d="M38,94 Q42,80 54,82 Q60,84 60,94 Q52,88 42,91 Z" fill="#232b21" />
        <path d="M40,90 Q50,87 58,91 L59,95 Q49,91 40,94 Z" fill="#cdfb46" />
        <!-- Bending Arms -->
        <polyline points="68,110 66,132 66,150" fill="none" stroke="#ffcfab" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" class="kneepushup-arm" />
        <circle cx="66" cy="146" r="4" fill="#cdfb46" />
      </g>
    </g>
  `,

  // 19. SIDE PLANK HIP DIPS
  sideplank: `
    <g class="avatar avatar-sideplank">
      <rect x="15" y="152" width="170" height="6" rx="3" fill="#141c14" stroke="#253523" stroke-width="1.5" />
      <ellipse cx="104" cy="134" rx="18" ry="10" fill="rgba(205,251,70,0.18)" class="anim-sideplank-glow" />
      <g class="sideplank-rig">
        <!-- Supporting Forearm -->
        <polyline points="62,118 58,150 40,150" fill="none" stroke="#ffcfab" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="58" cy="142" r="4" fill="#cdfb46" />
        <!-- Torso + Legs dipping -->
        <g class="sideplank-body">
          <line x1="60" y1="116" x2="116" y2="128" stroke="#1b2419" stroke-width="19" stroke-linecap="round" />
          <line x1="70" y1="114" x2="110" y2="124" stroke="#cdfb46" stroke-width="2.5" />
          <!-- Top Hand on Hip -->
          <polyline points="72,110 92,104 108,122" fill="none" stroke="#e0ac82" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Head -->
          <circle cx="48" cy="102" r="13" fill="#ffcfab" />
          <path d="M38,102 Q42,88 54,90 Q60,92 60,102 Q52,96 42,99 Z" fill="#232b21" />
          <path d="M40,98 Q50,95 58,99 L59,103 Q49,99 40,102 Z" fill="#cdfb46" />
          <!-- Extended Legs to mat -->
          <line x1="116" y1="128" x2="162" y2="148" stroke="#ffcfab" stroke-width="11" stroke-linecap="round" />
          <path d="M158,145 L170,149 L167,154 L154,151 Z" fill="#ffffff" />
          <circle cx="168" cy="149" r="2" fill="#cdfb46" />
        </g>
      </g>
    </g>
  `
};

/* ============================================================
   INTERACTIVE ANATOMY BODY MAPS (MuscleWiki-Style Front & Back)
   ============================================================ */
const ANATOMY_SVG_FRONT = `
  <svg viewBox="0 0 220 420" class="anatomy-svg" id="anatomy-svg-front" role="img" aria-label="Interactive Front Muscle Map">
    <defs>
      <radialGradient id="bodyGlowF" cx="50%" cy="35%" r="55%">
        <stop offset="0%" stop-color="rgba(205,251,70,0.08)" />
        <stop offset="100%" stop-color="rgba(0,0,0,0)" />
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="220" height="420" fill="url(#bodyGlowF)" />

    <!-- Athletic Base Silhouette -->
    <g class="body-silhouette">
      <circle cx="110" cy="36" r="19" />
      <path d="M100,54 L120,54 L124,68 L156,74 L172,102 L182,162 L176,204 L164,202 L156,154 L148,120 L146,174 L152,216 L146,282 L144,358 L150,396 L126,396 L120,296 L112,214 L108,214 L100,296 L94,396 L70,396 L76,358 L74,282 L68,216 L74,174 L72,120 L64,154 L56,202 L44,204 L38,162 L48,102 L64,74 L96,68 Z" />
    </g>

    <!-- SHOULDERS (Deltoids) -->
    <g class="muscle-region" data-muscle="shoulders">
      <title>Shoulders (Deltoids)</title>
      <path d="M64,75 Q48,84 48,104 Q60,108 72,94 Z" />
      <path d="M156,75 Q172,84 172,104 Q160,108 148,94 Z" />
    </g>

    <!-- CHEST (Pectorals) -->
    <g class="muscle-region" data-muscle="chest">
      <title>Chest (Pectorals)</title>
      <path d="M74,78 Q94,75 107,84 L107,108 Q86,113 73,98 Z" />
      <path d="M146,78 Q126,75 113,84 L113,108 Q134,113 147,98 Z" />
    </g>

    <!-- ARMS (Biceps & Forearms) -->
    <g class="muscle-region" data-muscle="arms">
      <title>Arms (Biceps & Triceps)</title>
      <path d="M48,106 L64,104 L62,146 L45,144 Z" />
      <path d="M172,106 L156,104 L158,146 L175,144 Z" />
      <path d="M44,149 L60,150 L54,194 L42,192 Z" />
      <path d="M176,149 L160,150 L166,194 L178,192 Z" />
    </g>

    <!-- CORE / ABS -->
    <g class="muscle-region" data-muscle="abs">
      <title>Core & Abs</title>
      <rect x="94" y="114" width="13" height="15" rx="3.5" />
      <rect x="113" y="114" width="13" height="15" rx="3.5" />
      <rect x="94" y="132" width="13" height="15" rx="3.5" />
      <rect x="113" y="132" width="13" height="15" rx="3.5" />
      <rect x="95" y="150" width="12" height="16" rx="3.5" />
      <rect x="113" y="150" width="12" height="16" rx="3.5" />
      <path d="M76,112 Q82,138 89,166 L81,168 Q73,142 74,114 Z" />
      <path d="M144,112 Q138,138 131,166 L139,168 Q147,142 146,114 Z" />
    </g>

    <!-- QUADS -->
    <g class="muscle-region" data-muscle="quads">
      <title>Quadriceps</title>
      <path d="M75,190 Q91,186 105,198 L101,274 Q84,278 75,254 Z" />
      <path d="M145,190 Q129,186 115,198 L119,274 Q136,278 145,254 Z" />
    </g>

    <!-- CALVES / SHINS -->
    <g class="muscle-region" data-muscle="calves">
      <title>Calves & Lower Legs</title>
      <path d="M76,294 Q88,288 98,298 L93,362 Q82,364 77,338 Z" />
      <path d="M144,294 Q132,288 122,298 L127,362 Q138,364 143,338 Z" />
    </g>
  </svg>
`;

const ANATOMY_SVG_BACK = `
  <svg viewBox="0 0 220 420" class="anatomy-svg" id="anatomy-svg-back" role="img" aria-label="Interactive Back Muscle Map">
    <defs>
      <radialGradient id="bodyGlowB" cx="50%" cy="35%" r="55%">
        <stop offset="0%" stop-color="rgba(111,227,163,0.08)" />
        <stop offset="100%" stop-color="rgba(0,0,0,0)" />
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="220" height="420" fill="url(#bodyGlowB)" />

    <!-- Athletic Base Silhouette -->
    <g class="body-silhouette">
      <circle cx="110" cy="36" r="19" />
      <path d="M100,54 L120,54 L124,68 L156,74 L172,102 L182,162 L176,204 L164,202 L156,154 L148,120 L146,174 L152,216 L146,282 L144,358 L150,396 L126,396 L120,296 L112,214 L108,214 L100,296 L94,396 L70,396 L76,358 L74,282 L68,216 L74,174 L72,120 L64,154 L56,202 L44,204 L38,162 L48,102 L64,74 L96,68 Z" />
    </g>

    <!-- SHOULDERS (Rear Delts) -->
    <g class="muscle-region" data-muscle="shoulders">
      <title>Rear Shoulders</title>
      <path d="M64,75 Q48,84 48,104 Q60,108 72,94 Z" />
      <path d="M156,75 Q172,84 172,104 Q160,108 148,94 Z" />
    </g>

    <!-- BACK (Traps, Lats & Lower Back) -->
    <g class="muscle-region" data-muscle="back">
      <title>Back & Traps</title>
      <path d="M94,64 L110,58 L126,64 L118,92 L110,106 L102,92 Z" />
      <path d="M74,80 L102,94 L99,144 L78,128 Z" />
      <path d="M146,80 L118,94 L121,144 L142,128 Z" />
      <path d="M94,136 L108,136 L106,170 L92,170 Z" />
      <path d="M126,136 L112,136 L114,170 L128,170 Z" />
    </g>

    <!-- ARMS (Triceps) -->
    <g class="muscle-region" data-muscle="arms">
      <title>Triceps & Arms</title>
      <path d="M48,106 L64,104 L62,144 L45,142 Z" />
      <path d="M172,106 L156,104 L158,144 L175,142 Z" />
    </g>

    <!-- GLUTES -->
    <g class="muscle-region" data-muscle="glutes">
      <title>Glutes</title>
      <path d="M74,172 Q92,166 108,178 L108,214 Q84,218 73,196 Z" />
      <path d="M146,172 Q128,166 112,178 L112,214 Q136,218 147,196 Z" />
    </g>

    <!-- HAMSTRINGS -->
    <g class="muscle-region" data-muscle="hamstrings">
      <title>Hamstrings</title>
      <path d="M76,220 Q92,222 104,220 L101,280 Q86,282 78,274 Z" />
      <path d="M144,220 Q128,222 116,220 L119,280 Q134,282 142,274 Z" />
    </g>

    <!-- CALVES (Gastrocnemius) -->
    <g class="muscle-region" data-muscle="calves">
      <title>Calves</title>
      <path d="M76,294 Q88,286 99,296 L94,352 Q84,358 78,336 Z" />
      <path d="M144,294 Q132,286 121,296 L126,352 Q136,358 142,336 Z" />
    </g>
  </svg>
`;


/* ============================================================
   FEMALE ATHLETIC ANATOMY MAPS (Front & Back)
   ============================================================ */
const ANATOMY_SVG_FEMALE_FRONT = `
  <svg viewBox="0 0 220 420" class="anatomy-svg" id="anatomy-svg-female-front" role="img" aria-label="Interactive Female Front Muscle Map">
    <defs>
      <radialGradient id="bodyGlowFF" cx="50%" cy="35%" r="55%">
        <stop offset="0%" stop-color="rgba(205,251,70,0.09)" />
        <stop offset="100%" stop-color="rgba(0,0,0,0)" />
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="220" height="420" fill="url(#bodyGlowFF)" />

    <!-- Athletic Female Silhouette (tapered waist, curved hips & ponytail) -->
    <g class="body-silhouette">
      <circle cx="110" cy="36" r="18" />
      <path d="M124,26 Q142,30 138,54 Q131,45 126,38 Z" />
      <path d="M101,53 L119,53 L122,68 L149,75 L164,102 L173,160 L167,202 L156,200 L150,152 L143,118 L137,148 L149,184 L154,220 L146,282 L141,356 L146,396 L124,396 L119,296 L112,216 L108,216 L101,296 L96,396 L74,396 L79,356 L74,282 L66,220 L71,184 L83,148 L77,118 L70,152 L64,200 L53,202 L47,160 L56,102 L71,75 L98,68 Z" />
    </g>

    <!-- SHOULDERS -->
    <g class="muscle-region" data-muscle="shoulders">
      <title>Shoulders (Deltoids)</title>
      <path d="M70,76 Q56,84 56,102 Q66,105 76,94 Z" />
      <path d="M150,76 Q164,84 164,102 Q154,105 144,94 Z" />
    </g>

    <!-- CHEST -->
    <g class="muscle-region" data-muscle="chest">
      <title>Chest (Pectorals)</title>
      <path d="M78,80 Q94,77 107,86 L106,108 Q86,112 76,98 Z" />
      <path d="M142,80 Q126,77 113,86 L114,108 Q134,112 144,98 Z" />
    </g>

    <!-- ARMS -->
    <g class="muscle-region" data-muscle="arms">
      <title>Arms (Biceps & Triceps)</title>
      <path d="M55,104 L69,103 L66,144 L51,142 Z" />
      <path d="M165,104 L151,103 L154,144 L169,142 Z" />
      <path d="M51,147 L64,148 L60,192 L49,190 Z" />
      <path d="M169,147 L156,148 L160,192 L171,190 Z" />
    </g>

    <!-- CORE / WAIST / ABS -->
    <g class="muscle-region" data-muscle="abs">
      <title>Core, Waist & Abs</title>
      <rect x="96" y="114" width="11" height="15" rx="3.5" />
      <rect x="113" y="114" width="11" height="15" rx="3.5" />
      <rect x="96" y="132" width="11" height="15" rx="3.5" />
      <rect x="113" y="132" width="11" height="15" rx="3.5" />
      <rect x="97" y="150" width="10" height="16" rx="3.5" />
      <rect x="113" y="150" width="10" height="16" rx="3.5" />
      <path d="M81,115 Q89,142 86,169 L79,169 Q81,142 75,116 Z" />
      <path d="M139,115 Q131,142 134,169 L141,169 Q139,142 145,116 Z" />
    </g>

    <!-- QUADS -->
    <g class="muscle-region" data-muscle="quads">
      <title>Quadriceps</title>
      <path d="M72,190 Q90,185 104,198 L100,274 Q82,276 72,250 Z" />
      <path d="M148,190 Q130,185 116,198 L120,274 Q138,276 148,250 Z" />
    </g>

    <!-- CALVES -->
    <g class="muscle-region" data-muscle="calves">
      <title>Calves & Lower Legs</title>
      <path d="M78,294 Q89,288 98,298 L93,360 Q83,362 79,336 Z" />
      <path d="M142,294 Q131,288 122,298 L127,360 Q137,362 141,336 Z" />
    </g>
  </svg>
`;

const ANATOMY_SVG_FEMALE_BACK = `
  <svg viewBox="0 0 220 420" class="anatomy-svg" id="anatomy-svg-female-back" role="img" aria-label="Interactive Female Back Muscle Map">
    <defs>
      <radialGradient id="bodyGlowFB" cx="50%" cy="35%" r="55%">
        <stop offset="0%" stop-color="rgba(111,227,163,0.09)" />
        <stop offset="100%" stop-color="rgba(0,0,0,0)" />
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="220" height="420" fill="url(#bodyGlowFB)" />

    <!-- Athletic Female Back Silhouette -->
    <g class="body-silhouette">
      <circle cx="110" cy="36" r="18" />
      <path d="M104,24 Q110,18 116,24 L118,54 Q110,60 102,54 Z" />
      <path d="M101,53 L119,53 L122,68 L149,75 L164,102 L173,160 L167,202 L156,200 L150,152 L143,118 L137,148 L149,184 L154,220 L146,282 L141,356 L146,396 L124,396 L119,296 L112,216 L108,216 L101,296 L96,396 L74,396 L79,356 L74,282 L66,220 L71,184 L83,148 L77,118 L70,152 L64,200 L53,202 L47,160 L56,102 L71,75 L98,68 Z" />
    </g>

    <!-- REAR SHOULDERS -->
    <g class="muscle-region" data-muscle="shoulders">
      <title>Rear Shoulders</title>
      <path d="M70,76 Q56,84 56,102 Q66,105 76,94 Z" />
      <path d="M150,76 Q164,84 164,102 Q154,105 144,94 Z" />
    </g>

    <!-- BACK (Upper Back, Lats & Lower Back) -->
    <g class="muscle-region" data-muscle="back">
      <title>Back & Posture</title>
      <path d="M96,65 L110,60 L124,65 L117,90 L110,102 L103,90 Z" />
      <path d="M77,82 L102,94 L98,138 L82,124 Z" />
      <path d="M143,82 L118,94 L122,138 L138,124 Z" />
      <path d="M95,134 L108,134 L106,166 L93,166 Z" />
      <path d="M125,134 L112,134 L114,166 L127,166 Z" />
    </g>

    <!-- TRICEPS / ARMS -->
    <g class="muscle-region" data-muscle="arms">
      <title>Triceps & Arms</title>
      <path d="M55,104 L69,103 L66,144 L51,142 Z" />
      <path d="M165,104 L151,103 L154,144 L169,142 Z" />
    </g>

    <!-- GLUTES (Sculpted Curve) -->
    <g class="muscle-region" data-muscle="glutes">
      <title>Glutes</title>
      <path d="M71,170 Q90,164 108,176 L108,215 Q81,220 69,196 Z" />
      <path d="M149,170 Q130,164 112,176 L112,215 Q139,220 151,196 Z" />
    </g>

    <!-- HAMSTRINGS -->
    <g class="muscle-region" data-muscle="hamstrings">
      <title>Hamstrings</title>
      <path d="M73,220 Q89,222 103,220 L100,278 Q84,280 75,270 Z" />
      <path d="M147,220 Q131,222 117,220 L120,278 Q136,280 145,270 Z" />
    </g>

    <!-- CALVES -->
    <g class="muscle-region" data-muscle="calves">
      <title>Calves</title>
      <path d="M78,294 Q89,286 98,296 L94,352 Q84,356 79,336 Z" />
      <path d="M142,294 Q131,286 122,296 L126,352 Q136,356 141,336 Z" />
    </g>
  </svg>
`;
