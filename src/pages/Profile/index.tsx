import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import FormInput from '../../components/Inputs/FormInput';
import Div from '../../components/styled/Containers/Div';
import Flex from '../../components/styled/Containers/Flex';
import Grid from '../../components/styled/Containers/Grid';
import Img from '../../components/styled/Images/Img';
import Text from '../../components/styled/Texts/Text';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import DefaultButton from '../../components/styled/Buttons/DefaultButton';

const Profile = () => {
  const rules = yup.object().shape({
    name: yup.string().required('Campo obrigatorio.'),
    cpf: yup.string().required('Campo obrigatorio.'),
    rg: yup.string().required('Campo obrigatorio.'),
    birthData: yup.string().required('Campo obrigatorio.'),
    cellphone: yup.string().required('Campo obrigatorio.'),
    email: yup.string().required('Campo obrigatorio.'),
  });

  const methods = useForm({
    resolver: yupResolver(rules),
  });

  return (
    <Grid
      width="100%"
      height="100%"
      gridTemplateColumns={{
        xsm: '100%',
        lg: '50% 50%',
      }}
    >
      <Flex as="main" flexDirection="column" pl="3rem" pt="3rem">
        <Text as="h1" fontWeight="bolder" color="green-primary-700">
          Meu Perfil
        </Text>

        <Flex alignItems="center" mt="1.5rem">
          <Div
            borderRadius="50%"
            bg="green-primary-700"
            px="0.6rem"
            py="0.5rem"
          >
            <Img
              src="/images/user_icon.svg"
              alt="Ícone representando uma pessoa"
              height="2.5rem"
              width="2.5rem"
            />
          </Div>
          <Flex alignItems="center" cursor="pointer">
            <Img
              src="/images/camera_icon.svg"
              alt="Ícone verde de camêra"
              ml="1rem"
              cursor="pointer"
            />
            <Text ml="0.5rem" color="green-primary-700" fontWeight="bolder">
              Alterar Foto
            </Text>
          </Flex>
        </Flex>

        <Grid
          gridTemplateColumns="repeat(3, 1fr)"
          gridTemplateRows="repeat(3, 1fr)"
          gridRowGap="1rem"
          gridColumnGap="0.5rem"
          mt="1.5rem"
        >
          <FormProvider {...methods}>
            <Div as="label" gridColumn="1 / span 3">
              <FormInput
                label="Nome"
                register={methods.register}
                validationName="ownerData.requester"
              />
            </Div>
            <Div as="label" gridColumn="1 / span 1">
              <FormInput
                label="CPF"
                register={methods.register}
                validationName="ownerData.requester"
              />
            </Div>
            <Div as="label" gridColumn="2 / span 1">
              <FormInput
                label="RG"
                register={methods.register}
                validationName="ownerData.requester"
              />
            </Div>
            <Div as="label" gridColumn="3 / span 1">
              <FormInput
                label="Data de Nascimento"
                register={methods.register}
                validationName="ownerData.requester"
              />
            </Div>
            <Div as="label" gridColumn="1 / span 1">
              <FormInput
                label="Celular"
                register={methods.register}
                validationName="ownerData.requester"
              />
            </Div>
            <Div as="label" gridColumn="2 / span 2">
              <FormInput
                label="Email"
                register={methods.register}
                validationName="ownerData.requester"
              />
            </Div>
            <Div as="label" mt="1rem" gridColumn="1 / span 2">
              <FormInput
                label="Senha"
                register={methods.register}
                validationName="ownerData.requester"
              />
            </Div>
            <Div
              alignSelf="center"
              justifySelf="center"
              gridColumn="3 / span 1"
              mt="1.5rem"
              cursor="pointer"
            >
              <Text fontWeight="bolder" color="green-primary-700">
                Alterar Senha
              </Text>
            </Div>
          </FormProvider>
        </Grid>
        <DefaultButton
          width="300px"
          height="45px"
          mt="2rem"
          bg="green-primary-700"
          color="white"
          fontSize="1.2rem"
          border="0px"
          borderRadius="100px"
          cursor="pointer"
        >
          SALVAR ALTERAÇÕES
        </DefaultButton>
      </Flex>
      <Flex alignItems="center">
        <Img
          src="/gifs/user_profile.gif"
          alt="GIF com um cadeado fechando"
          display={{
            xsm: 'none',
            lg: 'flex',
          }}
          width="470px"
          height="390px"
        />
      </Flex>
    </Grid>
  );
};

export default Profile;
