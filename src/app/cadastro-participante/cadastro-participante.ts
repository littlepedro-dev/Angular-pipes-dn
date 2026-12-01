import { Component, inject } from '@angular/core';
import { DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Evento } from '../models/evento';
import { FORMAS_PAGAMENTO, FormaPagamento, Participante } from '../models/participante';
import {
  validarDescricao,
  validarEmailParticipante,
  validarTelefone,
  validarFormaPagamento
} from '../models/participante.validacao';
import { EventoService } from '../services/evento.service';
import { DiasParaPipe } from '../pipes/dias-para-pipe';
import { FormaPagamentoPipe } from '../pipes/forma-pagamento-pipe';
import { IniciaisPipe } from '../pipes/iniciais-pipe';
import { MascaraEmailPipe } from '../pipes/mascara-email-pipe';
import { ResumoPipe } from '../pipes/resumo-pipe';
import { TelefonePipe } from '../pipes/telefone-pipe';
import { TituloPipe } from '../pipes/titulo-pipe';

type DadosFormulario = Omit<Participante, 'id' | 'eventoId'>;

@Component({
  selector: 'app-cadastro-participante',
  imports: [
    FormsModule,
    RouterLink,
    DatePipe,
    DecimalPipe,
    UpperCasePipe,
    DiasParaPipe,
    FormaPagamentoPipe,
    IniciaisPipe,
    MascaraEmailPipe,
    ResumoPipe,
    TelefonePipe,
    TituloPipe
  ],
  templateUrl: './cadastro-participante.html',
  styleUrl: './cadastro-participante.css'
})
export class CadastroParticipante {
  private rota = inject(ActivatedRoute);
  private servico = inject(EventoService);

  readonly formas: FormaPagamento[] = FORMAS_PAGAMENTO;

  /** o evento ao qual os participantes serão associados (vem da URL) */
  evento: Evento | undefined;

  formulario: DadosFormulario = this.formularioEmBranco();

  tocados = this.tocadosEmBranco();

  constructor() {
    const id = Number(this.rota.snapshot.paramMap.get('id'));
    this.evento = this.servico.buscarEvento(id);
  }

  get participantes(): Participante[] {
    return this.evento ? this.servico.participantesDo(this.evento.id) : [];
  }

  get vagasRestantes(): number {
    return (this.evento?.vagas ?? 0) - this.participantes.length;
  }

  get lotado(): boolean {
    return this.vagasRestantes <= 0;
  }

  get erros() {
    return {
      descricao: validarDescricao(this.formulario.descricao),
      email: validarEmailParticipante(this.formulario.email, this.participantes),
      telefone: validarTelefone(this.formulario.telefone),
      formaPagamento: validarFormaPagamento(this.formulario.formaPagamento)
    };
  }

  get formularioInvalido(): boolean {
    return Object.values(this.erros).some(erro => erro !== null);
  }

  salvar(): void {
    if (!this.evento || this.lotado || this.formularioInvalido) return;

    this.servico.adicionarParticipante(this.evento.id, { ...this.formulario });

    this.formulario = this.formularioEmBranco();
    this.tocados = this.tocadosEmBranco();
  }

  private formularioEmBranco(): DadosFormulario {
    return { descricao: '', email: '', telefone: '', formaPagamento: '' };
  }

  private tocadosEmBranco() {
    return { descricao: false, email: false, telefone: false, formaPagamento: false };
  }
}
