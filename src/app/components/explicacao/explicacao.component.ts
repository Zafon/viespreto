import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-explicacao',
  standalone: true,
  imports: [CommonModule],
 templateUrl: './explicacao.component.html',
  styleUrl: './explicacao.component.scss',
})
export class ExplicacaoComponent implements AfterViewInit {
 
  constructor(private el: ElementRef, private sr: ScrollRevealService) {}
  ngAfterViewInit() { this.sr.observeAll(this.el.nativeElement); }
}
