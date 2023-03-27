/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProperties } from 'services/http/properties';
import SearchBar from '../../components/SearchBar';
import DefaultButton from '../../components/styled/Buttons/DefaultButton';
import Div from '../../components/styled/Containers/Div';
import Flex from '../../components/styled/Containers/Flex';
import Img from '../../components/styled/Images/Img';
import Text from '../../components/styled/Texts/Text';
import DataTable from '../../components/Tables/DataTable';
import {
  Pagination,
  TableHeader,
} from '../../components/Tables/DataTable/types';
import useViewport from '../../hooks/useViewPort';
import { format } from 'date-fns';
import { AuthContext } from 'contexts/Auth/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { IPaginate } from 'types/Pagination';
import { IProperties } from 'types/Properties';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { ROUTES } from 'utils/routes';

interface PropertiesDataTable {
  id: string;
  is_partial: boolean;
  registerDate: string;
  carCae: string;
  name: string;
  type: string;
  city: string;
  register: (row: PropertiesDataTable) => JSX.Element;
  requestLicense: (row: PropertiesDataTable) => JSX.Element;
}

const Properties = () => {
  const [showSearchBarInMobile, setShowSearchBarInMobile] =
    useState<boolean>(false);
  const { isMobile } = useViewport();
  const [properties, setProperties] = useState<Array<PropertiesDataTable>>([]);
  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const navigate = useNavigate();
  const maxRowNumber = 10;
  const { getUser } = useContext(AuthContext);

  const tableHeader: Array<TableHeader> = [
    { label: 'Data de registro' },
    { label: 'CAR/CAE' },
    { label: 'Nome' },
    { label: 'Tipo' },
    { label: 'Cidade' },
    { label: 'Cadastro' },
    { label: 'Solicitar Licença' },
  ];

  const handleSearchTerm = async (searchTerm: string) => {
    try {
      // const response = await axios.get(`approval-panel?term${searchTerm}`)
      // approvalItems(response.data)
    } catch (error) {
      // Handle response error
    }
  };

  const register = (row: PropertiesDataTable) => {
    if (!isMobile) {
      if (row.is_partial) {
        return (
          <Link
            style={{ marginLeft: '2px' }}
            to={ROUTES.editPropertyForm(row.id)}
          >
            <img src="/icons/editarIcon.png" alt="Editar"></img>
          </Link>
        );
      }

      return (
        <Link to={ROUTES.viewPropertyForm(row.id)}>
          <img
            src="/icons/document_download_icon.svg"
            alt="Download Icon"
          ></img>
        </Link>
      );
    }

    if (row.is_partial) {
      return (
        <Link
          style={{ marginLeft: '2px' }}
          to={ROUTES.editPropertyForm(row.id)}
        >
          <img src="/icons/editarIcon.png" alt="Editar"></img>
        </Link>
      );
    }

    return (
      <DefaultButton
        className="w-full py-1 rounded-lg bg-blue-positive text-white"
        onClick={() => navigate(ROUTES.viewPropertyForm(row.id))}
      >
        Detalhes
      </DefaultButton>
    );
  };

  const requestLicense = (row: PropertiesDataTable) => {
    if (row.is_partial) {
      return (
        <DefaultButton
          width="100%"
          height="2rem"
          py="0.25rem"
          borderRadius="1rem"
          bg="dark-primary-200"
          color="white"
          fontSize={{
            xxsm: '0.75rem',
            xsm: '0.75rem',
            sm: '0.75rem',
            md: '0.75rem',
            lg: '0.9rem',
          }}
          border="none"
          cursor="not-allowed"
          disabled
        >
          Finalize o cadastro...
        </DefaultButton>
      );
    }

    if (!isMobile) {
      return (
        <DefaultButton
          width="100%"
          height="2rem"
          py="0.25rem"
          borderRadius="1rem"
          bg="green-primary-200"
          color="white"
          fontSize={{
            xxsm: '0.75rem',
            xsm: '0.75rem',
            sm: '0.75rem',
            md: '0.9rem',
          }}
          border="none"
          cursor="pointer"
          onClick={() => navigate(`/properties/${row.id}/licenses`)}
        >
          SOLICITAR
        </DefaultButton>
      );
    }

    return (
      <DefaultButton
        width="100%"
        py="0.25rem"
        borderRadius="1rem"
        bg="green-primary-200"
        color="white"
        border="0px"
        fontSize={{
          xxsm: '0.75rem',
          xsm: '0.75rem',
          sm: '0.75rem',
          md: '0.9rem',
        }}
        // onClick={() => navigate(`/`)}
        onClick={() => navigate(`/properties/${row.id}/licenses`)}
      >
        SOLICITAR
      </DefaultButton>
    );
  };

  const { isLoading: getPropertiesLoading, isRefetching } = useQuery<
    IPaginate<IProperties>,
    AxiosError<ResponseErrors>,
    IPaginate<IProperties>
  >(
    ['propertiesList', pages],
    () =>
      getProperties({
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
      }),
    {
      onSuccess: (res) => {
        const dataForTable: Array<PropertiesDataTable> = [];
        res?.results.forEach(
          ({
            id,
            creation_date,
            car_number,
            cae_number,
            name,
            type,
            city,
            is_partial,
          }) => {
            const temp = {
              id,
              registerDate: format(new Date(creation_date), 'dd/MM/yyyy'),
              carCae: car_number || cae_number || '',
              name,
              type: type === 'U' ? 'Urbana' : 'Rural',
              city,
              register,
              requestLicense,
              is_partial,
            };

            dataForTable.push(temp);
          },
          setProperties(dataForTable),
        );
        setPages({
          currentPage: pages.currentPage,
          totalPages: Math.ceil(res?.count / maxRowNumber),
        });
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  return (
    <>
      {(getPropertiesLoading || isRefetching) && <LoadingModal />}
      <Div width="100%" px="1.25rem">
        <Flex
          width="100%"
          my="1rem"
          justifyContent="space-between"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
          alignItems="center"
        >
          <Div />
          <Text
            as="h1"
            color="green-primary-700"
            ml={{
              lg: '10rem',
              xl: '15rem',
            }}
            fontSize={{
              xxsm: '1.2rem',
              xsm: '1.5rem',
              sm: '1.7rem',
              lg: '2rem',
            }}
            textAlign="center"
          >
            {getUser()?.is_superuser ? 'Propriedades' : 'Minhas Propriedades'}
          </Text>

          <Flex
            alignItems="center"
            mt={{ xxsm: '1rem', xsm: '1rem', md: '0rem' }}
          >
            <SearchBar
              handleSearch={handleSearchTerm}
              activeOnMobile={setShowSearchBarInMobile}
              isActiveOnMobile={showSearchBarInMobile}
            />
          </Flex>
        </Flex>
      </Div>
      <Div as="div"></Div>
      <Div width="100%" px={`${showSearchBarInMobile ? '1.25rem' : '2rem'}`}>
        <DataTable
          tableHeader={tableHeader}
          tableData={properties}
          columns={[
            'registerDate',
            'carCae',
            'name',
            'type',
            'city',
            'register',
            'requestLicense',
          ]}
          hasPagination={true}
          pagination={pages}
          setPagination={setPages}
        ></DataTable>
      </Div>
      <Flex
        width="100%"
        justifyContent="center"
        mt="1.25rem"
        mb={{
          xxsm: '1rem',
          xsm: '1rem',
          md: '0rem',
        }}
      >
        <Div></Div>
        <DefaultButton
          width={{
            xxsm: '12rem',
            xsm: '18rem',
            sm: '20rem',
            md: '26rem',
          }}
          height="2.5rem"
          bg="green-primary-300"
          color="white"
          border="0px"
          borderRadius="2rem"
          fontSize={{
            xxsm: '0.75rem',
            xsm: '0.75rem',
            sm: '0.75rem',
            md: '0.9rem',
          }}
          letterSpacing="0.25rem"
          padding="0.5rem"
          fontWeight="100"
          cursor="pointer"
          onClick={() => navigate('/register/property')}
        >
          CADASTRAR PROPRIEDADE
        </DefaultButton>
        <Img
          src="/icons/brasil_icon.svg"
          position="absolute"
          right="2rem"
          bottom="1rem"
          display={{
            xxsm: 'none',
            xsm: 'none',
            md: 'inline',
          }}
        />
      </Flex>
    </>
  );
};

export default Properties;
