import {
  ConditionalCategoryOrderingType,
  ConditionalOrderingType,
} from 'types/Conditional';
import { RecommendationOrderingType } from 'types/Recommendation';
import { ISelectOption } from 'types/Select';

export const ConditionalOrderingOptions: ISelectOption<ConditionalOrderingType>[] =
  [
    { value: 'file', label: 'Texto - Crescente' },
    { value: '-file', label: 'Texto - Decrescente' },
    { value: 'code', label: 'Código - Crescente' },
    { value: '-code', label: 'Código - Decrescente' },
    { value: 'type', label: 'Tipo de Prazo - Crescente' },
    { value: '-type', label: 'Tipo de Prazo - Decrescente' },
    { value: 'deadline', label: 'Prazo - Crescente' },
    { value: '-deadline', label: 'Prazo - Decrescente' },
    { value: 'frequency', label: 'Frequência - Crescente' },
    { value: '-frequency', label: 'Frequência - Decrescente' },
    { value: 'category', label: 'Categoria - Crescente' },
    { value: '-category', label: 'Categoria - Decrescente' },
  ];

export const ConditionalCategoryOrderingOptions: ISelectOption<ConditionalCategoryOrderingType>[] =
  [
    { value: 'name', label: 'Nome - Crescente' },
    { value: '-name', label: 'Nome - Decrescente' },
    { value: 'active', label: 'Ativo - Crescente' },
    { value: '-active', label: 'Ativo - Decrescente' },
  ];

export const RecommendationOrderingOptions: ISelectOption<RecommendationOrderingType>[] =
  [
    { value: 'file', label: 'Requerimento - Crescente' },
    { value: '-file', label: 'Requerimento - Decrescente' },
    { value: 'active', label: 'Ativo - Crescente' },
    { value: '-active', label: 'Ativo - Decrescente' },
  ];
