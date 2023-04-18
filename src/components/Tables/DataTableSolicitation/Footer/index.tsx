import useViewport from '../../../../hooks/useViewPort';
import React from 'react';
import { Pagination } from '../types';
import Text from '../../../styled/Texts/Text';
import Div from '../../../styled/Containers/Div';
import Flex from '../../../styled/Containers/Flex';
import Img from '../../../styled/Images/Img';

interface Props {
  pagination: Pagination;
  setPagination: React.Dispatch<React.SetStateAction<Pagination>>;
  fetchData?: () => void;
}

const Footer = ({ pagination, setPagination, fetchData }: Props) => {
  const { isMobile } = useViewport();

  const computePageProgress = (): Array<number> => {
    let pagesProgress = [];

    if (pagination.currentPage < 5) {
      if (pagination.totalPages < 5) {
        pagesProgress = [1, 2, 3, 4, 5].slice(0, pagination.totalPages);
      } else {
        pagesProgress = [1, 2, 3, 4, 5];
      }
    } else {
      pagesProgress = [
        pagination.currentPage - 3,
        pagination.currentPage - 2,
        pagination.currentPage - 1,
        pagination.currentPage,
        pagination.currentPage + 1,
      ];
      if (pagination.currentPage === pagination.totalPages) {
        pagesProgress.pop();
        pagesProgress.unshift(pagination.currentPage - 4);
      }
    }

    return pagesProgress;
  };

  const renderPageProgress = (pageProgress: Array<number>) => {
    return pageProgress.map((pageNumber) =>
      pageNumber === pagination.currentPage ? (
        <Text
          as="strong"
          key={pageNumber}
          py="0.25rem"
          px="0.5rem"
          mx="0.5rem"
          bg="green-primary-600"
          color="white"
          className="rounded-md"
          style={{
            borderRadius: '0.3rem',
          }}
        >
          {' '}
          {pageNumber}{' '}
        </Text>
      ) : (
        <Text as="strong" p="0.25rem" mx="0.5rem" key={pageNumber}>
          {' '}
          {pageNumber}{' '}
        </Text>
      ),
    );
  };

  const previousPage = () => {
    if (pagination.currentPage === 1) return;

    setPagination({
      currentPage: pagination.currentPage - 1,
      totalPages: pagination.totalPages,
    });
  };

  const nextPage = () => {
    if (pagination.currentPage === pagination.totalPages) return;
    setPagination({
      currentPage: pagination.currentPage + 1,
      totalPages: pagination.totalPages,
    });
    fetchData?.();
  };

  return (
    <>
      {pagination.totalPages && (
        <Div as="tfoot" width="100%" height="2rem">
          <Flex
            as="tr"
            width="100%"
            height="2rem"
            flexDirection="row"
            justifyContent="center"
          >
            <Flex as="td" mr="0.25rem" flexDirection="row" alignItems="center">
              <Img
                height="70%"
                cursor="pointer"
                src="/icons/chevron_left.svg"
                alt="Seta para voltar uma página"
                onClick={previousPage}
              />
              {isMobile ? (
                <Text
                  as="strong"
                  mx="0.5rem"
                  py="0.25rem"
                  px="0.5rem"
                  bg="green-primary-600"
                  color="white"
                  className="rounded-md"
                  style={{
                    borderRadius: '0.3rem',
                  }}
                >
                  {' '}
                  {pagination.currentPage}{' '}
                </Text>
              ) : (
                renderPageProgress(computePageProgress())
              )}
              <Img
                height="70%"
                cursor="pointer"
                src="/icons/chevron_right.svg"
                alt="Seta para avançar uma página"
                onClick={nextPage}
              />
            </Flex>
          </Flex>
        </Div>
      )}
    </>
  );
};

export default Footer;
