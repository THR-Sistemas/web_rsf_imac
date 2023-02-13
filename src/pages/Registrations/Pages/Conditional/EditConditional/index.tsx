import * as yup from 'yup';
import ConditionalsForm, {
  IConditionalForm,
} from 'components/ConditionalsForm';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getConditionalById, putConditional } from 'services/http/conditional';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { IConditional } from 'types/Conditional';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';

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

const EditConditionals: React.FC = () => {
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);
  const { id } = useParams();

  const { data: conditionalData } = useQuery<
    IConditional,
    AxiosError<ResponseErrors>,
    IConditional
  >(['getConditionalById'], () => getConditionalById(id!), {
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  const { mutateAsync: editConditional, isLoading } = useMutation<
    Partial<IConditional>,
    AxiosError<ResponseErrors>,
    Partial<IConditional>
  >((conditional) => putConditional(id!, conditional), {
    onSuccess: (res) => {
      MySwal.fire({
        title: <p>Edição realizada com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          navigate(`/registrations/conditional/${res.category}`);
        },
      });

      console.log(res);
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
      category: conditionalData?.category.id,
    };

    editConditional(dataCreation as unknown as IConditional);
  };

  return (
    <>
      {isLoading ?? <LoadingModal />}
      <ConditionalsForm
        validationSchema={rules}
        onSubmit={onSubmit}
        conditionalData={conditionalData}
        pageTitle="Edição de Condicionante"
        buttonTitle="EDITAR"
        idButton={id!}
      />
    </>
  );
};

export default EditConditionals;
