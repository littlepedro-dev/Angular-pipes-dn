import { MascaraEmailPipe } from './mascara-email-pipe';

describe('MascaraEmailPipe', () => {
  const pipe = new MascaraEmailPipe();

  it('duas letras, asteriscos e domínio inteiro', () => {
    expect(pipe.transform('joao.silva@gmail.com')).toBe('jo********@gmail.com');
  });

  it('parte local de 2 letras mostra só uma (senão revelaria tudo)', () => {
    expect(pipe.transform('ab@x.com')).toBe('a*@x.com');
  });

  it('parte local de 1 letra não mostra nenhuma', () => {
    expect(pipe.transform('a@x.com')).toBe('*@x.com');
  });

  it('texto sem @ volta como chegou', () => {
    expect(pipe.transform('semarroba')).toBe('semarroba');
  });

  it('null vira vazio', () => {
    expect(pipe.transform(null)).toBe('');
  });

  it('string vazia vira vazio', () => {
    expect(pipe.transform('')).toBe('');
  });
});
