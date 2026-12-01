import { Component, inject } from '@angular/core';
import { DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evento } from '../models/evento';
import { EventoService } from '../services/evento.service';
import { DiasParaPipe } from '../pipes/dias-para-pipe';
import { TituloPipe } from '../pipes/titulo-pipe';

import {
  validarTitulo,
  validarData,
  validarLocal,
  validarEmail,
  validarVagas
} from '../models/evento.validacao';

@Component({
  selector: 'app-cadastro-evento',
  standalone: true,
  imports: [FormsModule, RouterLink, DatePipe, UpperCasePipe, DecimalPipe, DiasParaPipe, TituloPipe],
  templateUrl: './cadastro-evento.html',
  styleUrl: './cadastro-evento.css'
})
export class CadastroEvento {
  formulario: Omit<Evento, 'id'> = {
    titulo: '',
    data: '',
    local: '',
    emailResponsavel: '',
    vagas: null
  };

  // a lista de eventos mora no serviço, para sobreviver à troca de tela
  private servico = inject(EventoService);

  get eventos(): Evento[] {
    return this.servico.eventos;
  }

  totalParticipantes(eventoId: number): number {
    return this.servico.participantesDo(eventoId).length;
  }

  tocados = {
    titulo: false,
    data: false,
    local: false,
    emailResponsavel: false,
    vagas: false
  };

  get erros() {
    return {
      titulo: validarTitulo(this.formulario.titulo),
      data: validarData(this.formulario.data),
      local: validarLocal(this.formulario.local),
      emailResponsavel: validarEmail(this.formulario.emailResponsavel),
      vagas: validarVagas(this.formulario.vagas)
    };
  }

  get formularioInvalido(): boolean {
    return Object.values(this.erros).some(erro => erro !== null);
  }

  salvar(): void {
    if (this.formularioInvalido) return;

    this.servico.adicionarEvento(this.formulario);

    this.formulario = {
      titulo: '',
      data: '',
      local: '',
      emailResponsavel: '',
      vagas: null
    };

    this.tocados = {
      titulo: false,
      data: false,
      local: false,
      emailResponsavel: false,
      vagas: false
    };
  }
}