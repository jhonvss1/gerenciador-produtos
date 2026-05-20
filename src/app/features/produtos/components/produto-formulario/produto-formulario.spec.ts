import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdutoFormulario } from './produto-formulario';

describe('ProdutoFormulario', () => {
  let component: ProdutoFormulario;
  let fixture: ComponentFixture<ProdutoFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdutoFormulario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdutoFormulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
