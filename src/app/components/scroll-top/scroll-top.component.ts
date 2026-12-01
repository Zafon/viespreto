import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scroll-top',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button class="scroll-top" [class.visible]="visible" (click)="scrollToTop()" aria-label="Voltar ao topo">
      <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path d="M12 19V5M5 12l7-7 7 7"/>
      </svg>
    </button>
  `,
  styles: [`
    .scroll-top {
      position: fixed; bottom: 36px; right: 36px; z-index: 999;
      width: 48px; height: 48px; background: var(--dourado); color: #fff;
      border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      clip-path: var(--cut-md);
      transition: background 0.25s, transform 0.25s, opacity 0.35s;
      opacity: 0; transform: translateY(16px); pointer-events: none;
      &.visible { opacity: 1; transform: translateY(0); pointer-events: all; }
      &:hover   { background: var(--amarelo); transform: translateY(-3px); }
    }
  `],
})
export class ScrollTopComponent {
  visible = false;
  @HostListener('window:scroll') onScroll() { this.visible = window.scrollY > 400; }
  scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
}
