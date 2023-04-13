import * as yup from 'yup';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useNavigate } from 'react-router-dom';
import ProtocolForm, { IProtocolForm } from 'components/ProtocolForm';
import { ROUTES } from 'utils/routes';
import { IProtocol } from 'types/Protocol';
import {
  getAllProtocols,
  postProtocol,
  putProtocol,
} from 'services/http/protocol';
import { ProtocolEnum } from 'utils/enums/protocols.enum';
import { IPaginate } from 'types/Pagination';

const rules = yup.object().shape({
  html: yup.string().required('Campo obrigatório.'),
});

const RegisterCommitmentTerm: React.FC = () => {
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);

  const {
    data: commitmentTermData,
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
        template_type: ProtocolEnum.TermoDeCompromisso,
      }),
    {
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const { mutateAsync: createCommitmentTerm, isLoading: creationLoading } =
    useMutation<IProtocol, AxiosError<ResponseErrors>, IProtocol>(
      (protocol) => postProtocol(protocol),
      {
        onSuccess: () => {
          MySwal.fire({
            title: <p>Termo de Compromisso criado com sucesso!</p>,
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
      },
    );

  const { mutateAsync: editCommitmentTerm, isLoading: editingLoading } =
    useMutation<IProtocol, AxiosError<ResponseErrors>, IProtocol>(
      (protocol) => putProtocol(commitmentTermData?.results[0]?.id!, protocol),
      {
        onSuccess: () => {
          MySwal.fire({
            title: <p>Edição de Termo de Compromisso realizada com sucesso!</p>,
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
      },
    );

  const onSubmit = async (data: IProtocolForm) => {
    const dataCreation = {
      title: 'Termo de Compromisso',
      html: data.html,
      template_type: ProtocolEnum.TermoDeCompromisso,
    };

    if (
      commitmentTermData?.results &&
      commitmentTermData?.results?.length >= 1
    ) {
      editCommitmentTerm(dataCreation);
    } else {
      createCommitmentTerm(dataCreation);
    }
  };

  return (
    <ProtocolForm
      validationSchema={rules}
      onSubmit={onSubmit}
      protocolData={commitmentTermData?.results[0]}
      isLoading={isLoading}
      isRefetching={isRefetching}
      isCreationLoading={creationLoading}
      isEditingLoading={editingLoading}
      pageTitle="Minuta - Termo de Compromisso"
    />
  );
};

export { RegisterCommitmentTerm };
