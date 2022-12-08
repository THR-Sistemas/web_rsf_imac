import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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

interface PropertiesDataTable {
  id: number;
  requestDate: string;
  proccessNumber: string;
  proccess: string;
  status: string;
  request: (row: PropertiesDataTable) => JSX.Element;
  protocol: (row: PropertiesDataTable) => JSX.Element;
  license: (row: PropertiesDataTable) => JSX.Element;
  statusColumn: (row: PropertiesDataTable) => JSX.Element;
}

const Requests = () => {
  const [showSearchBarInMobile, setShowSearchBarInMobile] =
    useState<boolean>(false);
  const { isMobile } = useViewport();
  const [properties, setPropertires] = useState<Array<PropertiesDataTable>>([]);
  const [pages, setPages] = useState<Pagination>({
    currentPage: 0,
    totalPages: 1,
  });
  const navigate = useNavigate();

  const tableHeader: Array<TableHeader> = [
    { label: 'Data da solicitação' },
    { label: 'Número do Processo' },
    { label: 'Processo' },
    { label: 'Solicitação' },
    { label: 'Protocolo' },
    { label: 'Licença' },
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

  const displayLinkColumn = (row: PropertiesDataTable) => {
    if (!isMobile) {
      return (
        <Link to={`/${row.id}`}>
          <img src="/images/document_download_icon.svg"></img>
        </Link>
      );
    }

    return (
      <button
        className="w-full py-1 rounded-lg bg-blue-positive text-white"
        onClick={() => navigate(`/`)}
      >
        Detalhes
      </button>
    );
  };

  const displyStatusColumn = (row: PropertiesDataTable) => {
    return (
      <DefaultButton
        bg="green-check"
        width="100%"
        height="1.5rem"
        border="0px"
        borderRadius="0.5rem"
      >
        <Text color="white" fontWeight="bolder">
          {row.status}
        </Text>
      </DefaultButton>
    );
  };

  const fetchData = async (orderBy?: string) => {
    try {
      // const response = await axios.get(`approval-panel${orderBy ? `?order${orderBy}` : ''}`)

      const data: Array<PropertiesDataTable> = [];

      for (let index = 0; index < 10; index++) {
        const temp = {
          id: Math.round(Math.random() * 10000),
          requestDate: '10/10/2022',
          proccessNumber: '000000000000',
          proccess: 'Case de nome mocado ' + Math.round(Math.random() * 100),
          status: 'Enviado para aprovação',
          request: displayLinkColumn,
          protocol: displayLinkColumn,
          license: displayLinkColumn,
          statusColumn: displyStatusColumn,
        };

        data.push(temp);
      }

      setPropertires((previous) => [...previous, ...data]);

      const pagination = { currentPage: pages.currentPage + 1, totalPages: 10 };
      console.log(orderBy);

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
            MINHAS SOLICITAÇÕES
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
            'proccessNumber',
            'proccess',
            'request',
            'protocol',
            'license',
            'statusColumn',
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

export default Requests;
