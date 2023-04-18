import React from 'react';
import { useFormContext } from 'react-hook-form';

import { IPageAction, IpageCustom, PageActionEnum } from 'reducers/page';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import { removeEmptyValuesFromObject } from 'utils/object';

interface Props {
  currentPage: IpageCustom;
  pages: Array<IpageCustom>;
  pageReducer: React.Dispatch<IPageAction>;
  isDisabled?: boolean;
  onSubmit: (isPartial?: boolean) => void;
}

const Footer = ({
  currentPage,
  pages,
  pageReducer,
  onSubmit,
  isDisabled,
}: Props) => {
  const { trigger, clearErrors, getValues, setValue } = useFormContext();

  const canSubmitForm = (
    action: PageActionEnum,
  ): Promise<boolean> | boolean => {
    if (action === PageActionEnum.PREVIOUS_PAGE) return false;

    const hasMorePages = pages.some((page) => page.number > currentPage.number);

    if (hasMorePages) return false;

    const validate = async () => {
      if (!currentPage.validationsSchema) return true;

      const isValid = await trigger(currentPage.validationsSchema._nodes[0]);
      return isValid;
    };

    return validate();
  };

  const movePage = async (action: PageActionEnum): Promise<void> => {
    const currentPageName = currentPage?.validationsSchema?._nodes?.[0];

    if (currentPageName === 'holderData') {
      removeEmptyValuesFromObject(getValues(currentPageName));

      if (
        typeof getValues(currentPageName) === 'object' &&
        !Object?.values?.(getValues(currentPageName) || {}).length
      ) {
        setValue(currentPageName, null);
      }
    }

    if (action === PageActionEnum.PREVIOUS_PAGE) {
      clearErrors();
      pageReducer({ type: action, payload: pages });

      return;
    }

    let isPageValid = true;

    if (currentPage.validationsSchema) {
      isPageValid = await trigger(currentPage.validationsSchema._nodes[0]);
    }

    if (!isPageValid) return;

    pageReducer({ type: action, payload: pages });
  };

  const applyActions = async (action: PageActionEnum) => {
    try {
      if (canSubmitForm(action)) {
        await onSubmit();
        // setTimeout(() => {
        //   setShowSubmitedModal(false);

        //   navigate('/properties');
        // }, 1900);
      } else {
        movePage(action);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Flex
        justifyContent={{
          xxsm: 'center',
          xsm: 'center',
          md: 'center',
        }}
        alignItems="center"
        flexDirection={{
          xxsm: 'column',
          xsm: 'column',
          sm: 'column',
          md: 'row',
        }}
        mt="1.25rem"
        style={{ columnGap: '1rem' }}
      >
        {currentPage.number > 1 && (
          <Flex
            mb="1.25rem"
            cursor="pointer"
            onClick={() => applyActions(PageActionEnum.PREVIOUS_PAGE)}
            alignItems={{
              xxsm: 'center',
              xsm: 'center',
              md: 'flex-start',
            }}
          >
            <Img
              src="/icons/chevron_left.svg"
              width="1.5rem"
              height="20px"
              mt={{
                xxsm: '0',
                xsm: '0',
                md: '5px',
              }}
              // mr="0.25rem"
              cursor="pointer"
            />
            <Text
              color="dark-primary-300"
              fontSize={{
                xxsm: '1rem',
                xsm: '1.2rem',
                md: '1.5rem',
              }}
              fontWeight="600"
              letterSpacing="0.25rem"
            >
              VOLTAR
            </Text>
          </Flex>
        )}
        <Flex
          mt={{
            xxsm: '7px',
            xsm: '0',
            md: '0',
          }}
          mb="1.25rem"
          mr={currentPage.number !== pages.at(-1)?.number ? 'auto' : 0}
          cursor="pointer"
          onClick={() => applyActions(PageActionEnum.NEXT_PAGE)}
          alignItems={{
            xxsm: 'center',
            xsm: 'center',
            md: 'flex-start',
          }}
        >
          {currentPage.number !== pages.at(-1)?.number ? (
            <>
              <Text
                color="dark-primary-300"
                fontSize={{
                  xxsm: '1rem',
                  xsm: '1.2rem',
                  md: '1.5rem',
                }}
                fontWeight="600"
                letterSpacing="0.25rem"
              >
                AVANÇAR
              </Text>
              <Img
                src="/icons/chevron_right.svg"
                width="1.5rem"
                height="20px"
                mt={{
                  xxsm: '0',
                  xsm: '0',
                  md: '5px',
                }}
                // ml="0.25rem"
                cursor="pointer"
              />
            </>
          ) : isDisabled ? (
            ''
          ) : (
            <DefaultButton
              type="button"
              width={{
                xxsm: '12rem',
                xsm: '18rem',
                sm: '20rem',
                md: '18rem',
                lg: '26rem',
              }}
              height="2.5rem"
              bg="green-primary-300"
              borderRadius="2rem"
              border="0px"
              color="white"
              fontSize={{
                xsm: '0.75rem',
                sm: '0.75rem',
                md: '0.9rem',
              }}
              cursor="pointer"
              letterSpacing="0.25rem"
              px="0.25rem"
              fontWeight="100"
            >
              CADASTRAR PROPRIEDADE
            </DefaultButton>
          )}
        </Flex>
        <Flex
          mt={{
            xxsm: '7px',
            xsm: '0',
            md: '0',
          }}
          mb="1.25rem"
          cursor="pointer"
          alignItems={{
            xxsm: 'center',
            xsm: 'center',
            md: 'flex-start',
          }}
        >
          {isDisabled ? (
            ''
          ) : (
            <DefaultButton
              type="button"
              minWidth="10rem"
              height="2.5rem"
              bg="blue-positive"
              borderRadius="2rem"
              border="0px"
              color="white"
              fontSize={{
                xsm: '0.75rem',
                sm: '0.75rem',
                md: '0.9rem',
              }}
              cursor="pointer"
              letterSpacing="0.25rem"
              padding="0.5rem"
              fontWeight="100"
              onClick={() => onSubmit(true)}
            >
              SALVAR
            </DefaultButton>
          )}
        </Flex>
      </Flex>
    </>
  );
};

export default Footer;
