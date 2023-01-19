/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPropertyLicenses } from 'services/http/properties';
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
import { format } from 'date-fns';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { IPaginate } from 'types/Pagination';
import { IPropertyLicenses } from 'types/Properties';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';

interface PropertyLicenseDataTable {
  id: string;
  requestDate: string;
  licenseTypology: string;
  activity: string;
  dueDate: string;
  status: string;
}

const PropertyLicenses = () => {
  const [showSearchBarInMobile, setShowSearchBarInMobile] =
    useState<boolean>(false);
  const [properties, setPropertires] = useState<
    Array<PropertyLicenseDataTable>
  >([]);
  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const navigate = useNavigate();
  const { id } = useParams();
  const maxRowNumber = 10;

  const tableHeader: Array<TableHeader> = [
    { label: 'Data da Solicitação' },
    { label: 'Tipologia da Licença' },
    { label: 'Atividade' },
    { label: 'Data de Vencimento' },
    { label: 'Status' },
  ];

  const handleSearchTerm = async (searchTerm: string) => {
    try {
      // const response = await axios.get(`approval-panel?term${searchTerm}`)
      // approvalItems(response.data)
    } catch (error) {
      // Handle response error
    }
  };

  const {
    data,
    isLoading: getPropertyLicensesLoading,
    isRefetching,
    refetch,
  } = useQuery<
    IPaginate<IPropertyLicenses>,
    AxiosError<ResponseErrors>,
    IPaginate<IPropertyLicenses>
  >(
    ['propertyLicensesList', pages],
    () =>
      getPropertyLicenses({
        property: id,
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
      }),
    {
      onSuccess: (res) => {
        const dataForTable: Array<PropertyLicenseDataTable> = [];
        res?.results.forEach(
          ({
            id: responseId,
            creation_date,
            modified_date,
            typology,
            activity,
          }) => {
            const temp: PropertyLicenseDataTable = {
              id: responseId,
              requestDate: format(new Date(creation_date), 'dd/MM/yyyy'),
              licenseTypology: typology?.name,
              activity: activity?.name,
              dueDate: format(new Date(modified_date), 'dd/MM/yyyy'),
              status: 'Pendente',
            };

            dataForTable.push(temp);
          },
          setPropertires(dataForTable),
        );

        setPages({
          currentPage: pages.currentPage,
          totalPages: Math.ceil(+res?.count / maxRowNumber),
        });
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  return (
    <>
      {(getPropertyLicensesLoading || isRefetching) && <LoadingModal />}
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
              xxsm: '1.5rem',
              xsm: '1.5rem',
              sm: '1.7rem',
              lg: '2rem',
            }}
            textAlign="center"
          >
            Licenças da Propriedade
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
            'requestDate',
            'licenseTypology',
            'activity',
            'dueDate',
            'status',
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
            xxsm: '19rem',
            xsm: '19rem',
            sm: '21rem',
            md: '25rem',
          }}
          height="2.75rem"
          bg="green-primary-700"
          color="white"
          border="0px"
          borderRadius="2rem"
          letterSpacing="0.25rem"
          fontWeight="100"
          fontSize={{
            xxsm: '0.75rem',
            xsm: '0.75rem',
            sm: '0.75rem',
            md: '0.9rem',
          }}
          cursor="pointer"
          onClick={() => navigate(`/properties/${id}/licenses/register`)}
        >
          SOLICITAR NOVA LICENÇA
        </DefaultButton>
        <Img
          src="/images/brasil_icon.svg"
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

export default PropertyLicenses;
