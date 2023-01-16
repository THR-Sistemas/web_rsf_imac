/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { IPageAction, IpageCustom, PageActionEnum } from 'reducers/page';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import { postProperties } from 'services/http/properties';
import { postOwner } from 'services/http/owner';
import { postLegalRepresentative } from 'services/http/legalRepresentative';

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

  function FormatStringDate(date: string) {
    var day = date.split('/')[0];
    var month = date.split('/')[1];
    var year = date.split('/')[2];

    return year + '-' + ('0' + month).slice(-2) + '-' + ('0' + day).slice(-2);
  }

  const applyActions = async (action: PageActionEnum) => {
    try {
      const { propertyData, ownerData, legalRepresentative } = getValues();
      if (canSubmitForm(action)) {
        setShowSubmitedModal(true);

        const { data: property, status } = await postProperties({
          type: propertyData.type.id,
          name: propertyData.name,
          car_number: propertyData.car_number || 'Sem CAR',
          size: propertyData.size.id,
          institution: propertyData.institution.label,
          mobile_number: propertyData.mobile_number.replace(/\D/g, ''),
          postal_code: propertyData.postal_code.replace(/\D/g, ''),
          address: propertyData.address,
          number: propertyData.number,
          neighborhood: propertyData.neighborhood,
          complement: propertyData.complement || 'Sem complemento',
          state: propertyData.state,
          city: propertyData.city,
        });

        if (status > 300) {
          throw Error('Ocorreu um erro tentar salvar a Propriedade');
        }

        const owner = {
          application_type: ownerData.application_type.label,
          name: ownerData.name,
          document_number: ownerData.document_number.replace(/\D/g, ''),
          identity_document: ownerData.identity_document,
          ssp: 'string',
          email: ownerData.email,
          birth_date: FormatStringDate(ownerData.birth_date),
          mobile_number: ownerData.mobile_number.replace(/\D/g, ''),
          // nationality: ownerData.nationality,
          nationality: 'BR',
          marital_status: ownerData.marital_status.id,
          nativity: ownerData.nativity,
          address_type: ownerData.address_type.label,
          postal_code: ownerData.postal_code.replace(/\D/g, ''),
          address: ownerData.address,
          number: ownerData.number,
          neighborhood: ownerData.neighborhood,
          complement: ownerData.complement || 'Sem complemento',
          state: ownerData.state,
          city: ownerData.city,
          property: property.id!,
        };

        await postOwner(owner);

        ownerData.files.map((file: any) => {
          return console.log('a', file);
        });

        const data = postLegalRepresentative({
          name: legalRepresentative.name,
          document_number: legalRepresentative.document_number.replace(
            /\D/g,
            '',
          ),
          identity_document: legalRepresentative.identity_document,
          ssp: 'string',
          representation_function: legalRepresentative.representation_function,
          mobile_number: legalRepresentative.mobile_number.replace(/\D/g, ''),
          email: legalRepresentative.email,
          postal_code: legalRepresentative.postal_code.replace(/\D/g, ''),
          address: legalRepresentative.address,
          number: legalRepresentative.number,
          neighborhood: legalRepresentative.neighborhood,
          complement: legalRepresentative.complement || 'Sem complemento',
          state: legalRepresentative.state,
          city: legalRepresentative.city,
          property: property.id!,
        });

        legalRepresentative.files.map((file: any) => {
          return console.log('b', file);
        });

        setShowSubmitedModal(false);
        navigate('/properties');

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
          <Text fontSize="2rem" textAlign="center" fontWeight="600">
            Cadastro enviado com sucesso!
          </Text>
        </Flex>
      </Modal>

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
          md: 'row',
        }}
        mt="1.25rem"
      >
        {currentPage.number > 1 && (
          <Flex
            mr="3.5rem"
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
              src="/images/chevron_left.svg"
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
                src="/images/chevron_right.svg"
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
          ) : (
            <DefaultButton
              type="button"
              width={{
                xxsm: '12rem',
                xsm: '18rem',
                sm: '20rem',
                md: '26rem',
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
              mt="1rem"
              cursor="pointer"
              letterSpacing="0.25rem"
              padding="0.5rem"
              fontWeight="100"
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
