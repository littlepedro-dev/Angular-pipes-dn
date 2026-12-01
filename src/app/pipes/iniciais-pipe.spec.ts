import { IniciaisPipe } from './iniciais-pipe';

describe('IniciaisPipe', () => {
  const pipe = new IniciaisPipe();

  it('primeiro e último nome', () => {
    expect(pipe.transform('Maria da Silva Santos')).toBe('MS');
  });

  it('espaços sobrando e minúsculas', () => {
    expect(pipe.transform(' joão guedes de brito ')).toBe('JB');
  });

  it('um nome só', () => {
    expect(pipe.transform('Ana')).toBe('A');
  });

  it('string vazia vira vazio', () => {
    expect(pipe.transform('')).toBe('');
  });

  it('null vira vazio', () => {
    expect(pipe.transform(null)).toBe('');
  });

  it('só espaços vira vazio', () => {
    expect(pipe.transform('   ')).toBe('');
  });

  it('palavra de ligação no fim não vira inicial', () => {
    expect(pipe.transform('Pedro de')).toBe('P');
  });
});
