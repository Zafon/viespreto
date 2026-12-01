import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

interface FaqItem { question: string; answer: string; open: boolean; }

@Component({
  selector: 'app-faq',
  standalone: true,
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
})
export class FaqComponent implements AfterViewInit {
  faqs: FaqItem[] = [
    { question: 'Como vocês sabem quanto o meu comportamento custa?', answer: 'Antes do primeiro encontro você anota os seus gastos por 15 dias e marca o que foi compra por impulso. A soma do impulso no mês é o número. Antes da alta você faz o mesmo diário de novo, e a comparação mostra o que mudou.', open: false },
    { question: 'Vocês vão me dizer em qual investimento colocar o dinheiro?', answer: 'Não. Você aprende a escolher o tipo de lugar certo pra cada objetivo, conforme o prazo e o seu jeito de lidar com risco, e a decisão é sua. Nome de produto, não. E não existe promessa de rendimento: o trabalho é sobre as suas decisões.', open: false },
    { question: 'E se eu não conseguir fazer a tarefa do mês?', answer: 'A gente descobre o que travou, sem bronca. O próximo encontro espera a tarefa ficar pronta. Por isso existe o ritmo Progressivo, e por isso o programa pode passar dos 6 meses.', open: false },
    { question: 'Os encontros são online?', answer: 'Sim, todos os encontros são online, por vídeo. Você participa de onde estiver.', open: false },
    { question: 'Preciso estar sem nenhuma dívida?', answer: 'Não. Financiamento de casa ou carro que cabe na renda é normal. E se você tem um parcelamento da fatura, cheque especial ou empréstimo pessoal pequeno, tudo bem: a gente começa por ele. Só quando essas dívidas passam de 10% da sua renda por mês, ou tem parcela atrasada, o momento pede outro tipo de trabalho, focado primeiro em sair da dívida.', open: false },
    { question: 'E se eu desistir no meio?', answer: 'Você paga só o que já usou, sem multa. Está tudo no contrato, que você assina online antes do primeiro encontro.', open: false }
  ];

  constructor(private el: ElementRef, private sr: ScrollRevealService) {}
  ngAfterViewInit() { this.sr.observeAll(this.el.nativeElement); }

  toggle(item: FaqItem): void {
    const was = item.open;
    this.faqs.forEach(f => f.open = false);
    item.open = !was;
  }
}
