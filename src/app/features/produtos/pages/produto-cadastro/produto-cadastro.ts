import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

import { ProdutoService } from '../../services/produto.service';
import { Produto } from '../../models/produto';
import { ProdutoStatus } from '../../enums/ProdutoStatus';
import { FeedbackComponent } from '../../../../shared/components/feedback/feedback';
import { FeedbackService } from '../../../../shared/services/feedback.service';


@Component({
  selector: 'app-produto-cadastro',
  imports: [CommonModule, ReactiveFormsModule, FeedbackComponent],
  templateUrl: './produto-cadastro.html',
  styleUrl: './produto-cadastro.scss',
})
export class ProdutoCadastro implements OnInit{

  formularioProduto!: FormGroup;
  statusProduto = Object.values(ProdutoStatus);

  idProduto?: number | string;
  modoEdicao = false;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly produtoService: ProdutoService,
    private readonly feedbackService: FeedbackService,
    private readonly router: Router,
    private readonly activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.criarFormulario();
    this.verificarModoEdicao();
  }

  criarFormulario(): void{
    this.formularioProduto = this.formBuilder.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      descricao: ['', [Validators.required, Validators.minLength(10)]],
      preco: [null, [Validators.required, Validators.min(0.01)]],
      status: [ProdutoStatus.Ativo, [Validators.required]],
      marca: ['', [Validators.required]],
      categoria: ['', [Validators.required]],
      quantidadeEstoque: [0, [Validators.required, Validators.min(0)]]
    });
  }

  verificarModoEdicao(): void{
    const id = this.activatedRoute.snapshot.paramMap.get('id');

    if(id){
      this.idProduto = id;
      this.modoEdicao = true;
      this.carregarProduto();
    }
  }

    carregarProduto(): void{
      if(!this.idProduto){
        return;
      }
      
      this.produtoService.buscarPorId(this.idProduto).subscribe({
        next: (produto) => {
          this.formularioProduto.patchValue(produto);
        }, 
        error: () => {
          this.feedbackService.erro('Erro ao carregar produto.');
        }

      });
    }

    salvarProduto(): void{
      if(this.formularioProduto.invalid){
        this.formularioProduto.markAllAsTouched();
        return;
      }

      const produto: Produto = {
        ...this.formularioProduto.value,
        dataCadastro:new Date().toISOString()
      };

      if(this.modoEdicao && this.idProduto){
        this.atualizarProduto(produto);
        return;
      }

      this.cadastrarProduto(produto);


    }

    cadastrarProduto(produto: Produto): void{
      this.produtoService.cadastrarProduto(produto).subscribe({
        next: () => {
          this.feedbackService.sucesso('Produto cadastrado com sucesso.');
          this.voltarParaListagem();
        },
        error: () => {
          this.feedbackService.erro('Erro ao cadastrar produto.');
        }
      });
    }


    atualizarProduto(produto: Produto): void{
      if(!this.idProduto){
        return;
      }

    this.produtoService.atualizarProduto(this.idProduto, produto).subscribe({
      next: () => {
        this.feedbackService.sucesso('Produto atualizado com sucesso.');
        this.voltarParaListagem();
      },
      error: () => {
        this.feedbackService.erro('Erro ao atualizar produto.');
      }
    });
    }

    voltarParaListagem(){
      this.router.navigate(['/produtos']);
    }

    campoInvalido(nomeCampo:string):boolean {
    const campo =this.formularioProduto.get(nomeCampo);
    return!!campo&&campo.invalid&&campo.touched;
  }

}

