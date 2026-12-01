import { DiasParaPipe } from './dias-para-pipe';

describe('DiasParaPipe', () => {
  const pipe = new DiasParaPipe();

  // a tabela do professor supõe que hoje é 10/11/2026
  // (o mês do Date começa em 0: novembro é 10)
  const hoje = new Date(2026, 10, 10);

  it('mesmo dia -> Hoje', () => {
    expect(pipe.transform('2026-11-10', hoje)).toBe('Hoje');
  });

  it('dia seguinte -> Amanhã', () => {
    expect(pipe.transform('2026-11-11', hoje)).toBe('Amanhã');
  });

  it('10 dias -> Faltam 10 dias', () => {
    expect(pipe.transform('2026-11-20', hoje)).toBe('Faltam 10 dias');
  });

  it('virando o mês -> Faltam 21 dias', () => {
    expect(pipe.transform('2026-12-01', hoje)).toBe('Faltam 21 dias');
  });

  it('dia anterior -> Encerrado', () => {
    expect(pipe.transform('2026-11-09', hoje)).toBe('Encerrado');
  });

  it('string vazia vira vazio', () => {
    expect(pipe.transform('', hoje)).toBe('');
  });

  it('null vira vazio', () => {
    expect(pipe.transform(null, hoje)).toBe('');
  });

  it('texto que não é data vira vazio', () => {
    expect(pipe.transform('abc', hoje)).toBe('');
  });

  it('a hora do "hoje" não muda o resultado (23h59 ainda é Hoje)', () => {
    expect(pipe.transform('2026-11-10', new Date(2026, 10, 10, 23, 59))).toBe('Hoje');
  });

  it('sem o segundo argumento usa a data real', () => {
    const d = new Date();
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    expect(pipe.transform(iso)).toBe('Hoje');
  });
});
