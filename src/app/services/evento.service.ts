import { Injectable } from '@angular/core';
import { Evento } from '../models/evento';
import { Participante } from '../models/participante';

/**
 * Guarda eventos e participantes em memória.
 *
 * Por que um serviço? Cada tela (componente) é destruída quando você
 * navega para outra. Se a lista de eventos morasse dentro do componente,
 * ela sumiria ao abrir a tela de participantes. O serviço é criado uma
 * única vez e compartilhado por todos os componentes.
 */
@Injectable({ providedIn: 'root' })
export class EventoService {
  private listaEventos: Evento[] = [];
  private listaParticipantes: Participante[] = [];
  private proximoIdEvento = 1;
  private proximoIdParticipante = 1;

  get eventos(): Evento[] {
    return this.listaEventos;
  }

  adicionarEvento(dados: Omit<Evento, 'id'>): Evento {
    const evento: Evento = { id: this.proximoIdEvento++, ...dados };
    this.listaEventos = [...this.listaEventos, evento];
    return evento;
  }

  buscarEvento(id: number): Evento | undefined {
    return this.listaEventos.find(e => e.id === id);
  }

  participantesDo(eventoId: number): Participante[] {
    return this.listaParticipantes.filter(p => p.eventoId === eventoId);
  }

  adicionarParticipante(
    eventoId: number,
    dados: Omit<Participante, 'id' | 'eventoId'>
  ): Participante {
    const participante: Participante = {
      id: this.proximoIdParticipante++,
      eventoId,
      ...dados
    };
    this.listaParticipantes = [...this.listaParticipantes, participante];
    return participante;
  }
}
