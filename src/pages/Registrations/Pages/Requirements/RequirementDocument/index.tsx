import React, { useEffect, useState } from 'react';
import Div from 'components/styled/Containers/Div';
import Grid from 'components/styled/Containers/Grid';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import { getRequirementById } from 'services/http/requirement';
import { IRequirement } from 'types/Requirement';

import { Document, Page, pdfjs } from 'react-pdf/dist/esm/entry.webpack5';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import { LoadingModal } from 'components/LoadingModal';
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

const RequirementDocument = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [numPages, setNumPages] = useState(null);

  const { data: requirementData, isLoading } = useQuery<
    IRequirement,
    AxiosError<ResponseErrors>,
    IRequirement
  >(['getRequirementById', id], () => getRequirementById(id!), {
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });
  const base64File = requirementData?.file;

  function onDocumentLoadSuccess({ numPages: nextNumPages }: any) {
    setNumPages(nextNumPages);
  }

  useEffect(() => {
    pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
  });

  return (
    <>
      {isLoading && <LoadingModal />}
      <Div mt="1rem" minHeight="90vh" overflowY="hidden">
        <Text
          as="h1"
          my="2rem"
          mb="3rem"
          textAlign="center"
          fontSize="28px"
          fontWeight="700"
          lineHeight="34px"
          color="green-primary-700"
        >
          Requerimentos
        </Text>

        <Flex as="main" flexDirection="column" alignItems="center" mb="2rem">
          <Div as="table" width="80%">
            <Div
              as="thead"
              display="grid"
              pb="0.5rem"
              borderBottom="1px solid #353D49"
            >
              <Grid as="tr">
                <Div
                  as="th"
                  justifySelf={{
                    xxsm: 'center',
                    xsm: 'center',
                    md: 'center',
                    lg: 'start',
                  }}
                >
                  Visualizador
                </Div>
              </Grid>
            </Div>

            <Flex
              as="tbody"
              justifyContent="space-between"
              alignItems="flex-start"
              flexDirection={{
                xxsm: 'column',
                xsm: 'column',
                md: 'column',
                lg: 'row',
              }}
            >
              <Flex
                as="tbody"
                display="block"
                maxHeight="calc(100vh - 250px)"
                overflow="auto"
                className="scroll_table"
                alignSelf={{
                  xxsm: 'center',
                  xsm: 'center',
                  md: 'center',
                  lg: 'flex-start',
                }}
              >
                <Div as="td">
                  <DefaultButton
                    height="2.125rem"
                    minWidth="5.75rem"
                    backgroundColor="#D4D8DE"
                    border="none"
                    borderRadius="100px"
                    style={{ alignSelf: 'start', cursor: 'pointer' }}
                    mt="1rem"
                    onClick={() => navigate('/requirements/')}
                  >
                    <Img
                      src="/icons/arrow_left.svg"
                      size="0.75rem"
                      mr="0.25rem"
                    />
                    Voltar
                  </DefaultButton>
                </Div>
              </Flex>

              <Flex as="tr" className="document" alignSelf="center">
                <Document
                  file={base64File}
                  onLoadSuccess={onDocumentLoadSuccess}
                >
                  {Array.from(new Array(numPages), (el, index) => (
                    <Page key={`page_${index + 1}`} pageNumber={index + 1} />
                  ))}
                </Document>
              </Flex>

              <Flex
                as="tr"
                mt="1rem"
                justifySelf="flex-end"
                alignSelf={{
                  xxsm: 'center',
                  xsm: 'center',
                  md: 'center',
                  lg: 'flex-start',
                }}
              >
                <a href={base64File} download>
                  <Img
                    src="/icons/document_download_icon.svg"
                    cursor="pointer"
                    width="2.5rem"
                  />
                </a>
              </Flex>
            </Flex>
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
    </>
  );
};

export { RequirementDocument };
