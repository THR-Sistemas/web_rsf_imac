import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import {
  IPageAction,
  IpageCustom,
  PageActionEnum,
} from '../../../../reducers/page';
import Modal from '../../../Modal';
import DefaultButton from '../../../styled/Buttons/DefaultButton';
import Flex from '../../../styled/Containers/Flex';
import Img from '../../../styled/Images/Img';
import Text from '../../../styled/Texts/Text';

// DOING: CREATE SELECT COMPONENT

// TODO: ADAPT MULTI STEP FORM TO TABLET AND MOBILE LAYOUT
// TODO: REFACTOR CODE OF MULTI STEP FORM
// TODO: ADD STYLE TO HOME VIEW AND NAVBAR. SINCE IT'S LAYOUT IS FINISHED

interface Props {
  currentPage: IpageCustom;
  pages: Array<IpageCustom>;
  pageReducer: React.Dispatch<IPageAction>;
}

const Footer = ({ currentPage, pages, pageReducer }: Props) => {
  const { trigger, clearErrors, getValues } = useFormContext();
  const [showSubmitedModal, setShowSubmitedModal] = useState<boolean>(false);
  const navigate = useNavigate();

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

  const applyActions = (action: PageActionEnum) => {
    try {
      if (canSubmitForm(action)) {
        console.log(getValues());
        setShowSubmitedModal(true);
        setTimeout(() => {
          setShowSubmitedModal(false);
          navigate('/properties');
        }, 1900);
      } else {
        movePage(action);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Modal show={showSubmitedModal} width="566px" height="392px">
        <Flex
          width="100%"
          height="100%"
          pb="2rem"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Img src="/gifs/green_check.gif" width="20.5rem" height="15.6rem" />
          <Text fontSize="2rem" textAlign="center" fontWeight="900">
            Cadastro enviado com sucesso!
          </Text>
        </Flex>
      </Modal>

      <Flex justifyContent="center" mt="1.25rem" mb="0.75rem">
        {currentPage.number > 1 && (
          <Flex
            mr="3.5rem"
            cursor="pointer"
            onClick={() => applyActions(PageActionEnum.PREVIOUS_PAGE)}
          >
            <Img
              src="/images/chevron_left.svg"
              width="25px"
              height="20px"
              mt="7px"
              mr="0.25rem"
              cursor="pointer"
            />
            <Text color="dark-primary-500" fontSize="1.5rem" fontWeight="900">
              Voltar
            </Text>
          </Flex>
        )}

        <Flex
          cursor="pointer"
          mb="1rem"
          onClick={() => applyActions(PageActionEnum.NEXT_PAGE)}
        >
          {currentPage.number !== pages.at(-1)?.number ? (
            <>
              <Text color="dark-primary-500" fontSize="1.5rem" fontWeight="900">
                Avançar
              </Text>
              <Img
                src="/images/chevron_right.svg"
                width="25px"
                height="20px"
                mt="7px"
                ml="0.25rem"
                cursor="pointer"
              />
            </>
          ) : (
            <DefaultButton
              type="button"
              width="300px"
              height="40px"
              borderRadius="1rem"
              bg="green-primary-700"
              border="0px"
              color="white"
              fontSize="1.125rem"
              cursor="pointer"
              onClick={() => {
                console.log('Congratulations');
              }}
            >
              CADASTRAR PROPIEDADE
            </DefaultButton>
          )}
        </Flex>
      </Flex>
    </>
  );
};

export default Footer;
