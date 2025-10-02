import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Busca } from './busca';

describe('Busca', () => {
  let component: Busca;
  let fixture: ComponentFixture<Busca>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Busca]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Busca);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve iniciar com lista de deputados carregada', () => {
    expect(component.deputados).toBeDefined();
    expect(Array.isArray(component.deputados)).toBeTrue();
  });

  it('deve filtrar deputados corretamente', () => {
    component.deputados = [
      { id: 1, nome: 'Maria Silva', siglaPartido: 'ABC', siglaUf: 'SP', urlFoto: '' },
      { id: 2, nome: 'João Souza', siglaPartido: 'XYZ', siglaUf: 'RJ', urlFoto: '' }
    ] as any;

    component.termo.setValue('Maria');
    component.buscarDeputado();

    expect(component.resultados.length).toBe(1);
    expect(component.resultados[0].nome).toBe('Maria Silva');
  });
});
