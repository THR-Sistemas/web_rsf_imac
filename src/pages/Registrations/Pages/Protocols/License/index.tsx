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

const RegisterLicense: React.FC = () => {
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);

  const {
    data: licenseData,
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
        template_type: ProtocolEnum.Licenca,
      }),
    {
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const { mutateAsync: createLicense, isLoading: creationLoading } =
    useMutation<IProtocol, AxiosError<ResponseErrors>, IProtocol>(
      (protocol) => postProtocol(protocol),
      {
        onSuccess: () => {
          MySwal.fire({
            title: <p>Licença criada com sucesso!</p>,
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

  const { mutateAsync: editLicense, isLoading: editingLoading } = useMutation<
    IProtocol,
    AxiosError<ResponseErrors>,
    IProtocol
  >((protocol) => putProtocol(licenseData?.results[0]?.id!, protocol), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Edição de Licença realizada com sucesso!</p>,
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
      title: 'Licença',
      html: data.html,
      template_type: ProtocolEnum.Licenca,
    };

    if (licenseData?.results && licenseData?.results?.length >= 1) {
      editLicense(dataCreation);
    } else {
      createLicense(dataCreation);
    }
  };

  return (
    <ProtocolForm
      validationSchema={rules}
      onSubmit={onSubmit}
      protocolData={licenseData?.results[0]}
      isLoading={isLoading}
      isRefetching={isRefetching}
      isCreationLoading={creationLoading}
      isEditingLoading={editingLoading}
      pageTitle="Minuta - Licença"
    />
  );
};

export { RegisterLicense };
