import {
  ConditionalCategoryOrderingType,
  ConditionalOrderingType,
} from 'types/Conditional';
import { RecommendationOrderingType } from 'types/Recommendation';
import { ISelectOption } from 'types/Select';
import { TaskOrderingType } from 'types/Task';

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

export const TasksOrderingOptions: ISelectOption<TaskOrderingType>[] = [
  { value: 'processNumber', label: 'Número do Processo' },
  // { value: '-processNumber', label: 'Número do Processo' },
  { value: 'process', label: 'Processo' },
  // { value: '-process', label: 'Processo' },
  { value: 'status', label: 'Status' },
  // { value: '-status', label: 'Status' },
  { value: 'userOrigin', label: 'Usuário Origem' },
  // { value: '-userOrigin', label: 'Usuário Origem' },
  { value: 'dispatch', label: 'Despacho' },
  // { value: '-dispatch', label: 'Despacho' },
  { value: 'dateSolic', label: 'Data' },
  // { value: '-dateSolic', label: 'Data' },
  { value: 'timeProcess', label: 'Tempo Processo' },
  // { value: '-timeProcess', label: 'Tempo Processo' },
  { value: 'totalTime', label: 'Tempo Total' },
  // { value: '-totalTime', label: 'Tempo Total' },
];
