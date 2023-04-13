export const setNextStatusAcordingToProcessStatus = (text?: string) => {
  switch (text) {
    case 'processo_aberto':
      return [
        {
          value: 'aguardando_analise_tecnica',
          label: 'Aguardando Análise Técnica',
        },
        { value: 'aguardando_ajustes', label: 'Aguardando Ajustes' },
        { value: 'aguardado_aprovacao', label: 'Aguardando Aprovação' },
      ];

    case 'aguardando_analise_tecnica':
      return [
        {
          value: 'aguardando_analise_tecnica',
          label: 'Aguardando Análise Técnica',
        },
        { value: 'aguardando_ajustes', label: 'Aguardando Ajustes' },
        { value: 'aguardado_aprovacao', label: 'Aguardando Aprovação' },
      ];

    case 'aguardando_ajustes':
      return [
        {
          value: 'aguardando_analise_tecnica',
          label: 'Aguardando Análise Técnica',
        },
      ];

    case 'aguardado_aprovacao':
      return [
        { value: 'em_revisao', label: 'Em Revisão' },
        { value: 'aguardando_minuta', label: 'Aguardando Minuta' },
      ];

    case 'em_revisao':
      return [{ value: 'aguardado_aprovacao', label: 'Aguardando Aprovação' }];

    case 'aguardando_minuta':
      return [
        {
          value: 'aguardando_analise_minuta',
          label: 'Aguardando Análise da Minuta',
        },
        {
          value: 'aguardando_revisao_minuta',
          label: 'Aguardando Revisão da Minuta',
        },
      ];

    case 'aguardando_analise_minuta':
      return [
        {
          value: 'aguardando_analise_minuta',
          label: 'Aguardando Análise da Minuta',
        },
        { value: 'aguardando_ajustes', label: 'Aguardando Ajustes' },
        {
          value: 'aguardando_revisao_minuta',
          label: 'Aguardando Revisão da Minuta',
        },
      ];

    case 'aguardando_revisao_minuta':
      return [
        {
          value: 'aguardando_analise_minuta',
          label: 'Aguardando Análise da Minuta',
        },
      ];

    case 'aguardando_aprovacao_minuta':
      return [
        {
          value: 'aguardando_revisao_minuta',
          label: 'Aguardando Revisão da Minuta',
        },
        {
          value: 'aguardando_assinatura_eletronica',
          label: 'Aguardando Assinatura Eletônica',
        },
      ];

    case 'aguardando_assinatura_eletronica':
      return [
        {
          value: 'aguardando_revisao_minuta',
          label: 'Aguardando Revisão da Minuta',
        },
        { value: 'licenca_emitida', label: 'Licença Emitida' },
      ];

    default:
      return [];
  }
};
