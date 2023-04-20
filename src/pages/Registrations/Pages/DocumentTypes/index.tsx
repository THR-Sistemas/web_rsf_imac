import React from 'react';
// import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import { Link, useNavigate } from 'react-router-dom';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import GridNone from 'components/styled/Containers/GridNone';

//TODO: DISCUSS ABOUT THIS VALUES, THEY HAVE BIG IMPACT IN OTHER PROCESS OF THE APPLICATION, THIS ENTITY CANNOT BE ADDED OR REMOVED
//PENDING: bACKEND INTEGRATION, DOES NOT EXISTS A PLACE FOR SAVE THESE FILES

// interface DocumentTypeListItem {
//   id?: number;
//   type?: number;
//   name?: string;
//   active?: boolean;
// }

const DocumentTypes = () => {
  // const [documentTypes, setDocumentTypes] = useState<
  //   Array<DocumentTypeListItem>
  // >([
  //   { id: 1, type: 1, name: 'Processo', active: true },
  //   { id: 2, type: 2, name: 'Proprietário', active: true },
  //   { id: 3, type: 3, name: 'CAE', active: true },
  //   { id: 4, type: 4, name: 'CAPR', active: true },
  //   { id: 5, type: 5, name: 'Oficio', active: true },
  //   { id: 6, type: 6, name: 'Parecer Técnico', active: true },
  //   { id: 7, type: 7, name: 'Posse', active: true },
  // ]);

  const documentTypes = [
    // {
    //   id: SupportTableEnum.Processo,
    //   type: SupportTableEnum.Processo,
    //   name: 'Processo',
    //   active: true,
    // },
    {
      id: SupportTableEnum.Proprietario,
      type: SupportTableEnum.Proprietario,
      name: 'Proprietário',
      active: true,
    },
    // {
    //   id: SupportTableEnum.CAE,
    //   type: SupportTableEnum.CAE,
    //   name: 'CAE',
    //   active: true,
    // },
    // {
    //   id: SupportTableEnum.CAPR,
    //   type: SupportTableEnum.CAPR,
    //   name: 'CAPR',
    //   active: true,
    // },
    // {
    //   id: SupportTableEnum.Oficio,
    //   type: SupportTableEnum.Oficio,
    //   name: 'Oficio',
    //   active: true,
    // },
    // {
    //   id: SupportTableEnum.ParecerTecnico,
    //   type: SupportTableEnum.ParecerTecnico,
    //   name: 'Parecer Técnico',
    //   active: true,
    // },
    // {
    //   id: SupportTableEnum.Posse,
    //   type: SupportTableEnum.Posse,
    //   name: 'Posse',
    //   active: true,
    // },
  ];

  const navigate = useNavigate();

  // const updateDocumentTypeStatus = async (id: number, index: number) => {
  //   try {
  //     // const { status } = await axios.patch(
  //     //   `${process.env.REACT_APP_BACKEND_URL}temp/${id}`,
  //     // );

  //     // if (status !== 200) {
  //     //   throw Error('Ocorreu um erro ao tentar editar o Tipo de Documento');
  //     // }

  //     const changedDocumentTypes = [...documentTypes];
  //     const updatedDocumentType = { ...documentTypes[index] };

  //     updatedDocumentType.active = !updatedDocumentType.active;
  //     changedDocumentTypes.splice(index, 1, updatedDocumentType);

  //     setDocumentTypes(changedDocumentTypes);
  //   } catch (error) {}
  // };

  return (
    <Div minHeight="90vh" overflowY="hidden">
      <Text
        as="h1"
        // mt={{
        //   xsm: '1rem',
        //   sm: '2rem',
        //   '2xl': '3rem',
        // }}
        my="2rem"
        mb="3rem"
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Tipos de Documentos
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center">
        <Div as="table" width="80%">
          <Div
            as="thead"
            display={{
              // xxsm: 'none',
              // xsm: 'none',
              md: 'grid',
            }}
            pb="0.5rem"
            borderBottom="1px solid #353D49"
          >
            <Flex
              as="tr"
              mb="1rem"
              flexDirection={{
                xxsm: 'column',
                xsm: 'column',
                md: 'row',
              }}
            >
              <Div as="td" mr="0.25rem">
                <Link
                  to="/registrations/parameterizations"
                  style={{
                    textDecoration: 'none',
                    color: '#909AAA',
                    fontWeight: '700',
                  }}
                >
                  Parametrizações
                </Link>
              </Div>
              <Div as="td">
                <Img
                  src="/icons/chevron_left.svg"
                  style={{
                    transform: 'rotate(180deg)',
                  }}
                />
              </Div>
              <Div as="td" ml="0.25rem">
                <Text fontWeight="700">Tipos de Documento</Text>
              </Div>
            </Flex>
            <GridNone as="tr" gridTemplateColumns="repeat(3, 1fr)">
              <Div as="th" justifySelf="start">
                Tipo do Documento
              </Div>
              <Div as="th" justifySelf="end" mr="2.5rem">
                {/* Status */}
              </Div>
              <Div as="th" justifySelf="end" mr="1.5rem">
                Acesso
              </Div>
            </GridNone>
          </Div>

          <Div
            as="tbody"
            display="block"
            maxHeight="50vh"
            overflow="auto"
            mt="0.5rem"
            className="scroll_table"
          >
            {documentTypes.map((documentType) => {
              return (
                <Grid
                  key={documentType.id}
                  as="tr"
                  gridTemplateColumns={{
                    xxsm: '100%',
                    xsm: '100%',
                    md: 'repeat(3, 1fr)',
                  }}
                  gridTemplateRows={{
                    xxsm: 'repeat(3, 2rem)',
                    xsm: 'repeat(3, 2rem)',
                    md: '100%',
                  }}
                  alignItems="center"
                  mb="1rem"
                  px="1.5rem"
                  py="0.3rem"
                  gridRowGap={{
                    xxsm: '0rem',
                    xsm: '0rem',
                    md: '0rem',
                  }}
                  maxHeight="10rem"
                  bg="dark-primary-50"
                  borderRadius="0.65rem"
                  className="registrations_list__hover"
                >
                  <Div
                    as="td"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      sm: 'center',
                      md: 'start',
                    }}
                  >
                    <Text fontWeight="700" fontSize="1.2rem" textAlign="center">
                      {documentType.name}
                    </Text>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      md: 'end',
                    }}
                  >
                    {/* <DefaultButton
                      width="8rem"
                      height="2rem"
                      bg={
                        documentType?.active
                          ? 'blue-positive'
                          : 'dark-primary-200'
                      }
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() =>
                        updateDocumentTypeStatus(documentType.id!, index)
                      }
                    >
                      <Text color="white" fontSize="1.1rem">
                        {documentType?.active ? 'Ativo' : 'Inativo'}
                      </Text>
                    </DefaultButton> */}
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      md: 'end',
                    }}
                    onClick={() =>
                      navigate(
                        `/registrations/document-types/${documentType.id}`,
                      )
                    }
                  >
                    <Img src="/icons/arrow_icon.svg" cursor="pointer" />
                  </Div>
                </Grid>
              );
            })}
          </Div>
        </Div>
      </Flex>

      <Div
        display={{
          xxsm: 'none',
          xsm: 'none',
          md: 'block',
        }}
        position="absolute"
        right="1.3rem"
        bottom="1.3rem"
      >
        <Img src="/icons/brasil_icon.svg" />
      </Div>
    </Div>
  );
};

export default DocumentTypes;
