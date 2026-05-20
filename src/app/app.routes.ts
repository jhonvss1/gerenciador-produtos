import { Routes } from '@angular/router';

import { ProdutoCadastro } from './features/produtos/pages/produto-cadastro/produto-cadastro';
import { ProdutoListagem } from './features/produtos/pages/produto-listagem/produto-listagem';

export const routes: Routes = [
    {
        path:'produtos',
        component: ProdutoListagem
    },
    {
    path: 'produtos/novo',
    component: ProdutoCadastro
    },
    {
        path: 'produtos/editar/:id',
        component: ProdutoCadastro
    },
    {
        path:'',
        redirectTo: 'produtos/novo',
        pathMatch: 'full'
    }

];
