import { Pipe, PipeTransform } from '@angular/core';

/** Palavras de ligação: ficam minúsculas, exceto quando são a primeira. */
const LIGACOES = new Set([
  'a', 'o', 'as', 'os', 'e',
  'de', 'da', 'do', 'das', 'dos',
  'em', 'no', 'na', 'nos', 'nas',
  'ao', 'aos', 'com', 'para', 'por'
]);

/**
 * 'semana de tecnologia da unijorge' -> Semana de Tecnologia da Unijorge
 * 'DE VOLTA AO CAMPUS'               -> De Volta ao Campus
 * ' '                                -> ''
 */
@Pipe({
  name: 'titulo'
})
export class TituloPipe implements PipeTransform {

  transform(valor: string | null | undefined): string {
    const texto = (valor ?? '').trim();

    if (!texto) return '';

    return texto
      .split(/\s+/)
      .map((palavra, posicao) => {
        const minuscula = palavra.toLowerCase();

        if (posicao > 0 && LIGACOES.has(minuscula)) return minuscula;

        return minuscula.charAt(0).toUpperCase() + minuscula.slice(1);
      })
      .join(' ');
  }

}
