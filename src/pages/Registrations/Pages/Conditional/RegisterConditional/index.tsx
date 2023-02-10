import * as yup from 'yup';
import ConditionalsForm, {
  IConditionalForm,
} from 'components/ConditionalsForm';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { IConditional } from 'types/Conditional';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { postConditional } from 'services/http/conditional';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';

const rules = yup.object().shape({
  file: yup.string().required('Campo obrigatório.'),
  deadline: yup
    .number()

    .typeError('Campo obrigatório.')
    .required('Campo obrigatório.'),
  type: yup.string().nullable().required('Campo obrigatório.'),
  frequency: yup
    .number()
    .max(99, 'O valor não pode ser maior que 99')
    .typeError('Campo obrigatório.')
    .required('Campo obrigatório.'),
});

const RegisterConditionals: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const MySwal = withReactContent(Swal);

  const { mutateAsync: createConditional } = useMutation<
    Partial<IConditional>,
    AxiosError<ResponseErrors>,
    Partial<IConditional>
  >((conditional) => postConditional(conditional), {
    onSuccess: (res) => {
      MySwal.fire({
        title: <p>Cadastro realizado com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          navigate(`/registrations/conditional/${res.category}`);
        },
      });
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const onSubmit = async (data: IConditionalForm) => {
    const dataCreation = {
      type: data.type,
      deadline: data.deadline,
      frequency: data.frequency,
      file: data.file,
      category: id,
    };

    createConditional(dataCreation as unknown as IConditional);
  };

  return (
    <ConditionalsForm
      validationSchema={rules}
      onSubmit={onSubmit}
      pageTitle="Cadastro de Condicionante"
      buttonTitle="CADASTRAR"
      idButton={id!}
    />
  );
};

export default RegisterConditionals;
