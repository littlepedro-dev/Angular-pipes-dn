import { FORMAS_PAGAMENTO, FormaPagamento, Participante } from './participante';

export function validarDescricao(valor: string): string | null {
  const descricao = (valor ?? '').trim();

  if (!descricao) {
    return 'A descrição é obrigatória.';
  }

  if (descricao.length < 3 || descricao.length > 100) {
    return 'A descrição deve ter entre 3 e 100 caracteres.';
  }

  return null;
}

/** Regra cruzada: o mesmo e-mail não pode se inscrever duas vezes no mesmo evento. */
export function validarEmailParticipante(
  valor: string,
  jaInscritos: Participante[]
): string | null {
  const email = (valor ?? '').trim();

  if (!email) {
    return 'O e-mail é obrigatório.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'E-mail em formato inválido.';
  }

  const repetido = jaInscritos.some(
    p => p.email.trim().toLowerCase() === email.toLowerCase()
  );

  if (repetido) {
    return 'Este e-mail já está inscrito neste evento.';
  }

  return null;
}

export function validarTelefone(valor: string): string | null {
  const texto = (valor ?? '').trim();

  if (!texto) {
    return 'O telefone é obrigatório.';
  }

  const digitos = texto.replace(/\D/g, '');

  if (digitos.length < 10 || digitos.length > 11) {
    return 'Telefone inválido. Informe DDD + número (10 ou 11 dígitos).';
  }

  return null;
}

export function validarFormaPagamento(valor: string): string | null {
  if (!valor) {
    return 'Selecione a forma de pagamento.';
  }

  if (!FORMAS_PAGAMENTO.includes(valor as FormaPagamento)) {
    return 'Forma de pagamento inválida.';
  }

  return null;
}
