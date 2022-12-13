import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';

enum PropertyType {
  RURAL = 'RURAL',
  URBAN = 'URBAN',
}

const RegisterProperty = () => {
  const [propertyType, setPropertyType] = useState<
    Record<PropertyType, boolean>
  >({
    RURAL: false,
    URBAN: false,
  });
  const [showValidatedModal, setShowValidatedModal] = useState<boolean>(false);
  const navigate = useNavigate();

  return (
    <>
      <Modal show={showValidatedModal} width="566px" height="392px">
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
            Cadastro validado com sucesso!
          </Text>
        </Flex>
      </Modal>

      <Flex height="calc(100vh - 70px)" flexDirection="column">
        <Text
          as="h1"
          mt={{
            xsm: '1rem',
            '2xl': '2rem',
          }}
          color="green-primary-600"
          textAlign="center"
        >
          Cadastrar Propriedade
        </Text>
        <Text
          as="h2"
          mt={{
            xsm: '1rem',
            xl: '1.5rem',
            '2xl': '2.125rem',
          }}
          mb={{
            xsm: '1.5rem',
            sm: '1.80rem',
            md: '2rem',
            lg: '2.2rem',
            xl: '2.5rem',
            '2xl': '3rem',
          }}
          fontWeight="900"
          textAlign="center"
        >
          Tipo da Propriedade
        </Text>

        <Flex
          width="100%"
          justifyContent="center"
          px={{ xsm: '0.75rem', md: '0rem' }}
        >
          <Div
            id="image_holder__container"
            className={`image_holder__transition ${
              propertyType.RURAL
                ? 'scale__to_right'
                : propertyType.URBAN
                ? 'blur_sm'
                : ''
            }`}
            width={{
              xsm: '12rem',
              md: '16rem',
              xl: '19rem',
              '2xl': '22rem',
            }}
            height={{
              xsm: '10rem',
              md: '12rem',
              lg: '14rem',
              xl: '15.5rem',
              '2xl': '18rem',
            }}
            position="relative"
            display="inline-block"
            cursor="pointer"
            borderRadius="0.75rem"
            overflow="hidden"
            onClick={() =>
              setPropertyType({
                RURAL: !propertyType.RURAL,
                URBAN: false,
              })
            }
          >
            <Flex
              className="transition_image_overlay image_holder image_holder__green"
              width="100%"
              height="100%"
              flexDirection="column"
              justifyContent="center"
              alignItems="center"
              backgroundSize="cover"
              backgroundRepeat="no-repeat"
              backgroundImage="url('/images/rural_background.jpg')"
              cursor="pointer"
            >
              <Img
                src="/images/rural_icon.svg"
                width="3rem"
                height="3rem"
                position="relative"
                zIndex="10"
              />
              <Text
                color="white"
                fontSize={{
                  xsm: '1.2rem',
                  md: '1.5rem',
                }}
                fontWeight="900"
                style={{ position: 'relative', zIndex: 10 }}
              >
                Rural
              </Text>
            </Flex>
          </Div>
          <Div
            id="image_holder__container"
            className={`image_holder__transition ${
              propertyType.URBAN
                ? 'scale__to_left'
                : propertyType.RURAL
                ? 'blur_sm'
                : ''
            }`}
            width={{
              xsm: '12rem',
              md: '16rem',
              xl: '19rem',
              '2xl': '22rem',
            }}
            height={{
              xsm: '10rem',
              md: '12rem',
              lg: '14rem',
              xl: '15.5rem',
              '2xl': '18rem',
            }}
            ml="1.25rem"
            position="relative"
            display="inline-block"
            cursor="pointer"
            borderRadius="0.75rem"
            overflow="hidden"
            onClick={() => {
              setPropertyType({
                RURAL: false,
                URBAN: !propertyType.URBAN,
              });
              navigate('/register/property/form', {
                state: { propertyType: { RURAL: false, URBAN: true } },
              });
            }}
          >
            <Flex
              className="transition_image_overlay image_holder image_holder__gray"
              width="100%"
              height="100%"
              flexDirection="column"
              justifyContent="center"
              alignItems="center"
              backgroundSize="cover"
              backgroundRepeat="no-repeat"
              backgroundImage="url('/images/city_background.jpg')"
              cursor="pointer"
            >
              <Img
                src="/images/city_icon.svg"
                width="3rem"
                height="3rem"
                position="relative"
                zIndex="10"
              />
              <Text
                color="white"
                fontSize={{
                  xsm: '1.2rem',
                  md: '1.5rem',
                }}
                fontWeight="900"
                style={{ position: 'relative', zIndex: 10 }}
              >
                Urbano
              </Text>
            </Flex>
          </Div>
        </Flex>

        <Flex
          width="100%"
          mt="3rem"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Flex
            flexDirection={{
              xsm: 'column',
              md: 'row',
            }}
          >
            {propertyType.RURAL && (
              <>
                <Flex as="label" flexDirection="column">
                  <Text ml="0.5rem" fontWeight="900">
                    CAR
                  </Text>
                  <Input
                    type="text"
                    width="20rem"
                    height="2.5rem"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    pl="1rem"
                    fontSize="1rem"
                  />
                </Flex>
                <Flex
                  as="label"
                  mt={{
                    xsm: '1rem',
                    md: '0rem',
                  }}
                  ml={{
                    xsm: '0rem',
                    md: '1rem',
                  }}
                  flexDirection="column"
                >
                  <Text ml="0.5rem" fontWeight="900">
                    CPF/CNPJ
                  </Text>
                  <Input
                    type="text"
                    width="20rem"
                    height="2.5rem"
                    border="2px solid #DCDCDC"
                    borderRadius="0.6rem"
                    pl="1rem"
                    fontSize="1rem"
                  />
                </Flex>
              </>
            )}

            {/* {propertyType.URBAN && (
              <Flex
                as="label"
                ml={{
                  xsm: '0rem',
                  md: '1rem',
                }}
                flexDirection="column"
              >
                <Text ml="0.5rem" fontWeight="900">
                  CPF/CNPJ
                </Text>
                <Input
                  type="text"
                  width="17rem"
                  height="2.5rem"
                  border="2px solid #DCDCDC"
                  borderRadius="0.6rem"
                  pl="1rem"
                  fontSize="1rem"
                />
              </Flex>
            )} */}
          </Flex>
          {(propertyType.URBAN || propertyType.RURAL) && (
            <Div mt="1.75rem">
              <DefaultButton
                width="18rem"
                height="2.25rem"
                bg="green-primary-700"
                border="0px"
                borderRadius="1rem"
                color="white"
                fontSize="1.2rem"
                cursor="pointer"
                onClick={() => {
                  setShowValidatedModal(true);
                  setTimeout(() => {
                    setShowValidatedModal(false);
                    navigate('/register/property/form', {
                      state: { propertyType },
                    });
                  }, 1900);
                }}
              >
                VALIDAR CADASTRO
              </DefaultButton>
            </Div>
          )}
          <Img
            src="/images/brasil_icon.svg"
            position="absolute"
            right="2rem"
            bottom="0.7rem"
            display={{
              xsm: 'none',
              md: 'inline',
            }}
          />
        </Flex>
      </Flex>
    </>
  );
};

export default RegisterProperty;
