import * as yup from 'yup';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useNavigate, useParams } from 'react-router-dom';
import ProtocolForm, { IProtocolForm } from 'components/ProtocolForm';
import { ROUTES } from 'utils/routes';
import { IProtocol } from 'types/Protocol';
import { getAllProtocols, putProtocol } from 'services/http/protocol';
import { ProtocolEnum } from 'utils/enums/protocols.enum';
import { IPaginate } from 'types/Pagination';

const rules = yup.object().shape({
  html: yup.string().required('Campo obrigatório.'),
});

const RegisterClosureTerm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);

  const {
    data: closureTermData,
    isLoading,
    isRefetching,
  } = useQuery<
    IPaginate<IProtocol>,
    AxiosError<ResponseErrors>,
    IPaginate<IProtocol>
  >(
    ['getAllProtocols'],
    () =>
      getAllProtocols({
        limit: 999,
        offset: 0,
        template_type: ProtocolEnum.TermosDeEncerramento,
      }),
    {
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const { mutateAsync: editClosureTerm } = useMutation<
    IProtocol,
    AxiosError<ResponseErrors>,
    IProtocol
  >((protocol) => putProtocol(id!, protocol), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Edição de Termo de Encerramento realizada com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          navigate(ROUTES.protocolCategories);
        },
      });
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const onSubmit = async (data: IProtocolForm) => {
    const dataCreation = {
      title: 'Termo de Encerramento',
      html: data.html,
      template_type: ProtocolEnum.TermosDeEncerramento,
    };

    editClosureTerm(dataCreation);
  };

  return (
    <ProtocolForm
      validationSchema={rules}
      onSubmit={onSubmit}
      protocolData={closureTermData?.results[0]}
      isLoading={isLoading}
      isRefetching={isRefetching}
      pageTitle="Minuta - Termo de Encerramento"
    />
  );
};

export { RegisterClosureTerm };
