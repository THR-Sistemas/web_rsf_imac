import React, { useRef, useState } from 'react';
import useViewport from '../../hooks/useViewPort';
import Load from '../styled/Utils/Load';
import Img from '../styled/Images/Img';
import Input from '../styled/Inputs/Input';

interface Props {
  handleSearch?: any;
  isActiveOnMobile?: boolean;
  activeOnMobile?: any;
}

const SearchBar = ({
  handleSearch,
  isActiveOnMobile,
  activeOnMobile,
}: Props) => {
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const { isMobile } = useViewport();

  const debounce = (callback: any, timeout: number) => {
    let timer: any;

    return (...args: any) => {
      clearTimeout(timer);
      timer = setTimeout(() => callback.apply(this, args), timeout);
    };
  };

  const handleSearchTerm = (term: string) => {
    setIsSearching(false);

    handleSearch(term);
  };

  const delayedSearch = useRef(
    debounce((searchTerm: any) => handleSearchTerm(searchTerm), 2000),
  ).current;

  const handleChange = (e: any) => {
    const { value } = e.target;

    setIsSearching(!!value);

    if (value) delayedSearch(value);
  };

  return (
    <>
      {!isMobile ? (
        isSearching && !isMobile ? (
          <Load
            width="1.25rem"
            height="1.25rem"
            position="relative"
            left="28px"
            border="2px solid black"
            borderRadius="50%"
            borderRightColor="transparent"
            borderBottomColor="transparent"
          />
        ) : (
          <Img
            src="/images/search_icon.svg"
            alt="Ícone pesquisa"
            position="relative"
            left="28px"
            cursor="pointer"
          />
        )
      ) : (
        <></>
      )}

      {isMobile ? (
        isSearching ? (
          <>
            <Load
              width="1.25rem"
              height="1.25rem"
              position="relative"
              border="2px solid black"
              borderRadius="50%"
              borderRightColor="transparent"
              borderBottomColor="transparent"
            />
            {isActiveOnMobile && (
              <Input
                width="100%"
                height="2.75rem"
                bg="dark-primary-50"
                border="1px solid transparent"
                borderRadius="0.75rem"
                fontSize="1.25rem"
                lineHeight="1.75rem"
                ml={{
                  xsm: '0.75rem',
                  sm: '0rem',
                }}
                type="text"
                onChange={handleChange}
              />
            )}
          </>
        ) : (
          <>
            <Img
              src="/images/search_icon.svg"
              alt="Ícone pesquisa"
              p={{
                xsm: '0.75rem',
                sm: '1rem',
              }}
              borderRadius="50%"
              cursor="pointer"
              onClick={() => activeOnMobile(!isActiveOnMobile)}
            />
            {isActiveOnMobile && (
              <Input
                width="80%"
                height="2.75rem"
                bg="dark-primary-50"
                border="1px solid transparent"
                borderRadius="0.75rem"
                fontSize="1.25rem"
                lineHeight="1.75rem"
                ml={{
                  xsm: '0.75rem',
                  sm: '0rem',
                }}
                type="text"
                onChange={handleChange}
              />
            )}
          </>
        )
      ) : (
        <Input
          width="20rem"
          height="2.75rem"
          bg="dark-primary-50"
          border="1px solid transparent"
          borderRadius="0.75rem"
          fontSize="1.25rem"
          lineHeight="1.75rem"
          pl="2.25rem"
          type="text"
          onChange={handleChange}
        />
      )}
    </>
  );
};

export default SearchBar;
