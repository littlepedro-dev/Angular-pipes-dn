import { Pipe, PipeTransform } from '@angular/core';

/**
 * 'joao.silva@gmail.com' -> 'jo********@gmail.com'
 * Duas primeiras letras, um '*' para cada letra escondida e o domínio inteiro.
 *
 * Parte local com 1 ou 2 letras: mostrar duas letras revelaria o e-mail
 * inteiro, então o pipe mostra só uma (ou nenhuma, se houver uma só).
 * Texto sem '@' volta como chegou.
 */
@Pipe({
  name: 'mascaraEmail'
})
export class MascaraEmailPipe implements PipeTransform {

  transform(email: string | null | undefined): string {
    if (!email) return '';

    const arroba = email.lastIndexOf('@');

    if (arroba <= 0) return email;

    const local = email.slice(0, arroba);
    const dominio = email.slice(arroba);

    const visiveis = Math.min(2, local.length - 1);

    return local.slice(0, visiveis) + '*'.repeat(local.length - visiveis) + dominio;
  }

}
