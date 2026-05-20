import { ProdutoStatus } from "../enums/ProdutoStatus";

export interface Produto{
    id?: number | string,
    nome: string,
    descricao: string,
    preco: number,
    status: ProdutoStatus,
    marca: string,
    categoria: string,
    quantidadeEstoque: number,
    dataCadastro?: string 
}
