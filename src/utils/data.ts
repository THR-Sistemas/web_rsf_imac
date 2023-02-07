export const formataDataBanco = (strData: string) => {
  // ARRAY PARA OS VALORES DE DIA/MÊS/ANO
  var arrayData = strData.split('/');

  var ano = arrayData[2];
  var mes = arrayData[1];
  var dia = arrayData[0];

  // MONTA A DATA NO PADRÃO BRASILEIRO
  var novaData = ano + '-' + mes + '-' + dia;

  console.log('data formatada ' + novaData);

  // RETORNA O VALOR DA NOVA DATA
  return novaData;
};

export const desformataDataBanco = (strData: string) => {
  // ARRAY PARA OS VALORES DE DIA/MÊS/ANO
  var arrayData = strData.split('-');

  var ano = arrayData[0];
  var mes = arrayData[1];
  var dia = arrayData[2];

  // MONTA A DATA NO PADRÃO BRASILEIRO
  var novaData = dia + '/' + mes + '/' + ano;

  console.log('data formatada ' + novaData);

  // RETORNA O VALOR DA NOVA DATA
  return novaData;
};
