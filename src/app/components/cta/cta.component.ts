import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-cta',
  standalone: true,
  templateUrl: './cta.component.html',
  styleUrl: './cta.component.scss',
})
export class CtaComponent implements AfterViewInit {
  constructor(private el: ElementRef, private sr: ScrollRevealService) {}
  ngAfterViewInit() { this.sr.observeAll(this.el.nativeElement); }
}
