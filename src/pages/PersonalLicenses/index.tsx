/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from 'components/SearchBar';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import DataTable from 'components/Tables/DataTable';
import { Pagination, TableHeader } from 'components/Tables/DataTable/types';
import useViewport from '../../hooks/useViewPort';
import DefaultButton from 'components/styled/Buttons/DefaultButton';

interface PropertiesDataTable {
  id: number;
  issueDate: string;
  proccessNumber: string;
  dueDate: string;
  license: (row: PropertiesDataTable) => JSX.Element;
  status: string;
  requestRenewal: (row: PropertiesDataTable) => JSX.Element;
}

const PersonalLicenses = () => {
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
    { label: 'Data da emissão' },
    { label: 'Número do Processo' },
    { label: 'Data de vencimento' },
    { label: 'Licença' },
    { label: 'Status' },
    { label: 'Solicitar Renovação' },
  ];

  const handleSearchTerm = async (searchTerm: string) => {
    try {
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
          <img
            src="/images/document_download_icon.svg"
            alt="Download icon"
          ></img>
        </Link>
      );
    }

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
        // className="w-full py-1 rounded-lg bg-blue-positive text-white"
        onClick={() => navigate(`/`)}
      >
        Detalhes
      </DefaultButton>
    );
  };

  const displayRequestRenewalColumn = () => {
    return (
      <Flex
        justifyContent="center"
        alignItems="center"
        width="50%"
        height="100%"
        bg="dark-primary-100"
        border="0px"
        borderRadius="1rem"
        cursor="pointer"
      >
        <Img src="/images/update_icon.svg" cursor="pointer" />
      </Flex>
    );
  };

  const fetchData = async (orderBy?: string) => {
    try {
      // const response = await axios.get(`approval-panel${orderBy ? `?order${orderBy}` : ''}`)

      const data: Array<PropertiesDataTable> = [];

      for (let index = 0; index < 10; index++) {
        const temp = {
          id: Math.round(Math.random() * 10000),
          issueDate: '10/10/2022',
          proccessNumber: '000000000000',
          dueDate: '10/10/2022',
          license: displayLinkColumn,
          status: 'Vencida',
          requestRenewal: displayRequestRenewalColumn,
        };

        data.push(temp);
      }

      setPropertires((previous) => [...previous, ...data]);

      const pagination = { currentPage: pages.currentPage + 1, totalPages: 10 };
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
            Minhas Licenças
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
            'issueDate',
            'proccessNumber',
            'dueDate',
            'license',
            'status',
            'requestRenewal',
          ]}
          fetchData={fetchData}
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

export default PersonalLicenses;
