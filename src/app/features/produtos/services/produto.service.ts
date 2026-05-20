import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Produto } from '../models/produto';
import { ProdutoFiltros } from '../models/produto-filtros';

@Injectable({
  providedIn: 'root',
})
export class ProdutoService {
  
  private readonly apiUrl = 'http://localhost:3000/produtos';

  constructor(private readonly httpClient: HttpClient){}

  listarProdutos(filtros?: ProdutoFiltros): Observable<Produto[]>{
    let params: Record<string, string> = {};

    if (filtros?.categoria) {
      params = {
        ...params,
        categoria: filtros.categoria,
      };
    }

    if (filtros?.status) {
      params = {
        ...params,
        status: filtros.status,
      };
    }

    if (filtros?.precoMinimo !== null && filtros?.precoMinimo !== undefined) {
      params = {
        ...params,
        preco_gte: String(filtros.precoMinimo),
      };
    }

    if (filtros?.precoMaximo !== null && filtros?.precoMaximo !== undefined) {
      params = {
        ...params,
        preco_lte: String(filtros.precoMaximo),
      };
    }

    return this.httpClient.get<Produto[]>(this.apiUrl, { params });
  }

  buscarPorId(id: number | string): Observable<Produto> {
    return this.httpClient.get<Produto>(`${this.apiUrl}/${id}`);
  }

  cadastrarProduto(produto: Produto): Observable<Produto>{
    return this.httpClient.post<Produto>(this.apiUrl, produto);
  }

  atualizarProduto(id: number | string, produto: Produto): Observable<Produto>{
    return this.httpClient.put<Produto>(`${this.apiUrl}/${id}`, produto);
  }

  excluirProduto(id: number | string){
    return this.httpClient.delete<void>(`${this.apiUrl}/${id}`);
  }

}
