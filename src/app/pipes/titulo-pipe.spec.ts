import { TituloPipe } from './titulo-pipe';

describe('TituloPipe', () => {
  const pipe = new TituloPipe();

  it('ligações ficam minúsculas', () => {
    expect(pipe.transform('semana de tecnologia da unijorge'))
      .toBe('Semana de Tecnologia da Unijorge');
  });

  it('tudo maiúsculo; ligação no meio fica minúscula, no início não', () => {
    expect(pipe.transform('DE VOLTA AO CAMPUS')).toBe('De Volta ao Campus');
  });

  it('só espaços vira vazio (derruba a primeira versão de quase todo mundo)', () => {
    expect(pipe.transform(' ')).toBe('');
  });

  it('string vazia vira vazio', () => {
    expect(pipe.transform('')).toBe('');
  });

  it('null vira vazio', () => {
    expect(pipe.transform(null)).toBe('');
  });

  it('espaços sobrando entre as palavras', () => {
    expect(pipe.transform('  feira   de  ciências ')).toBe('Feira de Ciências');
  });
});
