import { SolicitationEnum } from './enums/solicitations.enum';

export const setColorAcordingToProcessStatus = (text: string) => {
  switch (text) {
    case SolicitationEnum.processo_aberto:
      return 'blue-secondary-200';
    case SolicitationEnum.em_revisao:
      return 'yellow-attention';
    case SolicitationEnum.licenca_emitida:
      return 'green-check';
    default:
      return 'dark-primary-400';
  }
};
