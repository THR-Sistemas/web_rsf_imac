import MaskedInput from 'components/Inputs/MaskedInput';
import React, { useEffect, useState } from 'react';
import { CELLPHONE_MASK, CEP_MASK, CPF_MASK } from 'utils/constants';
import FormInput from '../../../../components/Inputs/FormInput';
import Div from '../../../../components/styled/Containers/Div';
import Flex from '../../../../components/styled/Containers/Flex';
import Grid from '../../../../components/styled/Containers/Grid';
import Img from '../../../../components/styled/Images/Img';
import Text from '../../../../components/styled/Texts/Text';

interface Props {
  methods: any;
}

const LegalRepresentative = ({ methods }: Props) => {
  const { register, setValue } = methods;

  const [files, setFiles] = useState<Array<File>>([]);

  useEffect(() => {
    register('legalRepresentative.files');
  }, []);

  return (
    <Grid
      height="100%"
      width="100%"
      gridTemplateRows="repeat(8, 5rem)"
      gridTemplateColumns="repeat(4, 1fr)"
      mt="1rem"
    >
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 2"
      >
        <MaskedInput
          label="Nome do Representante Legal"
          register={register}
          validationName="legalRepresentative.name"
          errors={methods.formState.errors?.legalRepresentative?.name}
          mask={/^[A-Za-z]+$/}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="3 / span 1"
      >
        <FormInput
          label="CPF"
          register={register}
          validationName="legalRepresentative.cpf"
          errors={methods.formState.errors?.legalRepresentative?.cpf}
          mask={CPF_MASK}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="4 / span 1"
      >
        <FormInput
          label="RG"
          register={register}
          validationName="legalRepresentative.rg"
          errors={methods.formState.errors?.legalRepresentative?.rg}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 3"
      >
        <FormInput
          label="Função"
          register={register}
          validationName="legalRepresentative.function"
          errors={methods.formState.errors?.legalRepresentative?.function}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="4 / span 1"
      >
        <FormInput
          label="Celular"
          register={register}
          validationName="legalRepresentative.cellphone"
          errors={methods.formState.errors?.legalRepresentative?.cellphone}
          mask={CELLPHONE_MASK}
        />
      </Div>

      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 1"
      >
        <FormInput
          label="E-mail"
          register={register}
          validationName="legalRepresentative.email"
          errors={methods.formState.errors?.legalRepresentative?.email}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="2 / span 1"
      >
        <FormInput
          label="CEP"
          register={register}
          validationName="legalRepresentative.zipCode"
          errors={methods.formState.errors?.legalRepresentative?.zipCode}
          mask={CEP_MASK}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="3 / span 2"
      >
        <FormInput
          label="Endereço"
          register={register}
          validationName="legalRepresentative.address"
          errors={methods.formState.errors?.legalRepresentative?.address}
        />
      </Div>

      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 1"
      >
        <FormInput
          label="Número"
          register={register}
          validationName="legalRepresentative.addressNumber"
          errors={methods.formState.errors?.legalRepresentative?.addressNumber}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="2 / span 3"
      >
        <FormInput
          label="Bairro"
          register={register}
          validationName="legalRepresentative.district"
          errors={methods.formState.errors?.legalRepresentative?.district}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 2"
      >
        <FormInput
          label="Complemento"
          register={register}
          validationName="legalRepresentative.complement"
          errors={methods.formState.errors?.legalRepresentative?.complement}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="3 / span 1"
      >
        <FormInput
          label="Estado"
          register={register}
          validationName="legalRepresentative.state"
          errors={methods.formState.errors?.legalRepresentative?.state}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="4 / span 1"
      >
        <FormInput
          label="Cidade"
          register={register}
          validationName="legalRepresentative.city"
          errors={methods.formState.errors?.legalRepresentative?.city}
        />
      </Div>

      <Div
        height="175px"
        gridColumn="1 / span 5"
        gridRow="6 / span 2"
        mt="1rem"
        pl="1rem"
        overflow="auto"
      >
        <Text as="strong" fontSize="1.2rem" fontWeight="bolder">
          Upload de documentos
        </Text>

        {methods.formState.errors?.legalRepresentative?.files?.message && (
          <Text color="red-negative">
            {methods.formState.errors?.legalRepresentative?.files?.message}
          </Text>
        )}

        <Flex flexDirection="column">
          {files.map((file, index) => {
            return (
              <Flex key={index} width="100%" mt="1rem">
                <Flex
                  width="90%"
                  height="3.5rem"
                  alignItems="center"
                  bg="green-primary-200"
                  opacity="0.5"
                  borderRadius="0.75rem"
                >
                  <Img
                    src="/images/green_circle_check_icon.svg"
                    height="50px"
                    width="50px"
                    ml="1rem"
                    mr="2rem"
                  />
                  <Text fontSize="1.1rem" fontWeight="bolder">
                    Especificação do Documento: {file.name}
                  </Text>
                </Flex>
                <Img
                  src="/images/eye_icon.svg"
                  ml="1rem"
                  cursor="pointer"
                  onClick={() => {
                    window.open(URL.createObjectURL(file), '_blank');
                  }}
                />
                <Img
                  src="/images/trash_icon.svg"
                  ml="1rem"
                  cursor="pointer"
                  onClick={() => {
                    const changedFiles = [...files];
                    changedFiles.splice(index, 1);

                    setValue('legalRepresentative.files', changedFiles);

                    setFiles(changedFiles);
                  }}
                />
              </Flex>
            );
          })}
          <Flex width="100%" mt="1rem">
            <Flex
              alignItems="center"
              width="90%"
              height="3.5rem"
              bg="dark-primary-50"
              opacity="0.5"
              borderRadius="0.75rem"
            >
              <Flex
                height="50px"
                width="50px"
                justifyContent="center"
                alignItems="center"
                ml="1rem"
                bg="blue-positive"
                opacity="0.5"
                borderRadius="50%"
              ></Flex>
              <Img
                src="/images/file_icon.svg"
                height="30px"
                width="30px"
                position="relative"
                right="2.4rem"
              />
              <Text
                fontSize="1.1rem"
                fontWeight="bolder"
                color="blue-positive"
                mr="0.2rem"
                style={{
                  cursor: 'pointer',
                }}
                onClick={async () => {
                  const tempInput = document.createElement('input');
                  tempInput.type = 'file';
                  tempInput.onchange = () => {
                    if (!tempInput.files) {
                      return;
                    }

                    const newFile = tempInput.files[0];
                    const changedFiles = [...files, newFile];

                    setValue('legalRepresentative.files', changedFiles);

                    setFiles(changedFiles);
                  };
                  tempInput.click();
                }}
              >
                Clique aqui
              </Text>
              <Text fontSize="1.1rem" fontWeight="bolder">
                para inserir o documento
              </Text>
            </Flex>
          </Flex>
        </Flex>
      </Div>
    </Grid>
  );
};

export default LegalRepresentative;
