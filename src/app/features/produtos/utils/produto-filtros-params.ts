import { ProdutoFiltros } from '../models/produto-filtros';

export function montarParametrosFiltrosProduto(
  filtros?: ProdutoFiltros
): Record<string, string> {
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

  if(filtros?.marca){
    params = {
      ...params,
      marca: filtros.marca
    }
  }

  return params;
}
