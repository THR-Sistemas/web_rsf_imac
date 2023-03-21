import { ICategory, IConditional } from 'types/Conditional';
import { IRecommendation } from 'types/Recommendation';
import { ISelectOption } from 'types/Select';

export const generateRecommendationAndConditionalsText = (
  conditionalCategory: ISelectOption<ICategory>,
  recommendations?: ISelectOption<IRecommendation>[],
  conditionals?: ISelectOption<IConditional>[],
) => {
  let recommendationsText = '';
  let conditionalsText = '';

  if (recommendations)
    recommendations?.forEach((recommendation) => {
      recommendationsText =
        recommendationsText + `<p>${recommendation.value.code_str}</p>`;
    });

  if (conditionals)
    conditionals?.forEach((conditional) => {
      conditionalsText =
        conditionalsText +
        `<p>
            <p>
                <b>Categoria: </b> 
                ${conditionalCategory.label} 
            </p> 
            
            <p> 
                <b>Descrição:</b> 
                ${conditional.value.file} 
            </p> 
            
            <p> 
                <b>Prazo:</b> 
                ${conditional.value.deadline} ${conditional.value.type_name} 
            </p> 
            <p>
                <b>Periodicidade:</b> 
                ${conditional.value.frequency}
            </p>
        </p> 
        <br />`;
    });

  const text = `
    <h1> Recomendações </h1>
    ${recommendationsText}
    <br />
    <h1> Condicionantes </h1>
    ${conditionalsText}
    `;

  return text;
};
