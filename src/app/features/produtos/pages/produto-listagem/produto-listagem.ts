import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { Produto } from '../../models/produto';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-produto-listagem',
  imports: [CommonModule],
  templateUrl: './produto-listagem.html',
  styleUrl: './produto-listagem.scss',
})
export class ProdutoListagem implements OnInit {
  produtos: Produto[] = [];
  carregandoProdutos = false;
  mensagemErro = '';

  constructor(
    private readonly produtoService: ProdutoService,
    public readonly router: Router
  ) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.carregandoProdutos = true;
    this.mensagemErro = '';

    this.produtoService.listarProdutos().pipe(
      finalize(() => {
        this.carregandoProdutos = false;
      })
    ).subscribe({
      next: (produtos) => {
        this.produtos = produtos;
      },
      error: () => {
        this.produtos = [];
        this.mensagemErro = 'Erro ao carregar produtos.';
      }
    });
  }

  novoProduto(): void {
    this.router.navigate(['/produtos/novo']);
  }

  editarProduto(produto: Produto): void {
    if (!produto.id) {
      return;
    }

    this.router.navigate(['/produtos/editar', produto.id]);
  }

  excluirProduto(produto: Produto): void {
    if (!produto.id) {
      return;
    }

    const confirmarExclusao = confirm(`Confirma a exclusao do produto "${produto.nome}"?`);

    if (!confirmarExclusao) {
      return;
    }

    this.produtoService.excluirProduto(produto.id).subscribe({
      next: () => {
        alert('Produto excluido com sucesso');
        this.carregarProdutos();
      },
      error: () => {
        alert('Erro ao excluir produto.');
      }
    });
  }
}
