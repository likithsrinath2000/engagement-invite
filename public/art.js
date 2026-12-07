function definitions(id) {
  return `
    <defs>
      <g id="${id}-sprig" fill="none" stroke="currentColor" stroke-width="1.1">
        <path d="M0 130C13 88 34 47 67 0"/>
        <path d="M12 98C-9 85-13 68-10 56 10 64 18 80 12 98ZM25 72C10 57 11 39 15 29 32 41 36 57 25 72ZM40 45C29 27 35 13 43 4 55 19 54 34 40 45ZM21 83C45 84 58 74 61 61 40 57 26 65 21 83ZM36 54C59 53 73 42 73 29 52 28 40 39 36 54ZM53 26C72 21 82 10 80-3 62 1 54 12 53 26Z" fill="currentColor" fill-opacity=".12"/>
      </g>
      <g id="${id}-flower">
        <g fill="var(--flower-petals, #e1b5a5)" fill-opacity=".72" stroke="var(--flower-outline, #b37b6b)" stroke-opacity=".35" stroke-width=".7">
          <ellipse cy="-16" rx="12" ry="22"/><ellipse cy="-16" rx="12" ry="22" transform="rotate(60)"/>
          <ellipse cy="-16" rx="12" ry="22" transform="rotate(120)"/><ellipse cy="-16" rx="12" ry="22" transform="rotate(180)"/>
          <ellipse cy="-16" rx="12" ry="22" transform="rotate(240)"/><ellipse cy="-16" rx="12" ry="22" transform="rotate(300)"/>
        </g>
        <g fill="var(--flower-inner, #f3e5cc)" fill-opacity=".85">
          <ellipse cy="-8" rx="7" ry="12"/><ellipse cy="-8" rx="7" ry="12" transform="rotate(72)"/>
          <ellipse cy="-8" rx="7" ry="12" transform="rotate(144)"/><ellipse cy="-8" rx="7" ry="12" transform="rotate(216)"/>
          <ellipse cy="-8" rx="7" ry="12" transform="rotate(288)"/>
        </g>
        <circle r="5" fill="#ad8c4c"/><circle r="2" fill="#725d32"/>
      </g>
      <g id="${id}-star" fill="none" stroke="currentColor" stroke-width=".8">
        <path d="M0-12C1-3 3-1 12 0 3 1 1 3 0 12-1 3-3 1-12 0-3-1-1-3 0-12Z"/>
        <circle r="2" fill="currentColor"/>
      </g>
    </defs>`;
}

function gardenCorner(id) {
  return `<g color="var(--foliage, #6e805f)">
    <use href="#${id}-sprig" transform="translate(21 130) rotate(-26) scale(1.05)"/>
    <use href="#${id}-sprig" transform="translate(26 64) rotate(49) scale(.95)"/>
    <use href="#${id}-sprig" transform="translate(89 20) rotate(78) scale(.75)"/>
    <use href="#${id}-sprig" transform="translate(9 208) rotate(-49) scale(.95)"/>
  </g>
  <g color="var(--foliage-soft, #9b9d72)" opacity=".65">
    <use href="#${id}-sprig" transform="translate(11 65) rotate(-35) scale(.7)"/>
    <use href="#${id}-sprig" transform="translate(80 1) rotate(110) scale(.85)"/>
  </g>
  <use href="#${id}-flower" transform="translate(57 67) rotate(18) scale(1.15)"/>
  <use href="#${id}-flower" transform="translate(113 30) rotate(-15) scale(.72)"/>
  <use href="#${id}-flower" transform="translate(20 128) rotate(45) scale(.6)"/>
  <g fill="#b99c61" opacity=".6">
    <circle cx="162" cy="57" r="1.6"/><circle cx="42" cy="200" r="1.5"/><circle cx="186" cy="29" r="1"/>
  </g>`;
}

export function artwork(theme, id = theme, proportionalFlorals = false) {
  const defs = definitions(id);
  if (theme === "traditional") {
    return `<svg viewBox="0 0 600 800" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" fill="none">
      ${defs}
      <g stroke="currentColor">
        <path d="M35 770V224C35 155 79 132 133 119 133 83 178 63 221 66 242 35 275 21 300 15 325 21 358 35 379 66 422 63 467 83 467 119 521 132 565 155 565 224V770" stroke-width="1.5"/>
        <path d="M47 770V229C47 168 86 143 145 130 145 98 184 75 228 79 250 49 277 37 300 30 323 37 350 49 372 79 416 75 455 98 455 130 514 143 553 168 553 229V770" stroke-width=".6"/>
        <path d="M61 770V236C61 183 97 158 157 143 158 112 192 92 235 95 254 70 279 55 300 47 321 55 346 70 365 95 408 92 442 112 443 143 503 158 539 183 539 236V770" stroke-width=".7" stroke-dasharray="2 5"/>
        <path d="M69 771h462M27 773h546M27 782h546" stroke-width="1"/>
        <path d="M78 739V244M93 739V244M507 739V244M522 739V244" stroke-width=".7" opacity=".55"/>
        <path d="M69 244h33v13H69zM498 244h33v13h-33zM69 726h33v13H69zM498 726h33v13h-33z" stroke-width=".8"/>
        <path d="M165 92c30 17 54 24 83 17M435 92c-30 17-54 24-83 17M105 145c15 32 31 44 59 50M495 145c-15 32-31 44-59 50" stroke-dasharray="2 4"/>
      </g>
      <g fill="currentColor" opacity=".6">
        <circle cx="300" cy="14" r="3"/><circle cx="221" cy="65" r="2"/><circle cx="379" cy="65" r="2"/>
        <path d="m85 206 4 8-4 8-4-8zM515 206l4 8-4 8-4-8z"/>
      </g>
      <use href="#${id}-star" x="300" y="106" transform="translate(0 0)"/>
      <g color="#786f48">
        <use href="#${id}-sprig" transform="translate(15 624) rotate(-23) scale(.8)"/>
        <use href="#${id}-sprig" transform="translate(585 624) scale(-.8 .8) rotate(-23)"/>
        <use href="#${id}-sprig" transform="translate(47 694) rotate(26) scale(.65)"/>
        <use href="#${id}-sprig" transform="translate(553 694) scale(-.65 .65) rotate(26)"/>
      </g>
      <use href="#${id}-flower" transform="translate(48 743) scale(.72)"/>
      <use href="#${id}-flower" transform="translate(78 769) scale(.48)"/>
      <use href="#${id}-flower" transform="translate(552 743) scale(.72)"/>
      <use href="#${id}-flower" transform="translate(522 769) scale(.48)"/>
    </svg>`;
  }
  if (theme === "royal") {
    return `<svg viewBox="0 0 600 800" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" fill="none">
      ${defs}
      <g stroke="currentColor">
        <path d="M40 777V275C40 143 187 133 300 24 413 133 560 143 560 275V777Z" stroke-width="1.2"/>
        <path d="M51 766V276C51 152 193 145 300 40 407 145 549 152 549 276V766Z" stroke-width=".5"/>
        <path d="M64 752V279C64 165 205 156 300 58 395 156 536 165 536 279V752Z" stroke-width=".6" stroke-dasharray="1 5"/>
        <path d="M22 150V22h128M450 22h128v128M22 650v128h128M450 778h128V650" stroke-width=".7"/>
        <path d="m22 22 38 38H22m38 0V22M578 22l-38 38h38m-38 0V22M22 778l38-38H22m38 0v38M578 778l-38-38h38m-38 0v38" stroke-width=".6"/>
      </g>
      <g opacity=".7">
        <use href="#${id}-star" x="300" y="120"/>
        <use href="#${id}-star" x="111" y="189" transform="translate(22 38) scale(.8)"/>
        <use href="#${id}-star" x="489" y="189" transform="translate(98 38) scale(.8)"/>
        <use href="#${id}-star" x="84" y="480" transform="translate(34 192) scale(.6)"/>
        <use href="#${id}-star" x="516" y="480" transform="translate(206 192) scale(.6)"/>
      </g>
      <g stroke="currentColor" stroke-width=".7" opacity=".45">
        <path d="M82 734c4-111-21-170-66-227 46 20 85 61 84 117 17-64 8-109-3-151 33 33 45 93 23 151 36-49 64-72 89-79-14 40-48 80-81 101 41-18 83-18 107-8-28 25-71 39-108 34 35 8 64 33 72 56-46 2-70-17-88-42"/>
        <path d="M518 734c-4-111 21-170 66-227-46 20-85 61-84 117-17-64-8-109 3-151-33 33-45 93-23 151-36-49-64-72-89-79 14 40 48 80 81 101-41-18-83-18-107-8 28 25 71 39 108 34-35 8-64 33-72 56 46 2 70-17 88-42"/>
      </g>
      <path d="m300 710 6 10-6 10-6-10z" fill="currentColor"/>
      <path d="M210 720h64m52 0h64" stroke="currentColor" stroke-width=".6"/>
    </svg>`;
  }
  const frame = `<path d="M90 750V235C90 143 184 65 300 65s210 78 210 170v515" stroke="currentColor" stroke-width=".7" opacity=".28"/>
    <path d="M101 748V237c0-86 89-161 199-161s199 75 199 161v511" stroke="currentColor" stroke-width=".5" stroke-dasharray="2 5" opacity=".3"/>`;
  if (proportionalFlorals) {
    return `<svg class="hero-frame" viewBox="0 0 600 800" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" fill="none">${frame}</svg>
      <svg class="hero-florals hero-florals-top" viewBox="-80 -80 360 460" xmlns="http://www.w3.org/2000/svg" fill="none">${definitions(`${id}-top`)}${gardenCorner(`${id}-top`)}</svg>
      <svg class="hero-florals hero-florals-bottom" viewBox="320 420 360 460" xmlns="http://www.w3.org/2000/svg" fill="none">${definitions(`${id}-bottom`)}<g transform="rotate(180 300 400)">${gardenCorner(`${id}-bottom`)}</g></svg>`;
  }
  return `<svg viewBox="0 0 600 800" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" fill="none">
    ${defs}${frame}${gardenCorner(id)}
    <g transform="rotate(180 300 400)">${gardenCorner(id)}</g>
  </svg>`;
}
