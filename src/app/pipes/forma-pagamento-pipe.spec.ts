import { FormaPagamentoPipe } from './forma-pagamento-pipe';

describe('FormaPagamentoPipe', () => {
  const pipe = new FormaPagamentoPipe();

  it('pix -> Pix', () => {
    expect(pipe.transform('pix')).toBe('Pix');
  });

  it('cartao -> Cartão de crédito', () => {
    expect(pipe.transform('cartao')).toBe('Cartão de crédito');
  });

  it('boleto -> Boleto', () => {
    expect(pipe.transform('boleto')).toBe('Boleto');
  });

  it('dinheiro -> Dinheiro', () => {
    expect(pipe.transform('dinheiro')).toBe('Dinheiro');
  });

  it('vazio -> Não informado', () => {
    expect(pipe.transform('')).toBe('Não informado');
  });

  it('null -> Não informado', () => {
    expect(pipe.transform(null)).toBe('Não informado');
  });

  it('undefined -> Não informado', () => {
    expect(pipe.transform(undefined)).toBe('Não informado');
  });
});
