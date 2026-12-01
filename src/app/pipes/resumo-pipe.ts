import { Pipe, PipeTransform } from '@angular/core';

/**
 * Corta o texto em até `limite` caracteres SEM partir palavra e termina com '…'.
 * Sem parâmetro, o limite é 30. Texto que já cabe volta inteiro, sem '…'.
 *
 * 'Semana de Tecnologia da Unijorge com palestras e oficinas' | resumo
 *   -> 'Semana de Tecnologia da…'
 *
 * Se a PRIMEIRA palavra já é maior que o limite, não há onde cortar sem
 * partir palavra; nesse caso único, corta no limite.
 */
@Pipe({
  name: 'resumo'
})
export class ResumoPipe implements PipeTransform {

  transform(valor: string | null | undefined, limite: number = 30): string {
    const texto = (valor ?? '').trim();

    if (texto.length <= limite) return texto;

    let corte = texto.slice(0, limite);

    // se o próximo caractere NÃO é espaço, o corte caiu no meio de uma palavra
    if (!/\s/.test(texto.charAt(limite))) {
      const ultimoEspaco = corte.search(/\s\S*$/);
      if (ultimoEspaco > 0) corte = corte.slice(0, ultimoEspaco);
    }

    return corte.trimEnd() + '…';
  }

}
