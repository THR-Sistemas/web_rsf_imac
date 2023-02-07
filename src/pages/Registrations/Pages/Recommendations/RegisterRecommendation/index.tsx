import * as yup from 'yup';
import RecommendationForm, {
  IRecommendationForm,
} from 'components/RecommendationForm';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { postRecommendation } from 'services/http/recommendation';
import { IRecommendation } from 'types/Recommendation';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useNavigate } from 'react-router-dom';

const rules = yup.object().shape({
  title: yup.string().required('Campo obrigatório.'),
  file: yup.string().required('Campo obrigatório.'),
});

const RegisterRecommendation: React.FC = () => {
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);

  const { mutateAsync: createRecommendation } = useMutation<
    IRecommendation,
    AxiosError<ResponseErrors>,
    IRecommendation
  >((recommendation) => postRecommendation(recommendation), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Cadastro realizado com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          navigate('/registrations');
        },
      });
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const onSubmit = async (data: IRecommendationForm) => {
    const dataCreation = {
      title: data.title,
      file: data.file,
    };

    createRecommendation(dataCreation);
  };

  return (
    <RecommendationForm
      validationSchema={rules}
      onSubmit={onSubmit}
      pageTitle="Cadastro de Recomendação"
      buttonTitle="CADASTRAR"
    />
  );
};

export default RegisterRecommendation;
