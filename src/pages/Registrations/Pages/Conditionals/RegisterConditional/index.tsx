import * as yup from 'yup';
import ConditionalsForm, {
  IConditionalForm,
} from 'components/ConditionalsForm';
import { useParams } from 'react-router-dom';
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

const RegisterConditionals: React.FC = () => {
  // const navigate = useNavigate();
  const { id } = useParams();

  const onSubmit = async (data: IConditionalForm) => {
    console.log(data);

    const dataCreation = {
      type: data.type,
      deadline: data.deadline,
      frequency: data.frequency,
      file: data.file,
      category: id,
    };

    console.log(dataCreation);
  };

  return (
    <ConditionalsForm
      validationSchema={rules}
      onSubmit={onSubmit}
      pageTitle="Cadastro de Condicionante"
    />
  );
};

export default RegisterConditionals;
