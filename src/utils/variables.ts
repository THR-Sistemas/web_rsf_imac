export interface IVariable {
  value: string;
  label: string;
}

export const Variables: IVariable[] = [
  { value: '{{DATA}}', label: 'Data' },
  { value: '{{PRESIDENTE}}', label: 'Presidente' },
  { value: '{{DATA}}', label: 'Data' },
  { value: '{{TIPOLOGIA_LICENCA}}', label: 'Tipologia da Licença' },
  { value: '{{NUMERO_LICENCA}}', label: 'Número da Licença' },
  { value: '{{ATIVIDADE}}', label: 'Atividade' },
  { value: '{{VIGENCIA}}', label: 'Vigência da Licença' },
  { value: '{{NOME_PROPRIEDADE}}', label: 'Nome (Propriedade)' },
  { value: '{{CPF_CNPJ}}', label: 'CPF/CNPJ' },
  { value: '{{IE}}', label: 'IE' },
  { value: '{{ENDERECO}}', label: 'Endereço (Propriedade)' },
  { value: '{{NUMERO}}', label: 'Número (Propriedade)' },
  { value: '{{BAIRRO}}', label: 'Bairro (Propriedade)' },
  { value: '{{COMPLEMENTO}}', label: 'Complemento (Propriedade)' },
  { value: '{{CIDADE}}', label: 'Cidade (Propriedade)' },
  { value: '{{UF}}', label: 'UF (Propriedade)' },
  {
    value: '{{NOME_REPRESENTANTE_LEGAL}}',
    label: 'Nome (Representante Legal)',
  },
  {
    value: '{{FUNCAO_REPRESENTANTE_LEGAL}}',
    label: 'Função (Representante Legal)',
  },
  { value: '{{RG_REPRESENTANTE_LEGAL}}', label: 'RG (Representante Legal)' },
  {
    value: '{{CPF_CNPJ_REPRESENTANTE_LEGAL}}',
    label: 'CPF/CNPJ (Representante Legal)',
  },
  {
    value: '{{ENDERECO_REPRESENTANTE_LEGAL}}',
    label: 'Endereço (Representante Legal)',
  },
  {
    value: '{{NUMERO_REPRESENTANTE_LEGAL}}',
    label: 'Número (Representante Legal)',
  },
  {
    value: '{{BAIRRO_REPRESENTANTE_LEGAL}}',
    label: 'Bairro (Representante Legal)',
  },
  {
    value: '{{COMPLEMENTO_REPRESENTANTE_LEGAL}}',
    label: 'Complemento (Representante Legal)',
  },
  {
    value: '{{CIDADE_REPRESENTANTE_LEGAL}}',
    label: 'Cidade (Representante Legal)',
  },
  { value: '{{UF_REPRESENTANTE_LEGAL}}', label: 'UF (Representante Legal)' },
];
