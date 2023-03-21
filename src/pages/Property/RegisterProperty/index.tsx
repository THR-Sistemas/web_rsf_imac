import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import MaskedInput from 'components/Inputs/MaskedInput';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { validateCPF } from 'validations-br';
import { validateCNPJ } from 'validations-br/lib/validations/validateCNPJ';
import FormInput from 'components/Inputs/FormInput';

enum PropertyType {
  RURAL = 'RURAL',
  URBAN = 'URBAN',
}
interface IForm {
  car: string;
  cpfCnpj: string;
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

  const rules = yup.object().shape({
    cpfCnpj: yup
      .string()
      .required('Campo obrigatório.')
      .test(
        'is-cpfCnpj',
        'Digite um CPF ou CNPJ válido',
        (value) => validateCPF(value || '') || validateCNPJ(value || ''),
      ),
    car: yup.string().required('Campo obrigatório.'),
  });

  const methods = useForm<IForm>({
    resolver: yupResolver(rules),
  });

  const handleRegister = async () => {
    try {
      setShowValidatedModal(true);
      setTimeout(() => {
        navigate('/register/property/form', {
          state: { propertyType },
        });
      }, 1900);
    } catch (error) {
      console.log(error);
    }
  };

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
          <Text fontSize="2rem" textAlign="center" fontWeight="600">
            Cadastro validado com sucesso!
          </Text>
        </Flex>
      </Modal>

      <Flex height="calc(100vh - 70px)" flexDirection="column">
        <Flex
          flexDirection={{ xxs: 'column', md: 'row' }}
          my="2.125rem"
          style={{ rowGap: '1rem' }}
          maxWidth={{ xxs: '40rem', '2xl': '45rem' }}
          width="90%"
          alignSelf="center"
          position="relative"
        >
          <Flex
            marginX={{ xxs: '0', md: 'auto' }}
            alignItems="center"
            flexDirection={{
              xxs: 'column',
              lg: 'row',
            }}
            style={{ rowGap: '1rem' }}
          >
            <Flex
              marginX={{ xxs: '0', md: 'auto' }}
              alignItems="center"
              flexDirection={{
                xxs: 'column',
                lg: 'row',
              }}
              style={{ rowGap: '1rem' }}
            >
              <DefaultButton
                height="2.125rem"
                minWidth="5.75rem"
                backgroundColor="#D4D8DE"
                border="none"
                borderRadius="100px"
                onClick={() => navigate(-1)}
                cursor="pointer"
                position={{ xxs: 'relative', md: 'absolute' }}
                left="0"
                style={{ alignSelf: 'start' }}
              >
                <Img
                  src="/icons/arrow_left.svg"
                  size="0.75rem"
                  mr="0.25rem"
                ></Img>
                Voltar
              </DefaultButton>
              <Text
                as="h1"
                textAlign="center"
                fontSize={{ xxsm: '1.5rem', sm: '1.75rem' }}
                fontWeight="700"
                lineHeight="34px"
                color="green-primary-700"
              >
                Cadastrar Propriedade
              </Text>
            </Flex>
          </Flex>
        </Flex>
        <Text
          as="h2"
          mt={{
            xxsm: '1rem',
            xsm: '1rem',
            xl: '1.5rem',
            '2xl': '2.125rem',
          }}
          mb={{
            xxsm: '1.5rem',
            xsm: '1.5rem',
            sm: '1.80rem',
            md: '2rem',
            lg: '2.2rem',
            xl: '2.5rem',
            '2xl': '3rem',
          }}
          fontWeight="700"
          textAlign="center"
          fontSize={{
            xxsm: '0.75rem',
            xsm: '0.75rem',
            md: '1.5rem',
          }}
        >
          Tipo da Propriedade
        </Text>

        <form onSubmit={methods.handleSubmit(handleRegister)}>
          <Flex
            width="100%"
            justifyContent="center"
            px={{ xxsm: '0.5rem', xsm: '0.75rem', md: '0rem' }}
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
                xxsm: '5rem',
                xsm: '12rem',
                md: '16rem',
                xl: '19rem',
                '2xl': '22rem',
              }}
              height={{
                xxsm: '8rem',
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
                className="transition_image_overlay image_holder" // image_holder__green
                width="100%"
                height="100%"
                flexDirection="column"
                justifyContent="center"
                alignItems="center"
                backgroundSize="cover"
                backgroundPosition="center"
                backgroundRepeat="no-repeat"
                backgroundImage="url('/images/rural_background-verde.png')"
                cursor="pointer"
              >
                {/* <Img
                src="/icons/rural_icon.svg"
                width="1.5rem"
                height="2rem"
                position="relative"
                zIndex="10"
              />
              <Text
                color="white"
                fontSize={{
                  xsm: '1.2rem',
                  md: '1.5rem',
                }}
                fontWeight="500"
                style={{ position: 'relative', zIndex: 10 }}
              >
                Rural
              </Text> */}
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
                xxsm: '5rem',
                xsm: '12rem',
                md: '16rem',
                xl: '19rem',
                '2xl': '22rem',
              }}
              height={{
                xxsm: '8rem',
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
                className="transition_image_overlay image_holder" //image_holder__gray
                width="100%"
                height="100%"
                flexDirection="column"
                justifyContent="center"
                alignItems="center"
                backgroundSize="cover"
                backgroundPosition="center"
                backgroundRepeat="no-repeat"
                backgroundImage="url('/images/city_background-cinza.png')"
                cursor="pointer"
              >
                {/* <Img
                src="/icons/city_icon.svg"
                width="1.5rem"
                height="2rem"
                position="relative"
                zIndex="10"
              /> */}
                {/* <Text
                color="white"
                fontSize={{
                  xsm: '1.2rem',
                  md: '1.5rem',
                }}
                fontWeight="500"
                style={{ position: 'relative', zIndex: 10 }}
              >
                Urbano
              </Text> */}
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
                xxsm: 'column',
                xsm: 'column',
                md: 'row',
              }}
            >
              {propertyType.RURAL && (
                <>
                  <Flex as="label" flexDirection="column">
                    <Text ml="0.5rem" fontWeight="600">
                      CAR
                    </Text>
                    <FormInput
                      type="text"
                      width={{
                        xxsm: '12rem',
                        xsm: '33rem',
                        md: '33rem',
                      }}
                      height="2.5rem"
                      border="1px solid #DCDCDC"
                      borderRadius="0.6rem"
                      pl="1rem"
                      fontSize="1rem"
                      register={methods.register}
                      validationName="car"
                      errors={methods.formState.errors?.car}
                      label=""
                    />
                  </Flex>
                  <Flex
                    as="label"
                    mt={{
                      xxsm: '1rem',
                      xsm: '1rem',
                      md: '0rem',
                    }}
                    ml={{
                      xxsm: '0rem',
                      xsm: '0rem',
                      md: '1rem',
                    }}
                    flexDirection="column"
                  >
                    <Text ml="0.5rem" fontWeight="600">
                      CPF/CNPJ
                    </Text>
                    <MaskedInput
                      label=""
                      type="text"
                      width={{
                        xxsm: '12rem',
                        xsm: '24rem',
                        md: '24rem',
                      }}
                      height="2.5rem"
                      border="1px solid #DCDCDC"
                      borderRadius="0.6rem"
                      pl="1rem"
                      fontSize="1rem"
                      register={methods.register}
                      validationName="cpfCnpj"
                      errors={methods.formState.errors?.cpfCnpj}
                      mask={[
                        { mask: '000.000.000-00' },
                        { mask: '00.000.000/0000-00' },
                      ]}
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
                  width={{
                    xxsm: '12rem',
                    xsm: '18rem',
                    sm: '20rem',
                    md: '20rem',
                  }}
                  height="2.5rem"
                  bg="green-primary-300"
                  border="0px"
                  borderRadius="2rem"
                  color="white"
                  fontSize={{
                    xxsm: '0.75rem',
                    xsm: '0.75rem',
                    sm: '0.75rem',
                    md: '0.9rem',
                  }}
                  cursor="pointer"
                  letterSpacing="0.25rem"
                  padding="0.5rem"
                  fontWeight="100"
                >
                  VALIDAR CADASTRO
                </DefaultButton>
              </Div>
            )}
            <Img
              src="/icons/brasil_icon.svg"
              position="absolute"
              right="2rem"
              bottom="0.7rem"
              display={{
                xxsm: 'none',
                xsm: 'none',
                md: 'inline',
              }}
            />
          </Flex>
        </form>
      </Flex>
    </>
  );
};

export default RegisterProperty;
