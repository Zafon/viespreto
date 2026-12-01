import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hex-bg',
  standalone: true,
  template: `
    <div class="hex-wrap" [class.left]="side==='left'" [class.right]="side==='right'" [style.opacity]="opacity">
      <svg viewBox="0 0 420 600" fill="none" xmlns="http://www.w3.org/2000/svg" class="hex-svg">
        <g stroke="#b6860d" stroke-width="1">
          <polygon points="310,18 340,10 360,28 350,52 320,60 300,42" />
          <polygon points="350,18 380,10 400,28 390,52 360,60 340,42" />
          <polygon points="270,72 300,64 320,82 310,106 280,114 260,96" />
          <polygon points="310,72 340,64 360,82 350,106 320,114 300,96" />
          <polygon points="350,72 380,64 400,82 390,106 360,114 340,96" />
          <polygon points="230,126 260,118 280,136 270,160 240,168 220,150" />
          <polygon points="270,126 300,118 320,136 310,160 280,168 260,150" />
          <polygon points="310,126 340,118 360,136 350,160 320,168 300,150" />
          <polygon points="350,126 380,118 400,136 390,160 360,168 340,150" />
          <polygon points="190,180 220,172 240,190 230,214 200,222 180,204" />
          <polygon points="230,180 260,172 280,190 270,214 240,222 220,204" />
          <polygon points="270,180 300,172 320,190 310,214 280,222 260,204" />
          <polygon points="310,180 340,172 360,190 350,214 320,222 300,204" />
          <polygon points="350,180 380,172 400,190 390,214 360,222 340,204" />
          <polygon points="150,234 180,226 200,244 190,268 160,276 140,258" />
          <polygon points="190,234 220,226 240,244 230,268 200,276 180,258" />
          <polygon points="230,234 260,226 280,244 270,268 240,276 220,258" />
          <polygon points="270,234 300,226 320,244 310,268 280,276 260,258" />
          <polygon points="310,234 340,226 360,244 350,268 320,276 300,258" />
          <polygon points="350,234 380,226 400,244 390,268 360,276 340,258" />
          <polygon points="110,288 140,280 160,298 150,322 120,330 100,312" />
          <polygon points="150,288 180,280 200,298 190,322 160,330 140,312" />
          <polygon points="190,288 220,280 240,298 230,322 200,330 180,312" />
          <polygon points="230,288 260,280 280,298 270,322 240,330 220,312" />
          <polygon points="270,288 300,280 320,298 310,322 280,330 260,312" />
          <polygon points="310,288 340,280 360,298 350,322 320,330 300,312" />
          <polygon points="350,288 380,280 400,298 390,322 360,330 340,312" />
          <polygon points="70,342 100,334 120,352 110,376 80,384 60,366" />
          <polygon points="110,342 140,334 160,352 150,376 120,384 100,366" />
          <polygon points="150,342 180,334 200,352 190,376 160,384 140,366" />
          <polygon points="190,342 220,334 240,352 230,376 200,384 180,366" />
          <polygon points="230,342 260,334 280,352 270,376 240,384 220,366" />
          <polygon points="270,342 300,334 320,352 310,376 280,384 260,366" />
          <polygon points="310,342 340,334 360,352 350,376 320,384 300,366" />
          <polygon points="350,342 380,334 400,352 390,376 360,384 340,366" />
          <polygon points="30,396 60,388 80,406 70,430 40,438 20,420" />
          <polygon points="70,396 100,388 120,406 110,430 80,438 60,420" />
          <polygon points="110,396 140,388 160,406 150,430 120,438 100,420" />
          <polygon points="150,396 180,388 200,406 190,430 160,438 140,420" />
          <polygon points="190,396 220,388 240,406 230,430 200,438 180,420" />
          <polygon points="230,396 260,388 280,406 270,430 240,438 220,420" />
          <polygon points="270,396 300,388 320,406 310,430 280,438 260,420" />
          <polygon points="310,396 340,388 360,406 350,430 320,438 300,420" />
          <polygon points="350,396 380,388 400,406 390,430 360,438 340,420" />
          <circle cx="310" cy="18"  r="2.5" fill="#b6860d"/>
          <circle cx="340" cy="10"  r="2.5" fill="#b6860d"/>
          <circle cx="360" cy="28"  r="2.5" fill="#b6860d"/>
          <circle cx="380" cy="10"  r="2.5" fill="#b6860d"/>
          <circle cx="400" cy="28"  r="2.5" fill="#b6860d"/>
          <circle cx="270" cy="72"  r="2.5" fill="#b6860d"/>
          <circle cx="310" cy="72"  r="2.5" fill="#b6860d"/>
          <circle cx="350" cy="72"  r="2.5" fill="#b6860d"/>
          <circle cx="190" cy="180" r="2.5" fill="#b6860d"/>
          <circle cx="150" cy="234" r="2.5" fill="#b6860d"/>
          <circle cx="110" cy="288" r="2.5" fill="#b6860d"/>
          <circle cx="70"  cy="342" r="2.5" fill="#b6860d"/>
          <circle cx="30"  cy="396" r="2.5" fill="#b6860d"/>
        </g>
      </svg>
    </div>
  `,
  styles: [`
    .hex-wrap {
      position: absolute; top: 0; bottom: 0; width: 420px;
      pointer-events: none; overflow: hidden; z-index: 0;
      &.right { right: -50px; }
      &.left  { left: -50px; transform: scaleX(-1); }
    }
    .hex-svg { width: 100%; height: 100%; animation: hexFloat 14s ease-in-out infinite; }
    @media (max-width: 900px) { .hex-wrap { width: 240px; opacity: 0.5 !important; } }
    @media (max-width: 480px) { .hex-wrap { display: none; } }
  `],
})
export class HexBgComponent {
  @Input() side: 'left' | 'right' = 'right';
  @Input() opacity = 0.15;
}
