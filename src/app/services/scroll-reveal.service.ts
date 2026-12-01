import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollRevealService {
  observe(elements: NodeListOf<Element> | Element[]): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 100);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach(el => observer.observe(el));
  }

  observeAll(host: Element): void {
    const selectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-up, .gold-underline, .section-line-in';
    this.observe(host.querySelectorAll(selectors));
  }
}
