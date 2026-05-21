import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { Produto } from '../../models/produto';
import { ProdutoFiltros } from '../../models/produto-filtros';
import { ProdutoStatus } from '../../enums/ProdutoStatus';
import { ProdutoService } from '../../services/produto.service';
import { FeedbackComponent } from '../../../../shared/components/feedback/feedback';
import { FeedbackService } from '../../../../shared/services/feedback.service';

@Component({
  selector: 'app-produto-listagem',
  imports: [CommonModule, FeedbackComponent],
  templateUrl: './produto-listagem.html',
  styleUrl: './produto-listagem.scss',
})
export class ProdutoListagem implements OnInit {
  produtos = signal<Produto[]>([]);
  carregandoProdutos = signal(false);
  mensagemErro = signal('');
  filtros = signal<ProdutoFiltros>({});
  statusProduto = Object.values(ProdutoStatus);

  constructor(
    private readonly produtoService: ProdutoService,
    private readonly feedbackService: FeedbackService,
    public readonly router: Router
  ) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.carregandoProdutos.set(true);
    this.mensagemErro.set('');

    this.produtoService.listarProdutos(this.filtros()).pipe(
      finalize(() => {
        this.carregandoProdutos.set(false);
      })
    ).subscribe({
      next: (produtos) => {
        this.produtos.set(produtos);
      },
      error: () => {
        this.produtos.set([]);
        this.mensagemErro.set('Erro ao carregar produtos.');
        this.feedbackService.erro('Não foi possivel carregar os produtos.');
      }
    });
  }

  aplicarFiltros(
    categoria: string,
    status: string,
    precoMinimo: string,
    precoMaximo: string,
    marca: string
  ): void {
    this.filtros.set({
      categoria: categoria.trim() || undefined,
      status: status || undefined,
      precoMinimo: precoMinimo ? Number(precoMinimo) : null,
      precoMaximo: precoMaximo ? Number(precoMaximo) : null,
      marca:marca
    });

    this.carregarProdutos();
  }

  limparFiltros(): void {
    this.filtros.set({});
    this.carregarProdutos();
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
        this.feedbackService.sucesso('Produto excluido com sucesso.');
        this.carregarProdutos();
      },
      error: () => {
        this.feedbackService.erro('Erro ao excluir produto.');
      }
    });
  }
}
