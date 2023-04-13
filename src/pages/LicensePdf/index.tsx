import React, { useEffect, useState } from 'react';
import Div from 'components/styled/Containers/Div';
import Grid from 'components/styled/Containers/Grid';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import { ILicensePdf, getLicensePdfById } from 'services/http/task';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import useViewport from 'hooks/useViewPort';
import { Document, Page, pdfjs } from 'react-pdf/dist/esm/entry.webpack5';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import { LoadingModal } from 'components/LoadingModal';
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

const LicensePdf = () => {
  const { id } = useParams();
  const { isMobile, isTablet, isDesktop, isDesktopXl } = useViewport();

  const [numPages, setNumPages] = useState(null);

  const { data: licensePdfData, isLoading } = useQuery<
    ILicensePdf,
    AxiosError<ResponseErrors>,
    ILicensePdf
  >(['getLicensePdfById', id], () => getLicensePdfById(id!), {
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  const base64File = `data:application/pdf;base64,${licensePdfData?.file}`;

  function onDocumentLoadSuccess({ numPages: nextNumPages }: any) {
    setNumPages(nextNumPages);
  }

  useEffect(() => {
    pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
  });

  return (
    <>
      {isLoading && <LoadingModal />}
      <Div mt="4rem" minHeight="90vh" overflowY="hidden">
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
          Licença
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
                    lg: 'center',
                    xl: 'start',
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
                lg: 'column',
                xl: 'row',
              }}
            >
              <Flex as="tbody">
                <Div as="td"></Div>
              </Flex>

              <Flex
                as="tr"
                className="document"
                alignSelf="center"
                justifySelf="center"
              >
                <Document
                  file={base64File}
                  onLoadSuccess={onDocumentLoadSuccess}
                >
                  {Array.from(new Array(numPages), (el, index) => (
                    <>
                      {isMobile ? (
                        <Page
                          width={200}
                          key={`page_${index + 1}`}
                          pageNumber={index + 1}
                        />
                      ) : null}

                      {isTablet ? (
                        <Page
                          width={400}
                          key={`page_${index + 1}`}
                          pageNumber={index + 1}
                        />
                      ) : null}

                      {isDesktop || isDesktopXl ? (
                        <Page
                          width={600}
                          key={`page_${index + 1}`}
                          pageNumber={index + 1}
                        />
                      ) : null}
                    </>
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
                  lg: 'center',
                  xl: 'flex-start',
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

export { LicensePdf };
