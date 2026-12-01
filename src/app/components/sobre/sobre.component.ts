import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-sobre',
  standalone: true,
  templateUrl: './sobre.component.html',
  styleUrl: './sobre.component.scss',
})
export class SobreComponent implements AfterViewInit {
  
  constructor(private el: ElementRef, private sr: ScrollRevealService) {}
  ngAfterViewInit() { this.sr.observeAll(this.el.nativeElement); }
}
