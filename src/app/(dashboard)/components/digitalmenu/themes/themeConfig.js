// // themeConfig.js

// export const THEME_ARTWORK = {
//   /* ==========================================================================
//      IMAGE 1: LOOKIES (Retro Pop Bakery & Coffee)
//      ========================================================================== */
//   lookies: {
//     // Checkerboard pattern for top header
//     checkerHeader: `
//       <svg width="100%" height="48" xmlns="http://www.w3.org/2000/svg">
//         <defs>
//           <pattern id="checker" width="32" height="32" patternUnits="userSpaceOnUse">
//             <rect width="16" height="16" fill="#67BDB0"/>
//             <rect x="16" width="16" height="16" fill="#FFFFFF"/>
//             <rect y="16" width="16" height="16" fill="#FFFFFF"/>
//             <rect x="16" y="16" width="16" height="16" fill="#67BDB0"/>
//           </pattern>
//         </defs>
//         <rect width="100%" height="48" fill="url(#checker)"/>
//       </svg>
//     `,
//     // Retro Ice Cream Mascot on Skateboard
//     skatingMascot: `
//       <svg viewBox="0 0 240 320" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
//         <!-- Skateboard -->
//         <g id="skateboard">
//           <ellipse cx="120" cy="275" rx="75" ry="16" fill="#52B79A" stroke="#1F2937" stroke-width="4"/>
//           <ellipse cx="65" cy="285" rx="10" ry="10" fill="#F97316" stroke="#1F2937" stroke-width="3"/>
//           <ellipse cx="175" cy="285" rx="10" ry="10" fill="#F97316" stroke="#1F2937" stroke-width="3"/>
//         </g>
//         <!-- Mascot Legs -->
//         <path d="M95 210 L85 270 M145 210 L155 270" stroke="#1F2937" stroke-width="8" stroke-linecap="round"/>
//         <ellipse cx="82" cy="270" rx="14" ry="7" fill="#F97316" stroke="#1F2937" stroke-width="3"/>
//         <ellipse cx="158" cy="270" rx="14" ry="7" fill="#F97316" stroke="#1F2937" stroke-width="3"/>
//         <!-- Cup Body -->
//         <path d="M70 110 C62 170 78 220 120 220 C162 220 178 170 170 110 Z" fill="#F6D5A8" stroke="#1F2937" stroke-width="4"/>
//         <ellipse cx="120" cy="110" rx="50" ry="10" fill="#E2BA87" stroke="#1F2937" stroke-width="3"/>
//         <!-- Soft Serve / Chocolate Drip -->
//         <path d="M60 105 C55 60 80 40 120 40 C160 40 185 60 180 105 C168 115 155 105 142 112 C130 118 110 102 98 112 C85 120 70 110 60 105 Z" fill="#6B4423" stroke="#1F2937" stroke-width="4"/>
//         <!-- Sprinkles -->
//         <rect x="85" y="65" width="12" height="4" rx="2" transform="rotate(25 85 65)" fill="#FFFFFF"/>
//         <rect x="140" y="60" width="12" height="4" rx="2" transform="rotate(-30 140 60)" fill="#67BDB0"/>
//         <rect x="110" y="75" width="12" height="4" rx="2" transform="rotate(10 110 75)" fill="#F97316"/>
//         <rect x="150" y="90" width="10" height="4" rx="2" transform="rotate(45 150 90)" fill="#FFFFFF"/>
//         <!-- Cartoon Sunglasses & Face -->
//         <circle cx="100" cy="140" r="18" fill="#52B79A" stroke="#1F2937" stroke-width="4"/>
//         <circle cx="140" cy="140" r="18" fill="#52B79A" stroke="#1F2937" stroke-width="4"/>
//         <circle cx="102" cy="140" r="7" fill="#1F2937"/>
//         <circle cx="142" cy="140" r="7" fill="#1F2937"/>
//         <path d="M118 140 L122 140" stroke="#1F2937" stroke-width="4"/>
//         <!-- Cartoon Arms & White Gloves -->
//         <path d="M70 140 Q40 150 55 180 Q65 185 75 165" stroke="#1F2937" stroke-width="4" fill="#FFFFFF"/>
//         <path d="M170 140 Q200 150 185 180 Q175 185 165 165" stroke="#1F2937" stroke-width="4" fill="#FFFFFF"/>
//       </svg>
//     `,
//     ourMenuSticker: `
//       <svg viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <text x="10" y="42" font-family="'Pacifico', cursive" font-size="34" fill="#F28C38" transform="rotate(-6 80 30)">Our Menu</text>
//       </svg>
//     `,
//   },

//   /* ==========================================================================
//      IMAGE 2: HORANGI (Korean Doodle Cafe & Bakery)
//      ========================================================================== */
//   horangi: {
//     // Header Curled Flourish Swirl
//     headerSwirl: `
//       <svg viewBox="0 0 120 70" fill="none" stroke="#1153C2" stroke-width="5" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">
//         <path d="M10 60 C35 60 45 15 25 15 C8 15 15 45 40 45 C75 45 90 20 110 20" />
//       </svg>
//     `,
//     // Small logo lockup above "MENÚ": Korean glyphs + "HORANGI" + "CAFETERÍA"
//     logoLockup: `
//       <svg viewBox="0 0 220 60" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <text x="110" y="16" font-family="'Nunito', sans-serif" font-weight="700" font-size="13" fill="#1153C2" text-anchor="middle">호랑이</text>
//         <text x="110" y="38" font-family="'Outfit', sans-serif" font-weight="800" font-size="18" letter-spacing="1" fill="#1153C2" text-anchor="middle">HORANGI</text>
//         <text x="110" y="52" font-family="'Nunito', sans-serif" font-weight="600" font-size="9" letter-spacing="3" fill="#1153C2" text-anchor="middle">CAFETERÍA</text>
//       </svg>
//     `,
//     // Small dot cluster used bottom-right of the big "MENÚ" wordmark
//     menuDots: `
//       <svg viewBox="0 0 40 40" fill="none" stroke="#1153C2" stroke-width="2" xmlns="http://www.w3.org/2000/svg">
//         <circle cx="10" cy="10" r="7"/>
//         <circle cx="28" cy="28" r="5" fill="#1153C2"/>
//       </svg>
//     `,
//     // Line-art Tiger Mascot drinking with straw
//     tigerMascot: `
//       <svg viewBox="0 0 220 220" fill="none" stroke="#1153C2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
//         <!-- Floating Stars and Dots -->
//         <path d="M175 25 L180 35 L190 35 L182 42 L185 52 L175 45 L165 52 L168 42 L160 35 L170 35 Z" fill="#1153C2"/>
//         <circle cx="195" cy="65" r="5" stroke-width="2.5"/>
//         <circle cx="180" cy="80" r="4" fill="#1153C2"/>
//         <!-- Straw -->
//         <line x1="120" y1="80" x2="135" y2="130" stroke-width="5"/>
//         <!-- Tiger Head -->
//         <path d="M70 95 C55 105 60 125 90 125 C125 125 130 105 115 95"/>
//         <!-- Ears -->
//         <path d="M70 95 C62 85 68 72 78 76 C82 82 82 92 82 95"/>
//         <path d="M115 95 C123 85 117 72 107 76 C103 82 103 92 103 95"/>
//         <!-- Forehead Stripes -->
//         <line x1="92" y1="78" x2="92" y2="88" stroke-width="3"/>
//         <line x1="86" y1="82" x2="89" y2="87" stroke-width="2.5"/>
//         <line x1="98" y1="82" x2="95" y2="87" stroke-width="2.5"/>
//         <!-- Whiskers -->
//         <line x1="62" y1="108" x2="72" y2="108"/>
//         <line x1="64" y1="114" x2="72" y2="112"/>
//         <line x1="122" y1="108" x2="112" y2="108"/>
//         <line x1="120" y1="114" x2="112" y2="112"/>
//         <!-- Body & Arms holding glass -->
//         <path d="M135 180 C135 145 110 135 90 135 C65 135 55 155 55 180"/>
//         <!-- Cup -->
//         <path d="M110 130 L125 175 C125 180 100 182 95 182 L85 140" fill="#FFFFFF"/>
//         <!-- Tail -->
//         <path d="M135 165 C155 160 168 175 155 188 C142 195 125 188 125 180" stroke-width="4"/>
//         <path d="M70 190 L130 190" stroke-width="4"/>
//       </svg>
//     `,
//     // Category Doodle Icons
//     icons: {
//       frappe: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12 L23 12 L21 28 L11 28 Z"/><path d="M9 12 C9 7 13 6 16 6 C19 6 23 7 23 12"/><line x1="16" y1="2" x2="19" y2="8"/></svg>`,
//       smoothie: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10 L22 10 L20 28 L12 28 Z"/><path d="M12 10 Q16 4 20 10"/><line x1="16" y1="2" x2="18" y2="7"/></svg>`,
//       icedCoffee: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="8" width="12" height="20" rx="2"/><rect x="12" y="12" width="4" height="4"/><rect x="15" y="18" width="4" height="4"/></svg>`,
//       soda: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 11 L22 11 L20 27 L12 27 Z"/><circle cx="15" cy="18" r="1.5"/><circle cx="17" cy="22" r="1"/></svg>`,
//       hotCup: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14 H22 V22 C22 25 19 27 14 27 C9 27 6 25 6 22 Z"/><path d="M22 16 H25 C26.5 16 27 17.5 27 19 C27 20.5 26.5 22 22 22"/><line x1="4" y1="29" x2="24" y2="29"/></svg>`,
//       teapot: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16 C8 11 11 9 16 9 C21 9 24 11 24 16 C24 22 21 24 16 24 C11 24 8 22 8 16 Z"/><path d="M8 15 L4 12"/><path d="M24 14 C27 14 28 17 26 19"/></svg>`,
//       panini: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14 C6 10 26 10 26 14 L24 22 C24 24 8 24 8 22 Z"/><line x1="10" y1="14" x2="13" y2="19"/><line x1="15" y1="14" x2="18" y2="19"/><line x1="20" y1="14" x2="23" y2="19"/></svg>`,
//       sandwich: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 24 L26 24 L26 8 Z"/><line x1="6" y1="24" x2="26" y2="14"/></svg>`,
//       cookie: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="10"/><circle cx="13" cy="13" r="1" fill="#1153C2"/><circle cx="18" cy="14" r="1" fill="#1153C2"/><circle cx="15" cy="19" r="1" fill="#1153C2"/></svg>`,
//       donut: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="4"/><path d="M12 7 C14 9 18 8 20 10"/></svg>`,
//       cake: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 24 L26 24 L26 12 L6 18 Z"/><line x1="6" y1="20" x2="26" y2="16"/></svg>`,
//       waffle: `<svg viewBox="0 0 32 32" fill="none" stroke="#1153C2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="18" height="18" rx="2" transform="rotate(45 16 16)"/><line x1="16" y1="7" x2="16" y2="25"/><line x1="7" y1="16" x2="25" y2="16"/></svg>`,
//     },
//   },

//   /* ==========================================================================
//      IMAGE 3: BREWHAUS (Midnight Cobalt Bold Bakery & Cafe)
//      ========================================================================== */
//   brewhaus: {
//     // Moka Pot sketch attached to the "N" in "NU"
//     mokaPotSketch: `
//       <svg viewBox="0 0 70 85" fill="none" stroke="#F9A8D4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
//         <polygon points="18,30 52,30 46,50 24,50" fill="#1E3B8A"/>
//         <polygon points="24,50 46,50 54,78 16,78" fill="#1E3B8A"/>
//         <line x1="15" y1="30" x2="55" y2="30"/>
//         <path d="M35 18 L35 30"/>
//         <path d="M50 35 Q65 48 48 65"/>
//         <path d="M18 35 L10 42 L18 52"/>
//       </svg>
//     `,
//     // Coffee Cup sketch attached to the "E" in "ME"
//     stackedCupSketch: `
//       <svg viewBox="0 0 65 65" fill="none" stroke="#F9A8D4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
//         <path d="M15 25 L45 25 L40 48 C40 54 20 54 20 48 Z" fill="#1E3B8A"/>
//         <path d="M44 28 C52 28 54 36 42 40"/>
//         <ellipse cx="30" cy="54" rx="20" ry="4"/>
//       </svg>
//     `,
//     // Coffee Beans Duo, attached to the "M" in "ME"
//     coffeeBeansSketch: `
//       <svg viewBox="0 0 50 40" fill="none" stroke="#F9A8D4" stroke-width="2.5" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">
//         <ellipse cx="18" cy="20" rx="12" ry="9" transform="rotate(-25 18 20)"/>
//         <path d="M14 14 Q20 20 16 26"/>
//         <ellipse cx="34" cy="22" rx="10" ry="8" transform="rotate(35 34 22)"/>
//         <path d="M32 16 Q34 22 36 27"/>
//       </svg>
//     `,
//     // Best Selections Vertical Badge
//     bestSelectionsBadge: `
//       <svg viewBox="0 0 55 240" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <text x="-12" y="32" font-family="'Pacifico', cursive" font-size="24" fill="#F9A8D4" transform="rotate(-90 40 40)">Best</text>
//         <text x="-215" y="44" font-family="'Anton', sans-serif" font-size="34" letter-spacing="3" fill="#FFFFFF" transform="rotate(-90 20 20)">SELECTIONS</text>
//       </svg>
//     `,
//     // Bottom Right Coffee Server + Cup Scene
//     carafeBottomIllustration: `
//       <svg viewBox="0 0 280 200" fill="none" stroke="#F9A8D4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
//         <!-- Glass Carafe -->
//         <path d="M140 42 L230 42 C236 42 240 46 238 52 L218 150 C214 162 202 172 186 172 L160 172 C144 172 132 162 128 150 L118 90" fill="#1E3B8A"/>
//         <path d="M216 65 H245 C258 65 264 78 258 100 C252 120 240 128 212 128"/>
//         <path d="M130 115 Q175 130 220 115"/>
//         <rect x="135" y="35" width="100" height="7" rx="3" fill="#F9A8D4"/>
//         <!-- Hot Cup in Front -->
//         <path d="M55 100 C55 140 80 152 110 152 C140 152 158 140 158 100 Z" fill="#1E3B8A"/>
//         <ellipse cx="106" cy="100" rx="51" ry="12" fill="#1E3B8A"/>
//         <path d="M158 110 C170 110 176 118 174 126 C170 134 162 136 156 136"/>
//         <ellipse cx="106" cy="160" rx="65" ry="10"/>
//         <!-- Roasted Beans scatter -->
//         <ellipse cx="35" cy="155" rx="10" ry="7" transform="rotate(-20 35 155)"/>
//         <path d="M33 150 Q36 155 34 159"/>
//         <ellipse cx="230" cy="155" rx="10" ry="7" transform="rotate(30 230 155)"/>
//         <path d="M228 150 Q230 155 232 159"/>
//       </svg>
//     `,
//     // "brewhaus / COFFEE" wordmark bottom-left of the page
//     footerLogo: `
//       <svg viewBox="0 0 220 60" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <text x="0" y="34" font-family="'Pacifico', cursive" font-size="30" fill="#FFF7ED">brewhaus</text>
//         <text x="4" y="52" font-family="'Space Grotesk', sans-serif" font-weight="600" font-size="11" letter-spacing="3" fill="#FFF7ED">COFFEE</text>
//       </svg>
//     `,
//   },

//   /* ==========================================================================
//      IMAGE 4: LITTLE JOY (Artisan Coastal Doodles)
//      ========================================================================== */
//   littleJoy: {
//     // Floating Surfer Cat on Cloud Doodle (Header Right)
//     cloudSurferDoodle: `
//       <svg viewBox="0 0 140 80" fill="none" stroke="#76B4CE" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
//         <!-- Cloud / Board -->
//         <path d="M20 55 C10 55 10 40 25 40 C25 30 45 25 55 35 C65 25 85 28 90 40 C105 40 105 55 90 55 Z" fill="#E4F1F6"/>
//         <!-- Creature Riding -->
//         <circle cx="55" cy="25" r="10" fill="#FFFFFF"/>
//         <path d="M48 18 L52 14 M62 18 L58 14"/>
//         <circle cx="52" cy="24" r="1.5" fill="#0E4E73"/>
//         <circle cx="58" cy="24" r="1.5" fill="#0E4E73"/>
//       </svg>
//     `,
//     // Small floating creature-on-cloud doodle used above "seasonals"
//     seasonalsDoodle: `
//       <svg viewBox="0 0 90 55" fill="none" stroke="#76B4CE" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
//         <path d="M12 38 C4 38 4 26 16 26 C16 18 32 14 40 22 C48 14 64 16 68 26 C80 26 80 38 68 38 Z" fill="#E4F1F6"/>
//         <circle cx="40" cy="18" r="8" fill="#FFFFFF"/>
//         <circle cx="38" cy="17" r="1.2" fill="#0E4E73"/>
//         <circle cx="43" cy="17" r="1.2" fill="#0E4E73"/>
//       </svg>
//     `,
//     // Ghostly Background Doodle Watermark
//     watermarkDoodle: `
//       <svg viewBox="0 0 200 200" fill="none" stroke="#D1E4EC" stroke-width="3" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">
//         <path d="M50 140 C30 100 50 40 100 40 C150 40 170 100 150 140 C140 160 120 150 100 160 C80 150 60 160 50 140 Z"/>
//         <circle cx="80" cy="90" r="6" fill="#D1E4EC"/>
//         <circle cx="120" cy="90" r="6" fill="#D1E4EC"/>
//       </svg>
//     `,
//     // Wizard Creature Doodle (Bottom Right)
//     wizardCreatureDoodle: `
//       <svg viewBox="0 0 180 160" fill="none" stroke="#0E4E73" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
//         <!-- Creature Body -->
//         <path d="M45 130 C35 105 50 75 80 75 C110 75 130 95 125 130 C115 140 55 140 45 130 Z" fill="#E4F1F6"/>
//         <!-- Eyes -->
//         <circle cx="75" cy="95" r="10" fill="#FFFFFF"/>
//         <circle cx="100" cy="95" r="10" fill="#FFFFFF"/>
//         <circle cx="77" cy="95" r="4.5" fill="#0E4E73"/>
//         <circle cx="102" cy="95" r="4.5" fill="#0E4E73"/>
//         <!-- Big Wizard Hat -->
//         <path d="M35 78 Q80 65 125 78 L105 28 Q80 12 55 35 Z" fill="#76B4CE"/>
//         <path d="M52 38 Q30 25 18 42" stroke-width="2.5"/>
//       </svg>
//     `,
//     // Speech Bubble
//     speechBubble: `
//       <svg viewBox="0 0 140 60" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <rect x="5" y="5" width="130" height="42" rx="21" fill="#DDF0F7"/>
//         <polygon points="70,47 62,56 80,47" fill="#DDF0F7"/>
//         <text x="70" y="24" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="10" fill="#0E4E73" text-anchor="middle">I'LL</text>
//         <text x="70" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="10" fill="#0E4E73" text-anchor="middle">CATCH YA IF U FALL</text>
//       </svg>
//     `,
//   },

//   /* ==========================================================================
//      IMAGE 5: CALMO (Bistro Ultramarine Coffee & Beer)
//      ========================================================================== */
//   calmo: {
//     // Checkerboard Strip for Left & Right Page Margins
//     verticalCheckerPattern: `
//       <svg width="24" height="100%" xmlns="http://www.w3.org/2000/svg">
//         <defs>
//           <pattern id="calmoChecker" width="24" height="24" patternUnits="userSpaceOnUse">
//             <rect width="12" height="12" fill="#0841B5"/>
//             <rect x="12" width="12" height="12" fill="#FFFFFF"/>
//             <rect y="12" fill="#FFFFFF"/>
//             <rect x="12" y="12" fill="#0841B5"/>
//           </pattern>
//         </defs>
//         <rect width="24" height="100%" fill="url(#calmoChecker)"/>
//       </svg>
//     `,
//     // Header Doodles (Coffee Cup top-right, Eyeball with Rays below)
//     headerIcons: `
//       <svg viewBox="0 0 120 40" fill="none" stroke="#0841B5" stroke-width="2" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">
//         <!-- Coffee Cup -->
//         <path d="M15 8 L30 8 L28 28 L17 28 Z"/>
//         <line x1="13" y1="8" x2="32" y2="8" stroke-width="2.5"/>
//         <!-- Eyeball with Eyelashes -->
//         <path d="M70 20 Q85 10 100 20 Q85 30 70 20 Z"/>
//         <circle cx="85" cy="20" r="4" fill="#0841B5"/>
//         <line x1="85" y1="8" x2="85" y2="12"/>
//         <line x1="75" y1="10" x2="77" y2="13"/>
//         <line x1="95" y1="10" x2="93" y2="13"/>
//       </svg>
//     `,
//     // Coffee Bag Doodle
//     coffeeBagIcon: `
//       <svg viewBox="0 0 36 44" fill="none" stroke="#0841B5" stroke-width="2" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">
//         <path d="M8 12 L28 12 L26 38 L10 38 Z"/>
//         <path d="M12 6 L24 6 L28 12 L8 12 Z"/>
//         <rect x="13" y="20" width="10" height="10" fill="#0841B5"/>
//       </svg>
//     `,
//     // European Bistro Food Truck & Patio Scene (Architectural line art)
//     vanBistroSceneSketch: `
//       <svg viewBox="0 0 340 260" fill="none" stroke="#0841B5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
//         <!-- Architecture Background Lines -->
//         <line x1="10" y1="80" x2="10" y2="230"/>
//         <rect x="15" y="90" width="25" height="40"/>
//         <path d="M15 130 C20 145 35 145 40 130"/>
//         <!-- Bistro Van / Coffee Truck -->
//         <g id="truck">
//           <path d="M45 140 L45 80 Q45 70 55 70 L195 70 Q205 70 205 80 L205 140"/>
//           <path d="M205 100 L235 100 Q245 100 250 115 L260 150 L260 200 L45 200 Z" fill="#FFFFFF"/>
//           <!-- Service Window & Awning -->
//           <polygon points="50,95 200,95 210,120 40,120" fill="#FFFFFF"/>
//           <line x1="65" y1="95" x2="60" y2="120"/>
//           <line x1="95" y1="95" x2="90" y2="120"/>
//           <line x1="125" y1="95" x2="120" y2="120"/>
//           <line x1="155" y1="95" x2="150" y2="120"/>
//           <line x1="185" y1="95" x2="180" y2="120"/>
//           <!-- Coffee Machine on Counter -->
//           <rect x="80" y="130" width="30" height="30" fill="#FFFFFF"/>
//           <rect x="125" y="135" width="15" height="25" fill="#FFFFFF"/>
//           <!-- Wheels -->
//           <circle cx="85" cy="200" r="22" fill="#FFFFFF"/>
//           <circle cx="85" cy="200" r="10"/>
//           <circle cx="230" cy="200" r="22" fill="#FFFFFF"/>
//           <circle cx="230" cy="200" r="10"/>
//         </g>
//         <!-- Calmo Roof Signboard -->
//         <rect x="80" y="30" width="95" height="35" rx="3" fill="#FFFFFF"/>
//         <text x="92" y="52" font-family="'Syne', sans-serif" font-weight="bold" font-size="16" fill="#0841B5" stroke="none">calmo</text>
//         <text x="96" y="61" font-family="sans-serif" font-size="6" fill="#0841B5" stroke="none">COFFEE &amp; BEER</text>
//         <!-- Sidewalk Chalkboard Sign -->
//         <polygon points="75,195 85,245 105,245 95,195" fill="#FFFFFF"/>
//         <rect x="80" y="200" width="18" height="38" fill="#FFFFFF"/>
//         <text x="82" y="214" font-family="sans-serif" font-size="5" fill="#0841B5" stroke="none">calmo</text>
//         <!-- Patio Table & Chairs -->
//         <ellipse cx="180" cy="205" rx="20" ry="6"/>
//         <line x1="180" y1="211" x2="180" y2="240"/>
//         <path d="M165 240 L195 240"/>
//         <!-- Glasses on Table -->
//         <rect x="175" y="195" width="4" height="8"/>
//         <!-- Cobblestone ground texture -->
//         <path d="M20 240 Q60 235 120 240 T220 240 T320 240" stroke-dasharray="8 6"/>
//         <path d="M40 250 Q90 245 160 250 T280 250" stroke-dasharray="10 8"/>
//       </svg>
//     `,
//   },
// };

// export const THEMES = {
//   "theme11": {
//     id: "theme11",
//     name: "Morning Cafe",
//     preview: "/menu-themes/theme11.png",
//     fontFamilyHeader: "'Playfair Display', Georgia, serif",
//     fontFamilyBody: "'Inter', sans-serif",
//     fontFamilyPrice: "'Inter', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Inter:wght@400;500;600;700&display=swap",
//     colors: {
//       background: "#B8C8BF",
//       heading: "#1B3626",
//       text: "#2B3C31",
//       price: "#1B3626",
//       border: "#8EA596",
//       subtext: "#46594D",
//       lineDivider: "#9DB3A5",
//       accent: "#1B3626",
//     },
//     logo: {
//       mode: "header",
//       opacity: 0.06,
//       size: 220,
//     },
//     layout: {
//       columns: 1,
//       contentMaxWidth: "max-w-[62%]",
//       align: "left",
//     },
//     styleVariant: "theme11",
//   },

//   "theme12": {
//     id: "theme12",
//     name: "Rustic Kitchen",
//     preview: "/menu-themes/theme12.png",
//     objectPosition: "bottom",
//     fontFamilyHeader: "'Outfit', sans-serif",
//     fontFamilyBody: "'Inter', sans-serif",
//     fontFamilyPrice: "'Outfit', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap",
//     colors: {
//       background: "#EEEEEE",
//       heading: "#22252A",
//       text: "#374151",
//       price: "#DC2626",
//       border: "#D1D5DB",
//       subtext: "#6B7280",
//       lineDivider: "#E5E7EB",
//       accent: "#DC2626",
//     },
//     logo: {
//       mode: "header",
//       opacity: 0.06,
//       size: 220,
//     },
//     layout: {
//       columns: 1,
//       contentMaxWidth: "max-w-md",
//       align: "center",
//       reservedBottom: true,
//     },
//     styleVariant: "theme12",
//   },

//   "theme13": {
//     id: "theme13",
//     name: "Hand-Drawn Bistro",
//     preview: "/menu-themes/theme13.png",
//     objectPosition: "bottom",
//     fontFamilyHeader: "'Playfair Display', Georgia, serif",
//     fontFamilyBody: "'Inter', sans-serif",
//     fontFamilyPrice: "'Inter', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Inter:wght@400;500;600;700&display=swap",
//     colors: {
//       background: "#9EBFA8",
//       heading: "#332117",
//       text: "#3D2A20",
//       price: "#78350F",
//       border: "#7E9F88",
//       subtext: "#524036",
//       lineDivider: "#88A892",
//       accent: "#78350F",
//     },
//     logo: {
//       mode: "header",
//       opacity: 0.06,
//       size: 220,
//     },
//     layout: {
//       columns: 1,
//       contentMaxWidth: "max-w-lg",
//       align: "center",
//     },
//     styleVariant: "theme13",
//   },

//   "theme14": {
//     id: "theme14",
//     name: "Vintage Parchment",
//     preview: "/menu-themes/theme14.png",
//     objectPosition: "bottom",
//     fontFamilyHeader: "'Cinzel', Georgia, serif",
//     fontFamilyBody: "'Montserrat', sans-serif",
//     fontFamilyPrice: "'Montserrat', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Montserrat:wght@400;500;600;700&display=swap",
//     colors: {
//       background: "#EADDC7",
//       heading: "#432514",
//       text: "#463426",
//       price: "#92400E",
//       border: "#C7B293",
//       subtext: "#695544",
//       lineDivider: "#CBB698",
//       accent: "#92400E",
//     },
//     logo: {
//       mode: "header",
//       opacity: 0.06,
//       size: 220,
//     },
//     layout: {
//       columns: 1,
//       contentMaxWidth: "max-w-lg",
//       align: "center",
//       reservedBottom: true,
//     },
//     styleVariant: "theme14",
//   },

//   "theme16": {
//     id: "theme16",
//     name: "Gourmet Feast",
//     preview: "/menu-themes/theme16.png",
//     objectPosition: "bottom",
//     fontFamilyHeader: "'Outfit', sans-serif",
//     fontFamilyBody: "'Inter', sans-serif",
//     fontFamilyPrice: "'Outfit', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap",
//     colors: {
//       background: "#EBECEE",
//       heading: "#18181B",
//       text: "#27272A",
//       price: "#EA580C",
//       border: "#D4D4D8",
//       subtext: "#52525B",
//       lineDivider: "#E4E4E7",
//       accent: "#EA580C",
//     },
//     logo: {
//       mode: "header",
//       opacity: 0.06,
//       size: 220,
//     },
//     layout: {
//       columns: 1,
//       contentMaxWidth: "max-w-lg",
//       align: "center",
//       reservedBottom: true,
//     },
//     styleVariant: "theme16",
//   },

//   "theme17": {
//     id: "theme17",
//     name: "Espresso Terrace",
//     preview: "/menu-themes/theme17.png",
//     objectPosition: "center",
//     fontFamilyHeader: "'Playfair Display', Georgia, serif",
//     fontFamilyBody: "'Montserrat', sans-serif",
//     fontFamilyPrice: "'Montserrat', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Montserrat:wght@400;500;600;700&display=swap",
//     colors: {
//       background: "#FAF5EB",
//       heading: "#4A1A1A",
//       text: "#331515",
//       price: "#9C412E",
//       border: "#CDBAA8",
//       subtext: "#634747",
//       lineDivider: "#DBCBB8",
//       accent: "#9C412E",
//     },
//     logo: {
//       mode: "header",
//       opacity: 0.06,
//       size: 220,
//     },
//     layout: {
//       columns: 1,
//       contentMaxWidth: "max-w-md",
//       align: "center",
//       reservedBottom: true,
//     },
//     styleVariant: "theme17",
//   },

//   "theme18": {
//     id: "theme18",
//     name: "Retro Vinyl Cafe",
//     preview: "/menu-themes/theme18.png",
//     objectPosition: "bottom",
//     fontFamilyHeader: "'Outfit', cursive, sans-serif",
//     fontFamilyBody: "'Inter', sans-serif",
//     fontFamilyPrice: "'Outfit', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap",
//     colors: {
//       background: "#F6EFE3",
//       heading: "#3A241A",
//       text: "#452E23",
//       price: "#783E1E",
//       border: "#C9B69C",
//       subtext: "#685347",
//       lineDivider: "#D8C7B0",
//       accent: "#783E1E",
//     },
//     logo: {
//       mode: "header",
//       opacity: 0.06,
//       size: 220,
//     },
//     layout: {
//       columns: 1,
//       contentMaxWidth: "max-w-md",
//       align: "center",
//     },
//     styleVariant: "theme18",
//   },

//   "lavender-elegance": {
//     id: "lavender-elegance",
//     name: "Lavender Elegance",
//     preview: "/menu-themes/lavender-elegance.png",
//     fontFamilyHeader: "'Cormorant Garamond', Georgia, serif",
//     fontFamilyBody: "'Montserrat', sans-serif",
//     fontFamilyPrice: "'Montserrat', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700&display=swap",
//     colors: {
//       background: "#FAF6FA",
//       heading: "#4A2E4B",
//       text: "#3D343E",
//       price: "#B88E44",
//       border: "#C4A7D0",
//       subtext: "#7A687C",
//       lineDivider: "#E6DCE8",
//       accent: "#B88E44",
//     },
//     logo: {
//       mode: "watermark",
//       opacity: 0.06,
//       size: 220,
//     },
//     layout: {
//       columns: 2,
//     },
//     styleVariant: "lavender-elegance",
//   },

//   "obsidian-gold": {
//     id: "obsidian-gold",
//     name: "Obsidian Gold",
//     preview: "/menu-themes/obsidian-gold.png",
//     fontFamilyHeader: "'Cinzel', Georgia, serif",
//     fontFamilyBody: "'Poppins', sans-serif",
//     fontFamilyPrice: "'Poppins', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Poppins:wght@400;500;600;700&display=swap",
//     colors: {
//       background: "#121212",
//       heading: "#D4AF37",
//       text: "#E6E6E6",
//       price: "#D4AF37",
//       border: "#D4AF37",
//       subtext: "#A0A0A0",
//       lineDivider: "#3A3528",
//       accent: "#D4AF37",
//     },
//     logo: {
//       mode: "watermark",
//       opacity: 0.04,
//       size: 220,
//     },
//     layout: {
//       columns: 2,
//     },
//     styleVariant: "obsidian-gold",
//   },

//   // 1. LOOKIES THEME
//   "lookies-pop": {
//     id: "lookies-pop",
//     name: "Lookies Pop Bakery",
//     preview: "/menu-themes/lookies-pop.png",
//     fontFamilyHeader: "'Fredoka', cursive, sans-serif",
//     fontFamilyBody: "'Plus Jakarta Sans', sans-serif",
//     fontFamilyPrice: "'Plus Jakarta Sans', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Pacifico&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
//     colors: {
//       background: "#FFFBF2",
//       heading: "#3643BA",
//       text: "#2D344B",
//       price: "#3643BA",
//       border: "#3643BA",
//       subtext: "#636F8A",
//       lineDivider: "#3643BA",
//       accent: "#F28C38",
//       checkerPrimary: "#67BDB0",
//       highlightCardBg: "#FFFFFF",
//       badgeBg: "#3643BA",
//       badgeText: "#FFFFFF",
//     },
//     // Static copy that mirrors the reference image exactly (title/tagline).
//     // The rendering template should prefer the restaurant's real name/tagline
//     // when available and fall back to these only as placeholders.
//     content: {
//       headerTitle: "LOOKIES",
//       headerSubtitle: "Coffee & Bakery",
//       menuLabel: "Our Menu",
//       footerBanner: "LOCALLY SOURCED & NATURAL INGREDIENTS",
//     },
//     sketches: {
//       topBanner: THEME_ARTWORK.lookies.checkerHeader,
//       mascot: THEME_ARTWORK.lookies.skatingMascot,
//       mascotPosition: "top-right",
//       sticker: THEME_ARTWORK.lookies.ourMenuSticker,
//       stickerPosition: "mid-right",
//     },
//     layout: {
//       columns: 2,
//       boxedSection: "ice cream",
//       footerBannerText: "LOCALLY SOURCED & NATURAL INGREDIENTS",
//       dashedCategoryDivider: true,
//     },
//     styleVariant: "lookies-pop",
//   },

//   // 2. HORANGI THEME
//   "horangi-doodle": {
//     id: "horangi-doodle",
//     name: "Horangi Korean Doodle",
//     preview: "/menu-themes/horangi-doodle.png",
//     fontFamilyHeader: "'Outfit', sans-serif",
//     fontFamilyBody: "'Nunito', sans-serif",
//     fontFamilyPrice: "'Outfit', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Outfit:wght@700;800;900&family=Nunito:wght@400;600;700&display=swap",
//     colors: {
//       background: "#EFECE4",
//       heading: "#1153C2",
//       text: "#1D3B62",
//       price: "#1153C2",
//       border: "#1153C2",
//       subtext: "#5E7594",
//       lineDivider: "#D1D9E2",
//       accent: "#1153C2",
//     },
//     content: {
//       logoKorean: "호랑이",
//       logoTitle: "HORANGI",
//       logoSubtitle: "CAFETERÍA",
//       menuLabel: "MENÚ",
//     },
//     sketches: {
//       headerFlourish: THEME_ARTWORK.horangi.headerSwirl,
//       logoLockup: THEME_ARTWORK.horangi.logoLockup,
//       logoLockupPosition: "top-center",
//       menuDots: THEME_ARTWORK.horangi.menuDots,
//       menuDotsPosition: "bottom-right-of-menu-word",
//       mascot: THEME_ARTWORK.horangi.tigerMascot,
//       mascotPosition: "bottom-right",
//       icons: THEME_ARTWORK.horangi.icons,
//     },
//     layout: {
//       columns: 2,
//       inlineCategoryIcons: true,
//     },
//     styleVariant: "horangi-doodle",
//   },

//   // 3. BREWHAUS THEME
//   "brewhaus-cobalt": {
//     id: "brewhaus-cobalt",
//     name: "Brewhaus Cobalt",
//     preview: "/menu-themes/brewhaus-cobalt.png",
//     fontFamilyHeader: "'Anton', sans-serif",
//     fontFamilyBody: "'Space Grotesk', sans-serif",
//     fontFamilyPrice: "'Space Grotesk', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Anton&family=Pacifico&family=Space+Grotesk:wght@400;500;600;700&display=swap",
//     colors: {
//       background: "#1E3B8A",
//       heading: "#FFF7ED",
//       text: "#F8FAFC",
//       price: "#F8FAFC",
//       border: "#F9A8D4",
//       subtext: "#C7D2FE",
//       lineDivider: "#3B5BBB",
//       accent: "#F9A8D4",
//     },
//     content: {
//       // Big wordmark is stacked two lines: "ME" over "NU"
//       headerLines: ["ME", "NU"],
//       badgeLine1: "Best",
//       badgeLine2: "SELECTIONS",
//       signatureDivider: "OUR SIGNATURE",
//       footerLogoTitle: "brewhaus",
//       footerLogoSubtitle: "COFFEE",
//     },
//     sketches: {
//       menuHeaderBeans: THEME_ARTWORK.brewhaus.coffeeBeansSketch,
//       menuHeaderBeansPosition: "overlapping-M-top-left",
//       menuHeaderCup: THEME_ARTWORK.brewhaus.stackedCupSketch,
//       menuHeaderCupPosition: "overlapping-E-right",
//       menuHeaderMoka: THEME_ARTWORK.brewhaus.mokaPotSketch,
//       menuHeaderMokaPosition: "overlapping-N-bottom-left",
//       verticalBadge: THEME_ARTWORK.brewhaus.bestSelectionsBadge,
//       verticalBadgePosition: "right-edge-mid",
//       footerSketch: THEME_ARTWORK.brewhaus.carafeBottomIllustration,
//       footerSketchPosition: "bottom-right",
//       footerLogo: THEME_ARTWORK.brewhaus.footerLogo,
//       footerLogoPosition: "bottom-left",
//     },
//     layout: {
//       columns: 1,
//       giantMenuHeader: true,
//       sectionDividerText: "OUR SIGNATURE",
//     },
//     styleVariant: "brewhaus-cobalt",
//   },

//   // 4. LITTLE JOY THEME
//   "little-joy-artisan": {
//     id: "little-joy-artisan",
//     name: "Little Joy Artisan",
//     preview: "/menu-themes/little-joy-artisan.png",
//     fontFamilyHeader: "'Bricolage Grotesque', sans-serif",
//     fontFamilyBody: "'Plus Jakarta Sans', sans-serif",
//     fontFamilyPrice: "'Plus Jakarta Sans', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
//     colors: {
//       background: "#FBF7F0",
//       heading: "#0E4E73",
//       text: "#1C3C50",
//       price: "#0E4E73",
//       border: "#0E4E73",
//       subtext: "#59788A",
//       lineDivider: "#DCE5EA",
//       accent: "#76B4CE",
//       seasonalsCardBg: "#0E4E73",
//       seasonalsCardText: "#FFFFFF",
//     },
//     content: {
//       logoTitle: "little joy",
//       hoursLabel: "open daily",
//       hoursLine1: "mon - fri 6:30am - 6:00pm",
//       hoursLine2: "sat & sun 7:00am - 6:00pm",
//       speechBubbleLine1: "I'LL",
//       speechBubbleLine2: "CATCH YA IF U FALL",
//     },
//     sketches: {
//       headerSurferDoodle: THEME_ARTWORK.littleJoy.cloudSurferDoodle,
//       headerSurferDoodlePosition: "top-left-next-to-logo",
//       seasonalsDoodle: THEME_ARTWORK.littleJoy.seasonalsDoodle,
//       seasonalsDoodlePosition: "above-seasonals-card",
//       backgroundWatermark: THEME_ARTWORK.littleJoy.watermarkDoodle,
//       footerCreature: THEME_ARTWORK.littleJoy.wizardCreatureDoodle,
//       footerCreaturePosition: "bottom-right",
//       speechBubble: THEME_ARTWORK.littleJoy.speechBubble,
//       speechBubblePosition: "above-footer-creature",
//     },
//     layout: {
//       columns: 2,
//       specialCardSection: "seasonals",
//       milkChoicesBar: ["oat", "macadamia", "whole", "skim", "breve"],
//     },
//     styleVariant: "little-joy-artisan",
//   },

//   // 5. CALMO THEME
//   "calmo-bistro": {
//     id: "calmo-bistro",
//     name: "Calmo Bistro Blue",
//     preview: "/menu-themes/calmo-bistro.png",
//     fontFamilyHeader: "'Syne', sans-serif",
//     fontFamilyBody: "'Inter', sans-serif",
//     fontFamilyPrice: "'Inter', sans-serif",
//     googleFontsUrl:
//       "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;500;600;700&display=swap",
//     colors: {
//       background: "#FFFFFF",
//       heading: "#0841B5",
//       text: "#1A2E4C",
//       price: "#0841B5",
//       border: "#0841B5",
//       subtext: "#556A88",
//       lineDivider: "#0841B5",
//       accent: "#0841B5",
//     },
//     content: {
//       headerTitle: "MENU",
//       headerScript: "Coffee",
//       subHeaderBanner: "SUSTAINABLE PACKAGING",
//       brewsColumnTitle: "The Brews",
//       othersColumnTitle: "OTHERS",
//       snackSectionTitle: "Snack & Food",
//     },
//     sketches: {
//       sideCheckerBorder: THEME_ARTWORK.calmo.verticalCheckerPattern,
//       headerIcons: THEME_ARTWORK.calmo.headerIcons,
//       headerIconsPosition: "top-right-of-MENU",
//       coffeeBagIcon: THEME_ARTWORK.calmo.coffeeBagIcon,
//       coffeeBagIconPosition: "next-to-snack-food-title",
//       foodTruckScene: THEME_ARTWORK.calmo.vanBistroSceneSketch,
//       truckScenePosition: "bottom-left",
//     },
//     layout: {
//       columns: 2,
//       sideCheckerBorders: true,
//       subHeaderBanner: "SUSTAINABLE PACKAGING",
//     },
//     styleVariant: "calmo-bistro",
//   },
// };

// const LEGACY_MAP = {
//   classic: "theme11",
//   minimal: "theme11",
//   restaurant: "theme11",
//   "classic-minimal": "theme11",
//   elegant: "lavender-elegance",
//   modern: "theme11",
//   cafe: "theme11",
//   "botanical-teal": "theme11",
//   "dark-luxury": "obsidian-gold",
//   premium: "obsidian-gold",
//   lookies: "lookies-pop",
//   bakery: "lookies-pop",
//   "retro-pop-bakery": "lookies-pop",
//   horangi: "horangi-doodle",
//   korean: "horangi-doodle",
//   "korean-doodle-cafe": "horangi-doodle",
//   brewhaus: "brewhaus-cobalt",
//   cobalt: "brewhaus-cobalt",
//   "midnight-cobalt": "brewhaus-cobalt",
//   "little-joy": "little-joy-artisan",
//   artisan: "little-joy-artisan",
//   "artisan-coastal": "little-joy-artisan",
//   calmo: "calmo-bistro",
//   bistro: "calmo-bistro",
//   "bistro-ultramarine": "calmo-bistro",
//   theme15: "theme11",
// };

// export function getNormalizedThemeId(id) {
//   if (!id) return "theme11";
//   if (THEMES[id]) return id;
//   return LEGACY_MAP[id] || "theme11";
// }

// export function getThemeConfig(id) {
//   const normId = getNormalizedThemeId(id);
//   return THEMES[normId] || THEMES["theme11"];
// }



//themes/themeConfig.js

/**
 * ============================================================
 * DIGITAL MENU THEME CONFIGURATION
 * ============================================================
 *
 * Single source of truth for:
 *
 * - Available themes
 * - Theme labels
 * - Theme descriptions
 * - Theme preview colors
 * - Menu CSS classes
 * - Theme normalization
 * - Theme lookup
 *
 * Usage:
 *
 * import {
 *   MENU_THEMES,
 *   getTheme,
 *   getNormalizedThemeId,
 * } from "./themeConfig";
 *
 * ============================================================
 */

/* ============================================================
   DEFAULT THEME
============================================================ */


/**
 * ============================================================
 * DIGITAL MENU THEME CONFIGURATION
 * ============================================================
 */

export const DEFAULT_THEME_ID = "theme11";

export const THEME_IDS = [
  "theme1",
  "theme2",
  "theme3",
  "theme4",
  "theme5",
  "theme6",
  "theme7",
  "theme8",
  "theme9",
  "theme10",
  "theme11",
  "theme12",
];

/* ============================================================
   THEME DEFINITIONS
============================================================ */

export const MENU_THEMES = {
  /* ==========================================================
     1. LOOKIES POP
  ========================================================== */

  theme1: {
    id: "theme1",
    name: "Lookies Pop Bakery",
    description:
      "Playful retro bakery menu with checkerboard accents, bold typography and colorful details.",
    category: "Bakery",
    styleVariant: "lookies-pop",

    preview: {
      background: "#FFFBF2",
      surface: "#FFFFFF",
      primary: "#3643BA",
      secondary: "#67BDB0",
      text: "#2D344B",
      muted: "#636F8A",
      border: "#D9E5DF",
    },

    fontFamilyHeader:
      "'Fredoka', sans-serif",

    fontFamilyBody:
      "'Plus Jakarta Sans', sans-serif",

    fontFamilyPrice:
      "'Plus Jakarta Sans', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",

    colors: {
      background: "#FFFBF2",
      heading: "#3643BA",
      text: "#2D344B",
      price: "#3643BA",
      border: "#3643BA",
      subtext: "#636F8A",
      lineDivider: "#3643BA",
      accent: "#F28C38",
      secondary: "#67BDB0",
    },

    content: {
      headerTitle: "LOOKIES",
      headerSubtitle: "Coffee & Bakery",
      menuLabel: "Our Menu",
      footerBanner:
        "LOCALLY SOURCED & NATURAL INGREDIENTS",
    },

    layout: {
      columns: 2,
      roundedCards: true,
      checkerHeader: true,
      stickerMenu: true,
      playful: true,
    },

    classes: {
      page:
        "bg-[#FFFBF2] text-[#2D344B]",
      surface:
        "bg-white",
      text:
        "text-[#2D344B]",
      muted:
        "text-[#636F8A]",
      heading:
        "text-[#3643BA]",
      accent:
        "text-[#F28C38]",
      accentBg:
        "bg-[#3643BA]",
      border:
        "border-[#D9E5DF]",
      card:
        "bg-white border-2 border-[#DDE5E1] rounded-3xl shadow-sm hover:shadow-xl",
      price:
        "text-[#3643BA]",
    },
  },

  /* ==========================================================
     2. HORANGI DOODLE
  ========================================================== */

  theme2: {
    id: "theme2",
    name: "Horangi Korean Doodle",
    description:
      "Creative Korean cafe style with doodle-inspired details and bold blue typography.",
    category: "Cafe",
    styleVariant: "horangi-doodle",

    preview: {
      background: "#EFECE4",
      surface: "#FFFFFF",
      primary: "#1153C2",
      secondary: "#76B4CE",
      text: "#1D3B62",
      muted: "#5E7594",
      border: "#D1D9E2",
    },

    fontFamilyHeader:
      "'Outfit', sans-serif",

    fontFamilyBody:
      "'Nunito', sans-serif",

    fontFamilyPrice:
      "'Outfit', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Outfit:wght@700;800;900&family=Nunito:wght@400;600;700&display=swap",

    colors: {
      background: "#EFECE4",
      heading: "#1153C2",
      text: "#1D3B62",
      price: "#1153C2",
      border: "#1153C2",
      subtext: "#5E7594",
      lineDivider: "#D1D9E2",
      accent: "#1153C2",
      secondary: "#76B4CE",
    },

    content: {
      logoTitle:
        "HORANGI",
      logoSubtitle:
        "CAFETERÍA",
      menuLabel:
        "MENÚ",
    },

    layout: {
      columns: 2,
      doodleStyle: true,
      roundedCards: false,
      illustratedHeader: true,
    },

    classes: {
      page:
        "bg-[#EFECE4] text-[#1D3B62]",
      surface:
        "bg-white",
      text:
        "text-[#1D3B62]",
      muted:
        "text-[#5E7594]",
      heading:
        "text-[#1153C2]",
      accent:
        "text-[#1153C2]",
      accentBg:
        "bg-[#1153C2]",
      border:
        "border-[#BFCBDD]",
      card:
        "bg-white border-2 border-[#1153C2] rounded-none shadow-none",
      price:
        "text-[#1153C2]",
    },
  },

  /* ==========================================================
     3. BREWHAUS COBALT
  ========================================================== */

  theme3: {
    id: "theme3",
    name: "Brewhaus Cobalt",
    description:
      "Bold editorial coffee theme with giant typography, cobalt backgrounds and pink accents.",
    category: "Coffee",
    styleVariant: "brewhaus-cobalt",

    preview: {
      background: "#1E3B8A",
      surface: "#23449B",
      primary: "#F9A8D4",
      secondary: "#FFFFFF",
      text: "#FFFFFF",
      muted: "#C7D2FE",
      border: "#F9A8D4",
    },

    fontFamilyHeader:
      "'Anton', sans-serif",

    fontFamilyBody:
      "'Space Grotesk', sans-serif",

    fontFamilyPrice:
      "'Space Grotesk', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Anton&family=Pacifico&family=Space+Grotesk:wght@400;500;600;700&display=swap",

    colors: {
      background: "#1E3B8A",
      heading: "#FFF7ED",
      text: "#F8FAFC",
      price: "#F8FAFC",
      border: "#F9A8D4",
      subtext: "#C7D2FE",
      lineDivider: "#3B5BBB",
      accent: "#F9A8D4",
    },

    content: {
      headerLines: [
        "ME",
        "NU",
      ],
      badgeLine1:
        "Best",
      badgeLine2:
        "SELECTIONS",
      signatureDivider:
        "OUR SIGNATURE",
    },

    layout: {
      columns: 1,
      giantMenuHeader: true,
      verticalBadge: true,
      darkPage: true,
    },

    classes: {
      page:
        "bg-[#1E3B8A] text-white",
      surface:
        "bg-[#23449B]",
      text:
        "text-white",
      muted:
        "text-indigo-200",
      heading:
        "text-white",
      accent:
        "text-pink-300",
      accentBg:
        "bg-pink-300",
      border:
        "border-pink-300",
      card:
        "bg-[#23449B] border border-pink-300/40 rounded-none shadow-none",
      price:
        "text-pink-200",
    },
  },

  /* ==========================================================
     4. LITTLE JOY
  ========================================================== */

  theme4: {
    id: "theme4",
    name: "Little Joy Artisan",
    description:
      "Coastal artisan menu with soft blue accents, playful details and premium whitespace.",
    category: "Artisan",
    styleVariant: "little-joy-artisan",

    preview: {
      background: "#FBF7F0",
      surface: "#FFFFFF",
      primary: "#0E4E73",
      secondary: "#76B4CE",
      text: "#1C3C50",
      muted: "#59788A",
      border: "#DCE5EA",
    },

    fontFamilyHeader:
      "'Bricolage Grotesque', sans-serif",

    fontFamilyBody:
      "'Plus Jakarta Sans', sans-serif",

    fontFamilyPrice:
      "'Plus Jakarta Sans', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",

    colors: {
      background: "#FBF7F0",
      heading: "#0E4E73",
      text: "#1C3C50",
      price: "#0E4E73",
      border: "#DCE5EA",
      subtext: "#59788A",
      lineDivider: "#DCE5EA",
      accent: "#76B4CE",
    },

    content: {
      logoTitle:
        "little joy",
      hoursLabel:
        "open daily",
      seasonals:
        "Seasonals",
    },

    layout: {
      columns: 2,
      specialCardSection:
        "seasonals",
      watermark: true,
      coastal: true,
    },

    classes: {
      page:
        "bg-[#FBF7F0] text-[#1C3C50]",
      surface:
        "bg-white",
      text:
        "text-[#1C3C50]",
      muted:
        "text-[#59788A]",
      heading:
        "text-[#0E4E73]",
      accent:
        "text-[#0E4E73]",
      accentBg:
        "bg-[#0E4E73]",
      border:
        "border-[#DCE5EA]",
      card:
        "bg-white border border-[#DCE5EA] rounded-3xl shadow-sm hover:shadow-lg",
      price:
        "text-[#0E4E73]",
    },
  },

  /* ==========================================================
     5. CALMO BISTRO
  ========================================================== */

  theme5: {
    id: "theme5",
    name: "Calmo Bistro Blue",
    description:
      "Contemporary European bistro style with cobalt blue artwork and graphic side accents.",
    category: "Bistro",
    styleVariant: "calmo-bistro",

    preview: {
      background: "#FFFFFF",
      surface: "#FFFFFF",
      primary: "#0841B5",
      secondary: "#E8EEF9",
      text: "#1A2E4C",
      muted: "#556A88",
      border: "#B7C7E8",
    },

    fontFamilyHeader:
      "'Syne', sans-serif",

    fontFamilyBody:
      "'Inter', sans-serif",

    fontFamilyPrice:
      "'Inter', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;500;600;700&display=swap",

    colors: {
      background: "#FFFFFF",
      heading: "#0841B5",
      text: "#1A2E4C",
      price: "#0841B5",
      border: "#0841B5",
      subtext: "#556A88",
      lineDivider: "#0841B5",
      accent: "#0841B5",
    },

    content: {
      headerTitle:
        "MENU",
      headerScript:
        "Coffee",
      subHeaderBanner:
        "SUSTAINABLE PACKAGING",
      brewsColumnTitle:
        "The Brews",
      othersColumnTitle:
        "OTHERS",
      snackSectionTitle:
        "Snack & Food",
    },

    layout: {
      columns: 2,
      sideCheckerBorders: true,
      graphicHeader: true,
      bistro: true,
    },

    classes: {
      page:
        "bg-white text-[#1A2E4C]",
      surface:
        "bg-white",
      text:
        "text-[#1A2E4C]",
      muted:
        "text-[#556A88]",
      heading:
        "text-[#0841B5]",
      accent:
        "text-[#0841B5]",
      accentBg:
        "bg-[#0841B5]",
      border:
        "border-[#B7C7E8]",
      card:
        "bg-white border-2 border-[#0841B5] rounded-2xl shadow-none",
      price:
        "text-[#0841B5]",
    },
  },

  /* ==========================================================
     6. GLASS STUDIO
  ========================================================== */

  theme6: {
    id: "theme6",
    name: "Glass Studio",
    description:
      "Soft glassmorphism menu with floating translucent cards.",
    category: "Modern",
    styleVariant:
      "glass-studio",

    preview: {
      background: "#EEF2FF",
      surface: "#FFFFFF",
      primary: "#6366F1",
      secondary: "#A78BFA",
      text: "#1E1B4B",
      muted: "#6B7280",
      border: "#C7D2FE",
    },

    fontFamilyHeader:
      "'Outfit', sans-serif",

    fontFamilyBody:
      "'Inter', sans-serif",

    fontFamilyPrice:
      "'Outfit', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@500;600;700;800&display=swap",

    colors: {
      background: "#EEF2FF",
      heading: "#312E81",
      text: "#1E1B4B",
      price: "#6366F1",
      border: "#C7D2FE",
      subtext: "#6B7280",
      lineDivider: "#DDD6FE",
      accent: "#6366F1",
    },

    layout: {
      columns: 2,
      glass: true,
    },

    classes: {
      page:
        "bg-gradient-to-br from-indigo-50 via-white to-violet-50 text-slate-900",
      surface:
        "bg-white/70 backdrop-blur-xl",
      text:
        "text-slate-900",
      muted:
        "text-slate-500",
      heading:
        "text-indigo-950",
      accent:
        "text-indigo-600",
      accentBg:
        "bg-indigo-600",
      border:
        "border-white/80",
      card:
        "bg-white/70 backdrop-blur-xl border border-white shadow-lg rounded-3xl",
      price:
        "text-indigo-600",
    },
  },

  /* ==========================================================
     7. EDITORIAL
  ========================================================== */

  theme7: {
    id: "theme7",
    name: "Editorial",
    description:
      "Magazine-style menu with clean typography and sophisticated spacing.",
    category: "Premium",
    styleVariant:
      "editorial",

    preview: {
      background: "#F5F1EA",
      surface: "#FFFDF8",
      primary: "#292524",
      secondary: "#A16207",
      text: "#292524",
      muted: "#78716C",
      border: "#D6D3D1",
    },

    fontFamilyHeader:
      "'Playfair Display', Georgia, serif",

    fontFamilyBody:
      "'Inter', sans-serif",

    fontFamilyPrice:
      "'Inter', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap",

    colors: {
      background: "#F5F1EA",
      heading: "#292524",
      text: "#292524",
      price: "#92400E",
      border: "#D6D3D1",
      subtext: "#78716C",
      lineDivider: "#CFC5B8",
      accent: "#A16207",
    },

    layout: {
      columns: 1,
      editorial: true,
    },

    classes: {
      page:
        "bg-[#F5F1EA] text-stone-900",
      surface:
        "bg-[#FFFDF8]",
      text:
        "text-stone-900",
      muted:
        "text-stone-500",
      heading:
        "text-stone-950",
      accent:
        "text-amber-700",
      accentBg:
        "bg-stone-950",
      border:
        "border-stone-300",
      card:
        "bg-transparent border-b border-stone-300 rounded-none shadow-none",
      price:
        "text-stone-950",
    },
  },

  /* ==========================================================
     8. OBSIDIAN GOLD
  ========================================================== */

  theme8: {
    id: "theme8",
    name: "Obsidian Gold",
    description:
      "Luxury black-and-gold restaurant menu with refined premium details.",
    category: "Luxury",
    styleVariant:
      "obsidian-gold",

    preview: {
      background: "#111111",
      surface: "#1B1B1B",
      primary: "#D4AF37",
      secondary: "#F3E7B3",
      text: "#F5F5F5",
      muted: "#A3A3A3",
      border: "#4A4125",
    },

    fontFamilyHeader:
      "'Cinzel', Georgia, serif",

    fontFamilyBody:
      "'Poppins', sans-serif",

    fontFamilyPrice:
      "'Poppins', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Poppins:wght@400;500;600;700&display=swap",

    colors: {
      background: "#111111",
      heading: "#D4AF37",
      text: "#E6E6E6",
      price: "#D4AF37",
      border: "#4A4125",
      subtext: "#A0A0A0",
      lineDivider: "#3A3528",
      accent: "#D4AF37",
    },

    layout: {
      columns: 2,
      luxury: true,
      darkPage: true,
    },

    classes: {
      page:
        "bg-[#111111] text-[#E6E6E6]",
      surface:
        "bg-[#1B1B1B]",
      text:
        "text-[#E6E6E6]",
      muted:
        "text-[#A0A0A0]",
      heading:
        "text-[#D4AF37]",
      accent:
        "text-[#D4AF37]",
      accentBg:
        "bg-[#D4AF37]",
      border:
        "border-[#4A4125]",
      card:
        "bg-[#171717] border border-[#4A4125] rounded-none shadow-none",
      price:
        "text-[#D4AF37]",
    },
  },

  /* ==========================================================
     9. NORDIC MINIMAL
  ========================================================== */

  theme9: {
    id: "theme9",
    name: "Nordic Minimal",
    description:
      "Ultra-clean Scandinavian-inspired menu with soft neutral surfaces.",
    category: "Minimal",
    styleVariant:
      "nordic-minimal",

    preview: {
      background: "#F4F4F1",
      surface: "#FFFFFF",
      primary: "#374151",
      secondary: "#94A3B8",
      text: "#1F2937",
      muted: "#6B7280",
      border: "#E5E7EB",
    },

    fontFamilyHeader:
      "'DM Sans', sans-serif",

    fontFamilyBody:
      "'Inter', sans-serif",

    fontFamilyPrice:
      "'DM Sans', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap",

    colors: {
      background: "#F4F4F1",
      heading: "#1F2937",
      text: "#374151",
      price: "#374151",
      border: "#E5E7EB",
      subtext: "#6B7280",
      lineDivider: "#E5E7EB",
      accent: "#374151",
    },

    layout: {
      columns: 2,
      minimal: true,
    },

    classes: {
      page:
        "bg-[#F4F4F1] text-slate-800",
      surface:
        "bg-white",
      text:
        "text-slate-800",
      muted:
        "text-slate-500",
      heading:
        "text-slate-900",
      accent:
        "text-slate-700",
      accentBg:
        "bg-slate-800",
      border:
        "border-slate-200",
      card:
        "bg-white border border-slate-200 rounded-xl shadow-none",
      price:
        "text-slate-900",
    },
  },

  /* ==========================================================
     10. MODERN GRADIENT
  ========================================================== */

  theme10: {
    id: "theme10",
    name: "Modern Gradient",
    description:
      "Contemporary gradient-based menu for modern cafes and youthful brands.",
    category: "Modern",
    styleVariant:
      "modern-gradient",

    preview: {
      background: "#F5F3FF",
      surface: "#FFFFFF",
      primary: "#7C3AED",
      secondary: "#EC4899",
      text: "#312E81",
      muted: "#6B7280",
      border: "#DDD6FE",
    },

    fontFamilyHeader:
      "'Outfit', sans-serif",

    fontFamilyBody:
      "'Inter', sans-serif",

    fontFamilyPrice:
      "'Outfit', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@600;700;800&display=swap",

    colors: {
      background: "#F5F3FF",
      heading: "#312E81",
      text: "#312E81",
      price: "#7C3AED",
      border: "#DDD6FE",
      subtext: "#6B7280",
      lineDivider: "#DDD6FE",
      accent: "#7C3AED",
    },

    layout: {
      columns: 2,
      gradient: true,
    },

    classes: {
      page:
        "bg-gradient-to-br from-violet-50 via-white to-pink-50 text-slate-900",
      surface:
        "bg-white",
      text:
        "text-slate-900",
      muted:
        "text-slate-500",
      heading:
        "text-violet-950",
      accent:
        "text-violet-600",
      accentBg:
        "bg-gradient-to-r from-violet-600 to-pink-500",
      border:
        "border-violet-100",
      card:
        "bg-white border border-violet-100 rounded-3xl shadow-sm hover:shadow-xl",
      price:
        "text-violet-600",
    },
  },

  /* ==========================================================
     11. EXECUTIVE
  ========================================================== */

  theme11: {
    id: "theme11",
    name: "Executive",
    description:
      "High-end restaurant menu with disciplined spacing and sophisticated neutral styling.",
    category: "Premium",
    styleVariant:
      "executive",

    preview: {
      background: "#F8FAFC",
      surface: "#FFFFFF",
      primary: "#0F172A",
      secondary: "#475569",
      text: "#0F172A",
      muted: "#64748B",
      border: "#E2E8F0",
    },

    fontFamilyHeader:
      "'Manrope', sans-serif",

    fontFamilyBody:
      "'Inter', sans-serif",

    fontFamilyPrice:
      "'Manrope', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap",

    colors: {
      background: "#F8FAFC",
      heading: "#0F172A",
      text: "#1E293B",
      price: "#0F172A",
      border: "#E2E8F0",
      subtext: "#64748B",
      lineDivider: "#CBD5E1",
      accent: "#0F172A",
    },

    layout: {
      columns: 1,
      executive: true,
    },

    classes: {
      page:
        "bg-[#F8FAFC] text-slate-900",
      surface:
        "bg-white",
      text:
        "text-slate-900",
      muted:
        "text-slate-500",
      heading:
        "text-slate-950",
      accent:
        "text-slate-900",
      accentBg:
        "bg-slate-950",
      border:
        "border-slate-200",
      card:
        "bg-white border border-slate-200 rounded-lg shadow-sm",
      price:
        "text-slate-950",
    },
  },

  /* ==========================================================
     12. NEON FOOD
  ========================================================== */

  theme12: {
    id: "theme12",
    name: "Neon Food",
    description:
      "Bold dark digital menu with electric green accents and contemporary card styling.",
    category: "Modern",
    styleVariant:
      "neon-food",

    preview: {
      background: "#090909",
      surface: "#151515",
      primary: "#A3E635",
      secondary: "#22C55E",
      text: "#FAFAFA",
      muted: "#A1A1AA",
      border: "#27272A",
    },

    fontFamilyHeader:
      "'Space Grotesk', sans-serif",

    fontFamilyBody:
      "'Inter', sans-serif",

    fontFamilyPrice:
      "'Space Grotesk', sans-serif",

    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap",

    colors: {
      background: "#090909",
      heading: "#A3E635",
      text: "#FAFAFA",
      price: "#A3E635",
      border: "#27272A",
      subtext: "#A1A1AA",
      lineDivider: "#27272A",
      accent: "#A3E635",
    },

    layout: {
      columns: 2,
      neon: true,
      darkPage: true,
    },

    classes: {
      page:
        "bg-[#090909] text-white",
      surface:
        "bg-[#151515]",
      text:
        "text-white",
      muted:
        "text-zinc-400",
      heading:
        "text-lime-400",
      accent:
        "text-lime-400",
      accentBg:
        "bg-lime-500",
      border:
        "border-zinc-800",
      card:
        "bg-[#151515] border border-zinc-800 rounded-2xl shadow-lg hover:border-lime-500/50",
      price:
        "text-lime-400",
    },
  },
};

/* ============================================================
   ALIASES
============================================================ */

export const themes =
  MENU_THEMES;

export const menuThemes =
  MENU_THEMES;

export const themeConfig =
  MENU_THEMES;

/* ============================================================
   GET THEME
============================================================ */

export function getTheme(
  themeId,
) {
  const normalized =
    getNormalizedThemeId(
      themeId,
    );

  return (
    MENU_THEMES[
      normalized
    ] ||
    MENU_THEMES[
      DEFAULT_THEME_ID
    ]
  );
}

/* ============================================================
   GET THEME CLASSES
============================================================ */

export function getThemeClasses(
  themeId,
) {
  return getTheme(
    themeId,
  ).classes;
}

/* ============================================================
   GET THEME PREVIEW
============================================================ */

export function getThemePreview(
  themeId,
) {
  return getTheme(
    themeId,
  ).preview;
}

/* ============================================================
   GET THEME NAME
============================================================ */

export function getThemeName(
  themeId,
) {
  return getTheme(
    themeId,
  ).name;
}

/* ============================================================
   GET ALL THEMES
============================================================ */

export function getAllThemes() {
  return Object.values(
    MENU_THEMES,
  );
}

/* ============================================================
   NORMALIZE THEME ID
============================================================ */

export function getNormalizedThemeId(
  themeId,
) {
  if (
    themeId === null ||
    themeId === undefined ||
    themeId === ""
  ) {
    return DEFAULT_THEME_ID;
  }

  const value = String(
    themeId,
  )
    .trim()
    .toLowerCase();

  if (
    MENU_THEMES[value]
  ) {
    return value;
  }

  if (
    /^\d+$/.test(value)
  ) {
    const candidate =
      `theme${Number(
        value,
      )}`;

    if (
      MENU_THEMES[
        candidate
      ]
    ) {
      return candidate;
    }
  }

  const themeMatch =
    value.match(
      /^theme[\s_-]*(\d+)$/,
    );

  if (
    themeMatch
  ) {
    const candidate =
      `theme${themeMatch[1]}`;

    if (
      MENU_THEMES[
        candidate
      ]
    ) {
      return candidate;
    }
  }

  const normalizedName =
    value
      .replace(
        /[_-]+/g,
        " ",
      )
      .replace(
        /\s+/g,
        " ",
      )
      .trim();

  const matchingTheme =
    Object.values(
      MENU_THEMES,
    ).find(
      (theme) =>
        theme.name
          .toLowerCase() ===
        normalizedName,
    );

  if (
    matchingTheme
  ) {
    return matchingTheme.id;
  }

  return DEFAULT_THEME_ID;
}

/* ============================================================
   VALIDATION
============================================================ */

export function isValidTheme(
  themeId,
) {
  const normalized =
    getNormalizedThemeId(
      themeId,
    );

  return Boolean(
    MENU_THEMES[
      normalized
    ],
  );
}

/* ============================================================
   THEME OPTIONS
============================================================ */

export const THEME_OPTIONS =
  Object.values(
    MENU_THEMES,
  ).map(
    (theme) => ({
      id: theme.id,
      name: theme.name,
      description:
        theme.description,
      category:
        theme.category,
      preview:
        theme.preview,
    }),
  );

/* ============================================================
   COLOR HELPERS
============================================================ */

export function getThemePrimaryColor(
  themeId,
) {
  return getTheme(
    themeId,
  ).preview.primary;
}

export function getThemeBackgroundColor(
  themeId,
) {
  return getTheme(
    themeId,
  ).preview.background;
}

export function getThemeSurfaceColor(
  themeId,
) {
  return getTheme(
    themeId,
  ).preview.surface;
}

export function getThemeTextColor(
  themeId,
) {
  return getTheme(
    themeId,
  ).preview.text;
}

/* ============================================================
   BACKWARD COMPATIBILITY
============================================================ */

export const THEMES =
  MENU_THEMES;

export const AVAILABLE_THEMES =
  THEME_OPTIONS;

export default MENU_THEMES;