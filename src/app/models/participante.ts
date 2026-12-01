/**
 * Participante de um evento.
 * Um evento possui VARIOS participantes: o elo é o campo eventoId,
 * que guarda o id do evento ao qual o participante pertence.
 */

/**
 * O que fica GUARDADO é um código curto (pix, cartao...).
 * O texto bonito ("Cartão de crédito") é responsabilidade do pipe
 * formaPagamento, que só existe na hora de mostrar.
 * O '' existe porque o <select> começa vazio.
 */
export type FormaPagamento = 'pix' | 'cartao' | 'boleto' | 'dinheiro' | '';

/** As opções que a pessoa pode escolher (sem o ''). */
export const FORMAS_PAGAMENTO: FormaPagamento[] = ['pix', 'cartao', 'boleto', 'dinheiro'];

export interface Participante {
  id: number;
  eventoId: number;
  descricao: string;
  email: string;
  telefone: string;
  formaPagamento: FormaPagamento;
}
