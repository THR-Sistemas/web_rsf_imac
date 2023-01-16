import MaskedInput from 'components/Inputs/MaskedInput';
import React, { useEffect, useRef, useState } from 'react';
import FormInput from 'components/Inputs/FormInput';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import FormSelect, { FormSelectOption } from 'components/Selects/FormSelect';
import axios from 'axios';
import { getSupportTable } from 'services/http/supportTable';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import ImgWidth from 'components/styled/Images/ImgWidth';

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
  const [showModal, setShowModal] = useState(false);
  const applicantTypes = useRef<Array<FormSelectOption>>([]);
  const postalCodeLastSearch = useRef<string>('');

  const postalCode = watch('ownerData.postal_code');

  const searchAddressBypostalCode = (postalCodeSearch: string) => {
    try {
      axios
        .get(`https://viacep.com.br/ws/${postalCodeSearch}/json/`)
        .then(({ status, data }) => {
          if (status !== 200) return;

          const { logradouro, complemento, bairro, localidade, uf } = data;

          setValue('ownerData.address', logradouro);
          setValue('ownerData.complement', complemento);
          setValue('ownerData.neighborhood', bairro);
          setValue('ownerData.city', localidade);
          setValue('ownerData.state', uf);
        });
    } catch (error) {}
  };

  useEffect(() => {
    if (postalCode && postalCode.length === 9) {
      if (postalCode !== postalCodeLastSearch.current) {
        postalCodeLastSearch.current = postalCode;
        searchAddressBypostalCode(
          postalCodeLastSearch.current.replace('-', ''),
        );
      }
    }
  }, [postalCode]);

  useEffect(() => {
    register('ownerData.files');

    const getData = async () => {
      try {
        const applicantTypesRequest = await getSupportTable({
          type: SupportTableEnum.TipoDoRequerente,
          active: true,
        });

        const ownerDocuments = await getSupportTable({
          type: SupportTableEnum.Proprietario,
          active: true,
        });
        applicantTypesRequest.forEach((item: any) =>
          applicantTypes.current.push({ id: item.id, label: item.name }),
        );

        const temp: Array<IFile> = [];

        ownerDocuments.forEach((item: any) =>
          temp.push({ wasUploaded: false, name: item.name, file: null }),
        );

        setFiles(temp);
      } catch (error) {}
    };

    const values = getValues('ownerData');

    if (values.files) {
      setFiles(values.files);
    } else {
      getData();
    }
  }, []);

  const openModal = () => {
    setShowModal((prev) => !prev);
  };

  return (
    <>
      {!showModal ? (
        <Grid
          width="100%"
          height="100%"
          gridTemplateRows={{
            xxsm: 'repeat(1, 5rem)',
            xsm: 'repeat(2, 5rem)',
            md: 'repeat(5, 5rem)',
          }}
          gridTemplateColumns="repeat(5, 1fr)"
          mt="1rem"
        >
          <ImgWidth
            src="/images/ENTRAR.svg"
            width="18rem"
            height="4rem"
            cursor="pointer"
            onClick={openModal}
          />
        </Grid>
      ) : (
        <Grid
          height="100%"
          width="100%"
          gridTemplateRows={{
            xxsm: 'repeat(18, 1fr)',
            xsm: 'repeat(18, 1fr)',
            md: 'repeat(10, 1fr)',
          }}
          gridTemplateColumns="repeat(5, 1fr)"
          gridRowGap="0.5rem"
          mt="2rem"
        >
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '1 / span 3',
            }}
          >
            <FormSelect
              label="Requerente"
              options={applicantTypes.current}
              validationName="ownerData.application_type"
              formContext={methods}
              errors={methods.formState.errors?.ownerData?.application_type}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '4 / span 1',
            }}
          >
            <MaskedInput
              label="CPF/CNPJ"
              register={register}
              validationName="ownerData.cpfCnpj"
              errors={methods.formState.errors?.ownerData?.cpfCnpj}
              mask={[
                { mask: '000.000.000-00' },
                { mask: '00.000.000/0000-00' },
              ]}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xsm: '0rem',
              md: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '5 / span 1',
            }}
          >
            <MaskedInput
              label="RG/SSP"
              register={register}
              validationName="ownerData.identity_document"
              errors={methods.formState.errors?.ownerData?.identity_document}
              mask={'00.000.000-0'}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '1 / span 4',
            }}
          >
            <FormInput
              label="Nome Completo"
              register={register}
              validationName="ownerData.name"
              errors={methods.formState.errors?.ownerData?.name}
              // mask={/^[A-Za-z]+$/}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '5 / span 1',
            }}
          >
            <MaskedInput
              label="Data de Nascimento"
              register={register}
              validationName="ownerData.birth_date"
              mask={'00/00/0000'}
              errors={methods.formState.errors?.ownerData?.birth_date}
              // labelStyles={{ width: '11rem' }}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '1 / span 2',
            }}
          >
            <FormInput
              label="Naturalidade"
              register={register}
              validationName="ownerData.nativity"
              errors={methods.formState.errors?.ownerData?.nativity}
              // mask={/^[A-Za-z]+$/}
            />
          </Div>

          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '3 / span 2',
            }}
          >
            <FormInput
              label="Nacionalidade"
              register={register}
              validationName="ownerData.nationality"
              errors={methods.formState.errors?.ownerData?.nationality}
              // mask={/^[A-Za-z]+$/}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '5 / span 1',
            }}
          >
            <FormSelect
              label="Estado Civil"
              options={[
                { id: 'solteiro', label: 'Solteiro(a)' },
                { id: 'casado', label: 'Casado(a)' },
                { id: 'separado', label: 'Separado(a)' },
                { id: 'divorciado', label: 'Divorciado(a)' },
                { id: 'viuvo', label: 'Viúvo(a)' },
              ]}
              validationName="ownerData.marital_status"
              formContext={methods}
              errors={methods.formState.errors?.ownerData?.marital_status}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '1 / span 2',
            }}
          >
            <MaskedInput
              label="Celular"
              register={register}
              validationName="ownerData.mobile_number"
              errors={methods.formState.errors?.ownerData?.mobile_number}
              mask={'(00) 00000-0000'}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '3 / span 3',
            }}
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
              xxsm: '0rem',
              xsm: '0rem',
              md: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '1 / span 4',
            }}
          >
            <FormSelect
              label="Logradouro"
              options={[
                { id: 1, label: 'Alameda' },
                { id: 2, label: 'Avenida' },
                { id: 3, label: 'Chacara' },
                { id: 4, label: 'Colonia' },
                { id: 5, label: 'Conjunto' },
                { id: 6, label: 'Distrito' },
                { id: 7, label: 'Industrial' },
                { id: 8, label: 'Estrada' },
                { id: 9, label: 'Fazenda' },
                { id: 10, label: 'Loteamento' },
                { id: 11, label: 'Rio' },
                { id: 12, label: 'Rodovia' },
                { id: 13, label: 'Rua' },
                { id: 14, label: 'Sitio' },
                { id: 15, label: 'Travessa' },
                { id: 16, label: 'Vila' },
              ]}
              validationName="ownerData.address_type"
              formContext={methods}
              errors={methods.formState.errors?.ownerData?.address_type}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '5 / span 1',
            }}
          >
            <MaskedInput
              label="CEP"
              register={register}
              validationName="ownerData.postal_code"
              errors={methods.formState.errors?.ownerData?.postal_code}
              mask={'00000-000'}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '1 / span 3',
            }}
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
              xxsm: '0rem',
              xsm: '0rem',
              md: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '4 / span 1',
            }}
          >
            <FormInput
              label="Número"
              register={register}
              validationName="ownerData.number"
              errors={methods.formState.errors?.ownerData?.number}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '5 / span 1',
            }}
          >
            <FormInput
              label="Bairro"
              register={register}
              validationName="ownerData.neighborhood"
              errors={methods.formState.errors?.ownerData?.neighborhood}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '1 / span 3',
            }}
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
              xxsm: '0rem',
              xsm: '0rem',
              md: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '4 / span 1',
            }}
          >
            <FormInput
              label="Estado"
              register={register}
              validationName="ownerData.state"
              errors={methods.formState.errors?.ownerData?.state}
              disabled={true}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '5 / span 1',
            }}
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
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              md: '1 / span 5',
            }}
            gridRow={{
              xxsm: '19 / span 10',
              xsm: '19 / span 10',
              md: '8 / span 2',
            }}
            mt="1rem"
            pl="0rem"
            overflow="auto"
          >
            <Text as="strong" fontSize="1.2rem" fontWeight="700">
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
                    <Flex key={index + file.name} width="100%" mt="1rem">
                      <Flex
                        width={{
                          md: '90%',
                        }}
                        height={{
                          xxsm: '3.8rem',
                          xsm: '3.8rem',
                          md: '3.5rem',
                        }}
                        alignItems="center"
                        bg="green-primary-200"
                        opacity="1"
                        borderRadius="0.75rem"
                      >
                        <Img
                          src="/images/green_circle_check_icon.svg"
                          height="50px"
                          width="50px"
                          ml="1rem"
                          mr="1rem"
                        />
                        <Text fontSize="1.1rem" fontWeight="700" mr="1rem">
                          Tipo do Documento: {file.name}
                        </Text>
                        <Text fontSize="1.1rem" fontWeight="700">
                          {''}
                          Especificação do Documento:
                          {''}
                          {file.file!.name}
                        </Text>
                      </Flex>
                      <Img
                        src="/images/eye_icon.svg"
                        ml="1rem"
                        cursor="pointer"
                        onClick={() => {
                          window.open(
                            URL.createObjectURL(file.file!),
                            '_blank',
                          );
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
                  <Flex key={index + file.name} width="100%" mt="1rem">
                    <Flex
                      alignItems="center"
                      width={{
                        md: '90%',
                      }}
                      height={{
                        xxsm: '3.8rem',
                        xsm: '3.8rem',
                        md: '3.5rem',
                      }}
                      bg="dark-primary-50"
                      opacity="1"
                      borderRadius="0.75rem"
                    >
                      <Grid width="100%" gridTemplateColumns={'1fr 1fr'}>
                        <Flex
                          flexDirection="row"
                          alignItems="center"
                          pl="1.5rem"
                        >
                          <Img
                            src="/images/file_rounded_blue_icon.svg"
                            mr="1rem"
                          />
                          <Text fontWeight="700" fontSize="1.1rem">
                            {' '}
                            Documento: {file.name}
                          </Text>
                        </Flex>

                        <Flex
                          flexDirection="row"
                          alignItems="center"
                          justifyContent="flex-end"
                        >
                          <Text
                            fontSize="1.1rem"
                            fontWeight="700"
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
                          <Text fontSize="1.1rem" fontWeight="700">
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
      )}
    </>
  );
};

export default OwnerData;
