import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-como-funciona',
  standalone: true,
  templateUrl: './como-funciona.component.html',
  styleUrl: './como-funciona.component.scss',
})  
export class ComoFuncionaComponent implements AfterViewInit {
  beneficios = [
    { icon: '1', titulo: 'O Norte',      desc: 'Pra onde você quer ir, antes de mexer em qualquer número. Seus valores, seus objetivos com prazo e preço, e como você reage quando o dinheiro oscila.' },
    { icon: '2', titulo: 'O Presente',   desc: 'Fazer sobrar dinheiro sem cortar o que dá sentido à sua vida. Revisão das assinaturas ao vivo, com o app do banco aberto, e o que sobrar já sai com destino automático.' },
    { icon: '3', titulo: 'O Passado',  desc: 'Tudo que você deve na mesa. Separar dívida cara de dívida normal, entender de onde veio cada uma e definir a ordem pra quitar.' },
    { icon: '4', titulo: 'O Muro',              desc: 'A reserva no tamanho da sua vida, não numa regra de bolso. Dividida em degraus e rodando sozinha, no dia seguinte ao salário cair.' },
    { icon: '5', titulo: 'Investir',         desc: 'Cada objetivo com um valor por mês, a aposentadoria virando número e regras escritas pra você parar de decidir no impulso ou na dica do grupo.' },
    { icon: '6', titulo: 'Alta e Revisão',   desc: 'Check-in em 15 dias para avaliar a execução e ajustar o que for necessário.' },
  ];

  constructor(private el: ElementRef, private sr: ScrollRevealService) {}
  ngAfterViewInit() { this.sr.observeAll(this.el.nativeElement); }
}


