import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { ExplicacaoComponent } from './components/explicacao/explicacao.component';
import { ComoFuncionaComponent } from './components/como-funciona/como-funciona.component';
import { EncontroComponent } from './components/encontro/encontro.component';
import { SobreComponent } from './components/sobre/sobre.component';
import { DepoimentoComponent } from './components/depoimento/depoimento.component';
import { FaqComponent } from './components/faq/faq.component';
import { CtaComponent } from './components/cta/cta.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { ScrollTopComponent } from './components/scroll-top/scroll-top.component';
import { HexBgComponent } from './components/hex-bg/hex-bg.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent, HeroComponent, ExplicacaoComponent, EncontroComponent,
    ComoFuncionaComponent, SobreComponent, DepoimentoComponent, FaqComponent,
    CtaComponent, FooterComponent, ScrollTopComponent, HexBgComponent,
  ],
  styles: [`
    .divisor { height:1px; background:linear-gradient(to right,transparent,#272727 30%,#272727 70%,transparent); margin:0 5vw; }
  `],
  template: `
    <app-header></app-header>

    <div class="sec-dark" id="hero">
      <app-hero></app-hero>
    </div>
    <div class="divisor"></div>
    
    <div class="sec-quase" id="explicacao">
      <app-hex-bg side="left" [opacity]="0.07"></app-hex-bg>
      <app-explicacao></app-explicacao>
    </div>
    <div class="divisor"></div>
   

    <div class="sec-carbon" id="como-funciona">
      <app-hex-bg side="right" [opacity]="0.10"></app-hex-bg>
      <app-como-funciona></app-como-funciona>
    </div>
    <div class="divisor"></div>

    <div class="sec-quase" id="encontro">
      <app-hex-bg side="left" [opacity]="0.07"></app-hex-bg>
      <app-encontro></app-encontro>
    </div>
    <div class="divisor"></div>


    <div class="sec-gold" id="sobre">
      <app-hex-bg side="left" [opacity]="0.18"></app-hex-bg>
      <app-sobre></app-sobre>
    </div>
    <div class="divisor"></div>
   

    <div class="sec-dark" id="cta">
      <app-hex-bg side="left" [opacity]="0.09"></app-hex-bg>
      <app-cta></app-cta>
    </div>
   <div class="sec-carbon" id="depoimento">
      <app-hex-bg side="left" [opacity]="0.07"></app-hex-bg>
      <app-depoimento></app-depoimento>
    </div>
    <div class="divisor"></div>

    <div class="sec-carbon" id="faq">
      <app-hex-bg side="right" [opacity]="0.06"></app-hex-bg>
      <app-faq></app-faq>
    </div>
    <div class="divisor"></div>

    <app-footer></app-footer>
    <app-scroll-top></app-scroll-top>
  `,
})
export class AppComponent {}
