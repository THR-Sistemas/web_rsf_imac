import MaskedInput from 'components/Inputs/MaskedInput';
import { CELLPHONE_MASK, CEP_MASK, CNPJ_MASK, CPF_MASK } from 'utils/constants';
import React, { useEffect, useRef, useState } from 'react';
import FormInput from 'components/Inputs/FormInput';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import FormSelect, { FormSelectOption } from 'components/Selects/FormSelect';
import axios from 'axios';

interface Props {
  methods: any;
}

interface IFile {
  file: File | null;
  name: string;
  wasUploaded: boolean;
}

const OwnerData = ({ methods }: Props) => {
  const { register, setValue, watch, getValues } = methods;

  const [files, setFiles] = useState<Array<IFile>>([]);
  const applicantTypes = useRef<Array<FormSelectOption>>([]);
  const zipCodeLastSearch = useRef<string>('');

  const zipCode = watch('ownerData.zipCode');

  const token = localStorage.getItem('accessToken');

  const searchAddressByZipCode = (zipCodeSearch: string) => {
    try {
      axios
        .get(`https://viacep.com.br/ws/${zipCodeSearch}/json/`)
        .then(({ status, data }) => {
          if (status !== 200) return;

          const { logradouro, complemento, bairro, localidade, uf } = data;

          setValue('ownerData.address', logradouro);
          setValue('ownerData.complement', complemento);
          setValue('ownerData.district', bairro);
          setValue('ownerData.city', localidade);
          setValue('ownerData.state', uf);
        });
    } catch (error) {}
  };

  useEffect(() => {
    if (zipCode && zipCode.length === 9) {
      if (zipCode !== zipCodeLastSearch.current) {
        zipCodeLastSearch.current = zipCode;
        searchAddressByZipCode(zipCodeLastSearch.current.replace('-', ''));
      }
    }
  }, [zipCode]);

  useEffect(() => {
    register('ownerData.files');

    const getData = async () => {
      try {
        const applicantTypesRequest = axios.get(
          `${process.env.REACT_APP_BACKEND_URL}support-table/?type=11`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const ownerDocuments = axios.get(
          `${process.env.REACT_APP_BACKEND_URL}support-table/?type=2`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        axios.all([applicantTypesRequest, ownerDocuments]).then((responses) => {
          responses[0].data.forEach((item: any) =>
            applicantTypes.current.push({ id: item.id, label: item.name }),
          );

          const temp: Array<IFile> = [];

          responses[1].data.forEach((item: any) =>
            temp.push({ wasUploaded: false, name: item.name, file: null }),
          );

          setFiles(temp);
        });
      } catch (error) {}
    };

    const values = getValues('ownerData');

    if (values.files) {
      setFiles(values.files);
    } else {
      getData();
    }
  }, []);

  return (
    <Grid
      height="100%"
      width="100%"
      gridTemplateRows="repeat(10, 5rem)"
      gridTemplateColumns="repeat(5, 1fr)"
      mt="1rem"
    >
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 3"
      >
        <FormSelect
          label="Requerente"
          options={applicantTypes.current}
          validationName="ownerData.requester"
          formContext={methods}
          errors={methods.formState.errors?.ownerData?.requester}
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
        <MaskedInput
          label="CPF/CNPJ"
          register={register}
          validationName="ownerData.cpfCnpj"
          errors={methods.formState.errors?.ownerData?.cpfCnpj}
          mask={methods.watch('cpfCnpj')?.lenght > 14 ? CNPJ_MASK : CPF_MASK}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="5 / span 1"
      >
        <FormInput
          label="RG/SSP"
          register={register}
          validationName="ownerData.rg"
          errors={methods.formState.errors?.ownerData?.rg}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 4"
      >
        <MaskedInput
          label="Nome Completo"
          register={register}
          validationName="ownerData.name"
          errors={methods.formState.errors?.ownerData?.name}
          mask={/^[A-Za-z]+$/}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="5 / span 1"
      >
        <MaskedInput
          label="Data de Nascimento"
          register={register}
          validationName="ownerData.birthDate"
          mask={'00/00/0000'}
          errors={methods.formState.errors?.ownerData?.birthDate}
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
        <MaskedInput
          label="Naturalidade"
          register={register}
          validationName="ownerData.naturalness"
          errors={methods.formState.errors?.ownerData?.naturalness}
          mask={/^[A-Za-z]+$/}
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
        <MaskedInput
          label="Nacionalidade"
          register={register}
          validationName="ownerData.nationality"
          errors={methods.formState.errors?.ownerData?.nationality}
          mask={/^[A-Za-z]+$/}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="5 / span 1"
      >
        <FormSelect
          label="Estado Civil"
          options={[
            { id: 1, label: 'Solteiro(a)' },
            { id: 2, label: 'Casado(a)' },
            { id: 3, label: 'Separado(a)' },
            { id: 4, label: 'Divorciado(a)' },
            { id: 5, label: 'Viúvo(a)' },
          ]}
          validationName="ownerData.maritalStatus"
          formContext={methods}
          errors={methods.formState.errors?.ownerData?.maritalStatus}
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
        <MaskedInput
          label="Celular"
          register={register}
          validationName="ownerData.cellphone"
          errors={methods.formState.errors?.ownerData?.cellphone}
          mask={CELLPHONE_MASK}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="3 / span 3"
      >
        <FormInput
          label="E-mail"
          register={register}
          validationName="ownerData.email"
          errors={methods.formState.errors?.ownerData?.email}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 4"
      >
        <FormInput
          label="Logradouro"
          register={register}
          validationName="ownerData.patio"
          errors={methods.formState.errors?.ownerData?.patio}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="5 / span 1"
      >
        <MaskedInput
          label="CEP"
          register={register}
          validationName="ownerData.zipCode"
          errors={methods.formState.errors?.ownerData?.zipCode}
          mask={CEP_MASK}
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
          label="Endereço"
          register={register}
          validationName="ownerData.address"
          errors={methods.formState.errors?.ownerData?.address}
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
          label="Número"
          register={register}
          validationName="ownerData.addressNumber"
          errors={methods.formState.errors?.ownerData?.addressNumber}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="5 / span 1"
      >
        <FormInput
          label="Bairro"
          register={register}
          validationName="ownerData.district"
          errors={methods.formState.errors?.ownerData?.district}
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
          label="Complemento"
          register={register}
          validationName="ownerData.complement"
          errors={methods.formState.errors?.ownerData?.complement}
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
          label="Estado"
          register={register}
          validationName="ownerData.state"
          errors={methods.formState.errors?.ownerData?.state}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="5 / span 1"
      >
        <FormInput
          label="Cidade"
          register={register}
          validationName="ownerData.city"
          errors={methods.formState.errors?.ownerData?.city}
        />
      </Div>

      <Div
        height="200px"
        gridColumn="1 / span 5"
        gridRow="8 / span 3"
        mt="1rem"
        pl="1rem"
        overflow="auto"
      >
        <Text as="strong" fontSize="1.2rem" fontWeight="bolder">
          Upload de documentos
        </Text>

        {methods.formState.errors?.ownerData?.files?.message && (
          <Text color="red-negative">
            {methods.formState.errors?.ownerData?.files?.message}
          </Text>
        )}

        <Flex flexDirection="column">
          {files.map((file, index) => {
            if (file.wasUploaded) {
              return (
                <Flex width="100%" mt="1rem">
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
                      mr="1rem"
                    />
                    <Text fontSize="1.1rem" fontWeight="bolder" mr="1rem">
                      Tipo do Documento: {file.name}
                    </Text>
                    <Text fontSize="1.1rem" fontWeight="bolder">
                      Especificação do Documento: {file.file!.name}
                    </Text>
                  </Flex>
                  <Img
                    src="/images/eye_icon.svg"
                    ml="1rem"
                    cursor="pointer"
                    onClick={() => {
                      window.open(URL.createObjectURL(file.file!), '_blank');
                    }}
                  />
                  <Img
                    src="/images/trash_icon.svg"
                    ml="1rem"
                    cursor="pointer"
                    onClick={() => {
                      const changedFile = { ...files[index] };

                      changedFile.wasUploaded = false;

                      const changedFiles = [...files];

                      changedFiles.splice(index, 1, changedFile);

                      setValue('ownerData.files', changedFiles);

                      setFiles(changedFiles);
                    }}
                  />
                </Flex>
              );
            }

            return (
              <Flex width="100%" mt="1rem">
                <Flex
                  alignItems="center"
                  width="90%"
                  height="3.5rem"
                  bg="dark-primary-50"
                  opacity="0.5"
                  borderRadius="0.75rem"
                >
                  <Grid width="100%" gridTemplateColumns={'1fr 1fr'}>
                    <Flex flexDirection="row" alignItems="center" pl="1.5rem">
                      <Img src="/images/file_rounded_blue_icon.svg" mr="1rem" />
                      <Text fontWeight="bolder" fontSize="1.1rem">
                        {' '}
                        Documento: {file.name}
                      </Text>
                    </Flex>

                    <Flex flexDirection="row" alignItems="center">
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
                            const changedFiles = [...files];

                            changedFiles.splice(index, 1, {
                              name: files[index].name!,
                              file: newFile,
                              wasUploaded: true,
                            });
                            setValue('ownerData.files', changedFiles);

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
                  </Grid>
                </Flex>
              </Flex>
            );
          })}
        </Flex>
      </Div>
    </Grid>
  );
};

export default OwnerData;
