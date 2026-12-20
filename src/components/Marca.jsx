// Motivos sacados del logo, en línea fina. Son dibujo: no dicen nada que no esté en el texto.

// Los tres arcos que sostienen al perro: círculos de igual radio, apenas corridos
export const Arcos = ({ className = '' }) => (
  <svg className={`arcos ${className}`} viewBox="180 440 676 366" fill="none" aria-hidden="true">
    <path d="M210 650A402 402 0 0 0 812 447M194 671A400 400 0 0 0 829 457M182 687A402 402 0 0 0 852 464" />
  </svg>
)

// Los mismos arcos, tendidos a lo ancho, en lugar de una línea recta
export const Separador = () => (
  <svg className="arcos separador" viewBox="0 0 1000 30" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <path d="M0 1Q490 27 1000 1M0 7Q505 35 1000 7M0 13Q520 43 1000 13" />
  </svg>
)

// La cabeza del perro, como marca de agua
export const Silueta = () => (
  <svg className="silueta" viewBox="0 0 436 552" aria-hidden="true">
    <path d="M214 7L219 8L224 16L348 227L368 255L374 260L382 271L397 297L423 329L427 335L426 344L419 358L398 395L375 426L350 455L321 482L292 505L257 527L222 544L218 542L212 522L200 454L188 393L190 386L228 336L252 296L266 266L270 252L270 247L268 244L256 240L253 237L249 232L248 222L249 140L248 137L242 134L232 123L229 123L227 126L229 177L233 191L231 207L228 218L222 229L214 239L194 259L169 278L164 276L160 255L156 251L98 251L94 250L80 242L52 237L12 193L8 187L14 175L26 170L124 145L126 143L136 130L152 115L165 109L183 103L185 99L186 86L186 51L189 20L192 18L196 20L208 52L210 53L211 50L211 11ZM194 33L192 37L193 46L203 73L206 75L208 75L209 71L196 34ZM201 107L183 109L165 113L151 122L138 136L139 137L141 137L166 122L171 123L182 139L194 149L203 156L209 155L211 151L211 111L209 108ZM110 164L106 167L106 171L125 194L130 198L169 216L191 251L194 252L196 250L210 237L218 226L224 215L228 197L227 191L222 188L215 181L205 180L177 182L152 182ZM34 171L22 175L17 180L16 183L18 184L27 186L37 185L43 181L44 176L42 173L39 171Z" />
  </svg>
)

// Los arcos como suelo del perro en la portada. Mismo encuadre que la foto de 1280×853, para que siempre pasen bajo la pata
export const ArcosSuelo = () => (
  <svg className="arcos" viewBox="0 0 1280 853" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    <path d="M-280 73A900 900 0 0 0 1480 73M-258 164A900 900 0 0 0 1502 164M-226 248A900 900 0 0 0 1534 248" />
  </svg>
)
