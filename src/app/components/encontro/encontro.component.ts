import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-encontro',
  standalone: true,
  imports: [CommonModule],
 templateUrl: './encontro.component.html',
  styleUrl: './encontro.component.scss',
})
export class EncontroComponent implements AfterViewInit {
 
  constructor(private el: ElementRef, private sr: ScrollRevealService) {}
  ngAfterViewInit() { this.sr.observeAll(this.el.nativeElement); }
}
