import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-depoimento',
  standalone: true,
  imports: [CommonModule],
 templateUrl: './depoimento.component.html',
  styleUrl: './depoimento.component.scss',
})
export class DepoimentoComponent implements AfterViewInit {
 
 depoimentos = [
    {
      
      nome: 'Cliente 01',
      identificacao: 'Cliente do Método VIES',
      texto: 'Hoje consigo olhar para o meu dinheiro com muito mais clareza. Antes eu sabia o que precisava fazer, mas não conseguia manter.'
    },
    {
     
      nome: 'Cliente 02',
      identificacao: 'Cliente do Método VIES',
      texto: 'Aprendi a organizar minhas prioridades sem sentir que precisava abrir mão de tudo. As mudanças foram acontecendo aos poucos.'
    },
    {
      
      nome: 'Cliente 03',
      identificacao: 'Cliente do Método VIES',
      texto: 'Foi diferente de simplesmente fazer uma planilha. Consegui entender meus hábitos e transformar o planejamento em algo real.'
    }
  ];

  constructor(private el: ElementRef, private sr: ScrollRevealService) {}
  ngAfterViewInit() { this.sr.observeAll(this.el.nativeElement); }
}
