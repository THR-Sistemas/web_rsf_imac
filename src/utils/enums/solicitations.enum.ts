export enum SolicitationEnum {
  'processo_aberto' = 'Processo Aberto',
  'aguardando_analise_técnica' = 'Aguardando Análise Técnica',
  'aguardando_ajjustes' = 'Aguardando Ajustes',
  'aguardado_aprovacao' = 'Aguardando Aprovação',
  'em_revisao' = 'Em Revisão',
  'aguardando_minuta' = 'Aguardando Minuta',
  'aguardando_analise_minuta' = 'Aguardando Análise da Minuta',
  'aguardando_revisao_minuta' = 'Aguardando Revisão da Minuta',
  'aguardando_aprovacao_minuta' = 'Aguardando Aprovação da Minuta',
  'aguardando_assinatura_eletronica' = 'Aguardando Assinatura Eletônica',
  'licenca_emitida' = 'Licença Emitida',
}

export const SolicitationEnumArray = Object.values(SolicitationEnum);
