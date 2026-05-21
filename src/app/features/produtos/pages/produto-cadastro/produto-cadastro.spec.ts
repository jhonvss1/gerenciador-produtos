import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

import { ProdutoStatus } from '../../enums/ProdutoStatus';
import { ProdutoService } from '../../services/produto.service';
import { ProdutoCadastro } from './produto-cadastro';

describe('ProdutoCadastro', () => {
  let component: ProdutoCadastro;
  let fixture: ComponentFixture<ProdutoCadastro>;

  const produtoServiceMock = {
    buscarPorId: vi.fn(),
    cadastrarProduto: vi.fn(() => of({})),
    atualizarProduto: vi.fn(() => of({})),
  };

  const routerMock = {
    navigate: vi.fn(),
  };

  const preencherFormularioValido = (alteracoes = {}) => {
    component.formularioProduto.patchValue({
      nome: 'Produto teste',
      descricao: 'Descricao valida para teste',
      preco: 10,
      status: ProdutoStatus.Ativo,
      marca: 'Marca teste',
      categoria: 'Categoria teste',
      quantidadeEstoque: 1,
      ...alteracoes,
    });
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [ProdutoCadastro],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => null,
              },
            },
          },
        },
        {
          provide: ProdutoService,
          useValue: produtoServiceMock,
        },
        {
          provide: Router,
          useValue: routerMock,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProdutoCadastro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o formulario com status Ativo por padrao', () => {
    const status = component.formularioProduto.get('status')?.value;

    expect(status).toBe(ProdutoStatus.Ativo);
  });

  it('deve invalidar o formulario vazio por causa dos campos obrigatorios', () => {
    expect(component.formularioProduto.invalid).toBe(true);
    expect(component.formularioProduto.get('nome')?.hasError('required')).toBe(true);
    expect(component.formularioProduto.get('descricao')?.hasError('required')).toBe(true);
    expect(component.formularioProduto.get('preco')?.hasError('required')).toBe(true);
    expect(component.formularioProduto.get('marca')?.hasError('required')).toBe(true);
    expect(component.formularioProduto.get('categoria')?.hasError('required')).toBe(true);
  });

  it('deve invalidar o formulario quando o nome tiver menos de 3 caracteres', () => {
    preencherFormularioValido({
      nome: 'AB',
    });

    const campoNome = component.formularioProduto.get('nome');

    expect(campoNome?.invalid).toBe(true);
    expect(campoNome?.hasError('minlength')).toBe(true);
    expect(component.formularioProduto.invalid).toBe(true);
  });

  it('deve invalidar o formulario quando a descricao tiver menos de 10 caracteres', () => {
    preencherFormularioValido({
      descricao: 'Curta',
    });

    const campoDescricao = component.formularioProduto.get('descricao');

    expect(campoDescricao?.invalid).toBe(true);
    expect(campoDescricao?.hasError('minlength')).toBe(true);
    expect(component.formularioProduto.invalid).toBe(true);
  });

  it('deve invalidar o formulario quando o preco for zero', () => {
    preencherFormularioValido({
      preco: 0,
    });

    const campoPreco = component.formularioProduto.get('preco');

    expect(campoPreco?.invalid).toBe(true);
    expect(campoPreco?.hasError('min')).toBe(true);
    expect(component.formularioProduto.invalid).toBe(true);
  });

  it('deve invalidar o formulario quando o preco for negativo', () => {
    preencherFormularioValido({
      preco: -1,
    });

    const campoPreco = component.formularioProduto.get('preco');

    expect(campoPreco?.invalid).toBe(true);
    expect(campoPreco?.hasError('min')).toBe(true);
    expect(component.formularioProduto.invalid).toBe(true);
  });

  it('deve invalidar o formulario quando a quantidade em estoque for negativa', () => {
    preencherFormularioValido({
      quantidadeEstoque: -1,
    });

    const campoQuantidadeEstoque = component.formularioProduto.get('quantidadeEstoque');

    expect(campoQuantidadeEstoque?.invalid).toBe(true);
    expect(campoQuantidadeEstoque?.hasError('min')).toBe(true);
    expect(component.formularioProduto.invalid).toBe(true);
  });

  it('deve manter o formulario valido quando todos os campos seguirem as regras', () => {
    preencherFormularioValido();

    expect(component.formularioProduto.valid).toBe(true);
  });

  it('não deve cadastrar produto quando o formulaário estiver inválido', () => {
    preencherFormularioValido({
      preco: 0,
    });

    component.salvarProduto();

    expect(produtoServiceMock.cadastrarProduto).not.toHaveBeenCalled();
    expect(component.formularioProduto.touched).toBe(true);
  });
});
