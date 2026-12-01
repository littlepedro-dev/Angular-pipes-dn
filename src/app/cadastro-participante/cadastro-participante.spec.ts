import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CadastroParticipante } from './cadastro-participante';

describe('CadastroParticipante', () => {
  let component: CadastroParticipante;
  let fixture: ComponentFixture<CadastroParticipante>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroParticipante],
      // o componente injeta ActivatedRoute e usa routerLink: sem isto o teste quebra
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CadastroParticipante);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
