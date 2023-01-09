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
    currentPage: 0,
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
      console.log(searchTerm);
      // const response = await axios.get(`approval-panel?term${searchTerm}`)

      // approvalItems(response.data)
    } catch (error) {
      // Handle response error
    }
  };

  const fetchData = async (orderBy?: string) => {
    try {
      const response = await getPropertyLicenses({
        property: id,
        limit: maxRowNumber,
        offset: pages.currentPage * maxRowNumber,
      });

      const data: Array<PropertyLicenseDataTable> = [];

      response?.results.forEach(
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

          data.push(temp);
        },
      );

      setPropertires((previous) => [...previous, ...data]);

      const pagination = {
        currentPage: pages.currentPage + 1,
        totalPages: Math.ceil(+response?.count / maxRowNumber),
      };
      console.log(orderBy);
      console.log(pages);
      console.log(data);
      console.log(response);
      console.log(properties);
      console.log(pagination);
      console.log(maxRowNumber);

      // if (orderBy) {
      //   setPropertires(data)
      // } else {
      //   setPropertires(prevState => [...prevState, ...data])
      // }

      setPages({
        currentPage: pagination.currentPage,
        totalPages: pagination.totalPages,
      });
    } catch (error) {
      //
    }
  };

  return (
    <>
      <Div width="100%" px="1.25rem">
        <Flex
          width="100%"
          my="1rem"
          justifyContent="space-between"
          flexDirection={{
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
              xsm: '1.5rem',
              sm: '1.7rem',
              lg: '2rem',
            }}
            textAlign="center"
          >
            Licenças da Propriedade
          </Text>

          <Flex alignItems="center" mt={{ xsm: '1rem', md: '0rem' }}>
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
          fetchData={fetchData}
          pagination={pages}
          setPagination={setPages}
        ></DataTable>
      </Div>
      <Flex
        width="100%"
        justifyContent="center"
        mt="1.25rem"
        mb={{
          xsm: '1rem',
          md: '0rem',
        }}
      >
        <Div></Div>
        <DefaultButton
          width={{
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
            xsm: 'none',
            md: 'inline',
          }}
        />
      </Flex>
    </>
  );
};

export default PropertyLicenses;
