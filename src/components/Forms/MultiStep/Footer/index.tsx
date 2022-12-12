import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
// import { useNavigate } from 'react-router-dom';
import { IPageAction, IpageCustom, PageActionEnum } from 'reducers/page';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import axios from 'axios';

interface Props {
  currentPage: IpageCustom;
  pages: Array<IpageCustom>;
  pageReducer: React.Dispatch<IPageAction>;
}

const Footer = ({ currentPage, pages, pageReducer }: Props) => {
  const { trigger, clearErrors, getValues } = useFormContext();
  const [showSubmitedModal, setShowSubmitedModal] = useState<boolean>(false);
  // const navigate = useNavigate();

  const token = localStorage.getItem('accessToken');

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

  const saveProperty = async (propertyData: any) => {
    try {
      const property = {
        type: propertyData.postage,
        name: propertyData.name,
        car_number: propertyData.car,
        institution: propertyData.instituition.id,
        postal_code: propertyData.zipCode,
        address: propertyData.address,
        number: propertyData.number,
        neighborhood: propertyData.district,
        complement: propertyData.complement,
        state: propertyData.state,
        city: propertyData.city,
      };

      const { status, data } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}property/`,
        property,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (status < 300) return data;
    } catch (error) {}
  };

  const saveLegalRepresentative = async (
    legalRepresentativeData: any,
    propertyId: string,
  ) => {
    try {
      const legalRepresentative = {
        name: legalRepresentativeData.name,
        document_number: legalRepresentativeData.cpfCnpj,
        identity_document: legalRepresentativeData.rg,
        ssp: legalRepresentativeData.rg,
        representation_function: legalRepresentativeData.function,
        mobile_number: legalRepresentativeData.cellphone,
        email: legalRepresentativeData.email,
        postal_code: legalRepresentativeData.zipCode,
        address: legalRepresentativeData.address,
        number: legalRepresentativeData.addressNumber,
        neighborhood: legalRepresentativeData.district,
        complement: legalRepresentativeData.complement,
        state: legalRepresentativeData.state,
        city: legalRepresentativeData.city,
        property: propertyId,
      };

      const { status, data } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}property/local`,
        legalRepresentative,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (status > 300) throw Error('Erro ao salvar representante legal');

      // legalRepresentative.files.forEach((file: any) => {
      //   const reader = new FileReader();
      //   reader.onloadend = () => {
      //     console.log(reader.result);
      //     // Logs data:<type>;base64,wL2dvYWwgbW9yZ...
      // };
      //   const fileData = {
      //     name: file.file.name,
      //     format:
      //   }

      //   const { status, data } = await axios.post(
      //     `${process.env.REACT_APP_BACKEND_URL}property/local`,
      //     saveLegalRepresentative,
      //     {
      //       headers: {
      //         Authorization: `Bearer ${token}`,
      //       },
      //     },
      //   );
      // })
      return data;
    } catch (error) {}
  };

  const applyActions = async (action: PageActionEnum) => {
    try {
      const { propertyData, ownerData, legalRepresentative } = getValues();
      console.log(ownerData);

      if (canSubmitForm(action)) {
        const property = await saveProperty(propertyData);

        await saveLegalRepresentative(legalRepresentative, property.id);
        setShowSubmitedModal(true);
        setTimeout(() => {
          setShowSubmitedModal(false);
          // navigate('/properties');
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
              CADASTRAR PROPRIEDADE
            </DefaultButton>
          )}
        </Flex>
      </Flex>
    </>
  );
};

export default Footer;
