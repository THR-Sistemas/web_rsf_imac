import * as yup from 'yup';
import ConditionalsForm, {
  IConditionalForm,
} from 'components/ConditionalsForm';
// import { useNavigate } from 'react-router-dom';

const rules = yup.object().shape({
  file: yup.string().required('Campo obrigatório.'),
  deadline: yup
    .number()
    .typeError('Campo obrigatório.')
    .required('Campo obrigatório.'),
  type: yup.string().nullable().required('Campo obrigatório.'),
  frequency: yup
    .number()
    .typeError('Campo obrigatório.')
    .required('Campo obrigatório.'),
});

const EditConditionals: React.FC = () => {
  // const navigate = useNavigate();

  const onSubmit = async (data: IConditionalForm) => {
    console.log(data);

    const dataCreation = {
      type: data.type,
      deadline: data.deadline,
      frequency: data.frequency,
      file: data.file,
      category: 'njabfbfe0300r2hf0',
    };

    console.log(dataCreation);
  };

  return (
    <ConditionalsForm
      validationSchema={rules}
      onSubmit={onSubmit}
      pageTitle="Edição de Condicionante"
    />
  );
};

export default EditConditionals;
