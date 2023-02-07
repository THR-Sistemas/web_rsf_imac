import * as yup from 'yup';
import RecommendationForm, {
  IRecommendationForm,
} from 'components/RecommendationForm';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { IRecommendation } from 'types/Recommendation';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useNavigate, useParams } from 'react-router-dom';
import {
  getRecommendationById,
  putRecommendation,
} from 'services/http/recommendation';
import { LoadingModal } from 'components/LoadingModal';

const rules = yup.object().shape({
  title: yup.string().required('Campo obrigatório.'),
  file: yup.string().required('Campo obrigatório.'),
});

const EditRecommendation: React.FC = () => {
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);
  const { id } = useParams();

  const { data: recommendationData, isLoading } = useQuery<
    IRecommendation,
    AxiosError<ResponseErrors>,
    IRecommendation
  >(['getRecommendationById'], () => getRecommendationById(id!), {
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  const { mutateAsync: editRecommendation } = useMutation<
    IRecommendation,
    AxiosError<ResponseErrors>,
    IRecommendation
  >((recommendation) => putRecommendation(id!, recommendation), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Edição realizada com sucesso!</p>,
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

    editRecommendation(dataCreation);
  };

  return (
    <>
      {isLoading ?? <LoadingModal />}
      <RecommendationForm
        validationSchema={rules}
        onSubmit={onSubmit}
        recommendationData={recommendationData}
        pageTitle="Edição de Recomendação"
        buttonTitle="EDITAR"
      />
    </>
  );
};

export default EditRecommendation;
