import { TestBed } from '@angular/core/testing';

import { ProdutoStatus } from '../enums/ProdutoStatus';
import { montarParametrosFiltrosProduto } from '../utils/produto-filtros-params';
import { ProdutoService } from './produto.service';

describe('ProdutoService', () => {
  let service: ProdutoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProdutoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('deve montar parametros vazios quando nenhum filtro for informado', () => {
    const params = montarParametrosFiltrosProduto();

    expect(params).toEqual({});
  });

  it('deve converter filtros de categoria e status para parametros da API', () => {
    const params = montarParametrosFiltrosProduto({
      categoria: 'Smartphone',
      status: ProdutoStatus.Ativo,
    });

    expect(params).toEqual({
      categoria: 'Smartphone',
      status: ProdutoStatus.Ativo,
    });
  });

  it('deve converter faixa de preco para parametros preco_gte e preco_lte', () => {
    const params = montarParametrosFiltrosProduto({
      precoMinimo: 100,
      precoMaximo: 3000,
    });

    expect(params).toEqual({
      preco_gte: '100',
      preco_lte: '3000',
    });
  });

  it('deve combinar categoria, status e faixa de preco nos parametros da API', () => {
    const params = montarParametrosFiltrosProduto({
      categoria: 'Notebook',
      status: ProdutoStatus.Inativo,
      precoMinimo: 500,
      precoMaximo: 5000,
    });

    expect(params).toEqual({
      categoria: 'Notebook',
      status: ProdutoStatus.Inativo,
      preco_gte: '500',
      preco_lte: '5000',
    });
  });
});
