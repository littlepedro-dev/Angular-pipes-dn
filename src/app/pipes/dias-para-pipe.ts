import { Pipe, PipeTransform } from '@angular/core';

const MS_POR_DIA = 24 * 60 * 60 * 1000;

/**
 * Recebe a data no formato do <input type="date"> ('aaaa-mm-dd') e diz
 * quanto falta: Hoje, Amanhã, Faltam N dias ou Encerrado.
 *
 * Duas decisões importantes:
 *
 * 1. NÃO usa new Date('2026-11-20'). Texto só com dia é lido como meia-noite
 *    em UTC; em Salvador (UTC-3) isso é 19/11 às 21h e a conta erra um dia.
 *    Por isso separamos ano, mês e dia na mão e montamos as DUAS datas com
 *    Date.UTC: nenhuma das duas sofre influência do fuso.
 *
 * 2. O "hoje" entra como parâmetro (com a data real como padrão). Na tela
 *    ninguém passa o segundo argumento. No teste, passamos uma data fixa e a
 *    tabela continua valendo em qualquer dia do ano.
 */
@Pipe({
  name: 'diasPara'
})
export class DiasParaPipe implements PipeTransform {

  transform(data: string | null | undefined, hoje: Date = new Date()): string {
    if (!data) return '';

    const partes = data.split('-').map(Number);

    if (partes.length !== 3 || partes.some(n => !Number.isInteger(n))) return '';

    const [ano, mes, dia] = partes;

    const alvo = Date.UTC(ano, mes - 1, dia);
    const hojeUtc = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());

    const dias = Math.round((alvo - hojeUtc) / MS_POR_DIA);

    if (dias < 0) return 'Encerrado';
    if (dias === 0) return 'Hoje';
    if (dias === 1) return 'Amanhã';

    return `Faltam ${dias} dias`;
  }

}
