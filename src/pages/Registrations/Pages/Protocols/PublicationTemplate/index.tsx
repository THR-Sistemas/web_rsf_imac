/* eslint-disable @typescript-eslint/no-unused-vars */
import * as yup from 'yup';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useNavigate } from 'react-router-dom';
import ProtocolForm, { IProtocolForm } from 'components/ProtocolForm';

const rules = yup.object().shape({
  file: yup.string().required('Campo obrigatório.'),
});

const RegisterPublicationTemplate: React.FC = () => {
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);

  // const { mutateAsync: createPublicationTemplate } = useMutation<
  //   IRecommendation,
  //   AxiosError<ResponseErrors>,
  //   Pick<IRecommendation, 'file'>
  // >((recommendation) => postRecommendation(recommendation), {
  //   onSuccess: () => {
  //     MySwal.fire({
  //       title: <p>Cadastro realizado com sucesso!</p>,
  //       icon: 'success',
  //       showConfirmButton: true,
  //       didClose: () => {
  //         navigate('/registrations/recommendation/');
  //       },
  //     });
  //   },
  //   onError: (error) => {
  //     toast.error(parseErrors(error));
  //   },
  // });

  const onSubmit = async (data: IProtocolForm) => {
    const dataCreation = {
      file: data.file,
    };

    console.log(data);

    // createPublicationTemplate(dataCreation);
  };

  return (
    <ProtocolForm
      validationSchema={rules}
      onSubmit={onSubmit}
      pageTitle="Minuta - Modelo de Publicação"
    />
  );
};

export { RegisterPublicationTemplate };
