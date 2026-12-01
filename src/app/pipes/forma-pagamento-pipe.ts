import { Pipe, PipeTransform } from '@angular/core';
import { FormaPagamento } from '../models/participante';

/**
 * Record<FormaPagamento, string> obriga a ter UMA entrada para CADA
 * código do tipo. Se alguém acrescentar um código novo no tipo e esquecer
 * de pôr o rótulo aqui, o TypeScript não compila. Uma sequência de if
 * não avisa nada.
 */
const ROTULOS: Record<FormaPagamento, string> = {
  pix: 'Pix',
  cartao: 'Cartão de crédito',
  boleto: 'Boleto',
  dinheiro: 'Dinheiro',
  '': 'Não informado'
};

@Pipe({
  name: 'formaPagamento'
})
export class FormaPagamentoPipe implements PipeTransform {

  transform(valor: FormaPagamento | null | undefined): string {
    return ROTULOS[valor ?? ''];
  }

}
