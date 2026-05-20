import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Produto } from '../models/produto';

@Injectable({
  providedIn: 'root',
})
export class ProdutoService {
  
  private readonly apiUrl = 'http://localhost:3000/produtos';

  constructor(private readonly httpClient: HttpClient){}

  listarProdutos(): Observable<Produto[]>{
    return this.httpClient.get<Produto[]>(`${this.apiUrl}`);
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
