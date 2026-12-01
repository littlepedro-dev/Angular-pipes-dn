import { ResumoPipe } from './resumo-pipe';

describe('ResumoPipe', () => {
  const pipe = new ResumoPipe();
  const texto = 'Semana de Tecnologia da Unijorge com palestras e oficinas';

  it('sem parâmetro corta em 30, sem partir palavra', () => {
    expect(pipe.transform(texto)).toBe('Semana de Tecnologia da…');
  });

  it('com parâmetro 40', () => {
    expect(pipe.transform(texto, 40)).toBe('Semana de Tecnologia da Unijorge com…');
  });

  it('texto que já cabe volta inteiro, sem reticências', () => {
    expect(pipe.transform('Feira de ciências')).toBe('Feira de ciências');
  });

  it('corte exatamente no fim de uma palavra', () => {
    expect(pipe.transform('Semana de Tecnologia da Unijorge', 23)).toBe('Semana de Tecnologia da…');
  });

  it('uma palavra só, maior que o limite: corta no limite', () => {
    expect(pipe.transform('Pneumoultramicroscopicossilicovulcanoconiótico', 10)).toBe('Pneumoultr…');
  });

  it('null vira vazio', () => {
    expect(pipe.transform(null)).toBe('');
  });

  it('string vazia vira vazio', () => {
    expect(pipe.transform('')).toBe('');
  });
});
