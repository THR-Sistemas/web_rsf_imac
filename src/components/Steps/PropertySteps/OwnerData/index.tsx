import MaskedInput from 'components/Inputs/MaskedInput';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import FormInput from 'components/Inputs/FormInput';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import axios, { AxiosError } from 'axios';
import { getSupportTable } from 'services/http/supportTable';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import { useDebounce } from 'hooks/useDebounce';
import { setDefaultSelectValues } from 'utils/select';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import { ISelectOption } from 'types/Select';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { ISupportTable } from 'types/SupportTable';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import DefaultButtonCursor from 'components/Buttons/DefaultButtonCursor';

interface Props {
  methods: any;
  isDisabled: boolean;
}

interface IFile {
  file: File | null;
  name: string;
  wasUploaded: boolean;
  application_type?: string;
}

const OwnerData = ({ methods, isDisabled }: Props) => {
  const { register, setValue, watch, getValues, formState, trigger } = methods;

  const [files, setFiles] = useState<Array<IFile>>([]);
  const [showModal, setShowModal] = useState(false);
  const [currentOwnerIndex, setCurrentOwnerIndex] = useState(0);
  const [ownersList, setOwnersList] = useState<any[]>(
    getValues('ownerData') || [],
  );
  const postalCodeLastSearch = useRef<string>('');

  const postalCode = useDebounce(
    watch(`ownerData[${currentOwnerIndex}].postal_code`),
    800,
  );

  const addressTypeOption = useMemo(
    () => [
      { value: '1', label: 'Alameda' },
      { value: '2', label: 'Avenida' },
      { value: '3', label: 'Chacara' },
      { value: '4', label: 'Colonia' },
      { value: '5', label: 'Conjunto' },
      { value: '6', label: 'Distrito' },
      { value: '7', label: 'Industrial' },
      { value: '8', label: 'Estrada' },
      { value: '9', label: 'Fazenda' },
      { value: '10', label: 'Loteamento' },
      { value: '11', label: 'Rio' },
      { value: '12', label: 'Rodovia' },
      { value: '13', label: 'Rua' },
      { value: '14', label: 'Sitio' },
      { value: '15', label: 'Travessa' },
      { value: '16', label: 'Vila' },
    ],
    [],
  );

  const maritalStatusOptions = useMemo(
    () => [
      { value: 'solteiro', label: 'Solteiro(a)' },
      { value: 'casado', label: 'Casado(a)' },
      { value: 'separado', label: 'Separado(a)' },
      { value: 'divorciado', label: 'Divorciado(a)' },
      { value: 'viuvo', label: 'Viúvo(a)' },
    ],
    [],
  );

  const searchAddressBypostalCode = (postalCodeSearch: string) => {
    try {
      axios
        .get(`https://viacep.com.br/ws/${postalCodeSearch}/json/`)
        .then(({ status, data }) => {
          if (status !== 200) return;

          const { logradouro, complemento, bairro, localidade, uf } = data;

          setValue(`ownerData[${currentOwnerIndex}].address`, logradouro);
          setValue(`ownerData[${currentOwnerIndex}].complement`, complemento);
          setValue(`ownerData[${currentOwnerIndex}].neighborhood`, bairro);
          setValue(`ownerData[${currentOwnerIndex}].city`, localidade);
          setValue(`ownerData[${currentOwnerIndex}].state`, uf);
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

  const { data: applicantTypesOptions } = useQuery<
    ISupportTable[],
    AxiosError<ResponseErrors>,
    ISelectOption<string>[]
  >(
    ['supportTableTipoDoRequerent'],
    () =>
      getSupportTable({
        type: SupportTableEnum.TipoDoRequerente,
        active: true,
      }),
    {
      select: (data) => {
        return data?.map((role) => {
          return { value: role.id, label: role.name };
        });
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  useEffect(() => {
    const values = getValues('ownerData');
    for (let i = 0; i < (getValues('ownerData')?.length || 1); i++) {
      register(`ownerData[${i}].files`);

      const getFiles = async () => {
        try {
          const ownerDocuments = await getSupportTable({
            type: SupportTableEnum.Proprietario,
            active: true,
          });

          const temp: Array<IFile> = [];

          ownerDocuments.forEach((item: any, index) => {
            if (values?.[i]?.files && isDisabled) {
              temp.push({ ...values[i].files[index], name: item.name });
            } else {
              temp.push({ wasUploaded: false, name: item.name, file: null });
            }
          });

          setFiles(temp);
        } catch (error) {}
      };

      if (values?.[i]?.files && isDisabled) {
        setFiles(values[i].files);
      } else {
        getFiles();
      }
    }
  }, []);

  const openModal = (index?: number) => {
    setShowModal((prev) => !prev);
    if (showModal && index) setCurrentOwnerIndex(index);
  };

  useEffect(() => {
    for (let i = 0; i < (getValues('ownerData')?.length || 1); i++) {
      setDefaultSelectValues(
        `ownerData[${i}].address_type`,
        addressTypeOption,
        getValues,
        setValue,
      );

      if (applicantTypesOptions) {
        setDefaultSelectValues(
          `ownerData[${i}].application_type`,
          applicantTypesOptions,
          getValues,
          setValue,
        );
      }

      setDefaultSelectValues(
        `ownerData[${i}].marital_status`,
        maritalStatusOptions,
        getValues,
        setValue,
      );
    }
  }, [
    addressTypeOption,
    currentOwnerIndex,
    getValues,
    maritalStatusOptions,
    setValue,
    applicantTypesOptions,
  ]);

  return (
    <>
      {!showModal ? (
        <Flex height="100%" width="100%" mt="1rem" flexDirection="column">
          <Flex flexDirection="column">
            {ownersList.length > 0 &&
              ownersList?.map?.((res: any, index: number) => (
                <Flex mb="16px" key={Math.random()}>
                  <Flex
                    background="#9CDBAD"
                    minHeight="4rem"
                    alignItems="center"
                    borderRadius="142px"
                    padding="0 2rem"
                    color="white"
                    width="calc(100% - 2rem)"
                  >
                    <Div
                      display={{
                        xxsm: 'none',
                        xsm: 'none',
                        sm: 'flex',
                        lg: 'flex',
                      }}
                      width="33%"
                      justifyContent="start"
                      key={index + res?.name}
                    >
                      {res?.name}
                    </Div>
                    <Div
                      display={{
                        xxsm: 'none',
                        xsm: 'none',
                        sm: 'flex',
                        lg: 'flex',
                      }}
                      width="33%"
                      justifyContent="center"
                      key={index + res?.document_number}
                    >
                      {res?.document_number || res?.cpfCpnj}
                    </Div>
                    <Flex width="33%" justifyContent="end" key={index}>
                      <Img
                        display="inline-block"
                        src="/icons/black_edit_icon.svg"
                        height="2.5rem"
                        width="2.5rem"
                        ml="1rem"
                        cursor="pointer"
                        onClick={() => {
                          openModal(index || 0);
                          setCurrentOwnerIndex(index || 0);
                        }}
                      />
                    </Flex>
                  </Flex>
                  <Flex
                    width="2rem"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Img
                      display={isDisabled ? 'none' : 'inline-block'}
                      src="/icons/trash_icon.svg"
                      height="2rem"
                      width="2rem"
                      ml="1rem"
                      cursor={isDisabled ? 'not-allowed' : 'pointer'}
                      onClick={() => {
                        if (isDisabled) return;
                        const tempOwnerData = getValues('ownerData');
                        tempOwnerData?.splice(index, 1);
                        setValue(`ownerData`, tempOwnerData);
                        setOwnersList([...tempOwnerData]);
                      }}
                    />
                  </Flex>
                </Flex>
              ))}
          </Flex>
          <Flex flexDirection="column">
            <Div key={Math.random()}>
              <DefaultButtonCursor
                minWidth={{
                  xxsm: '10rem',
                  xsm: '12rem',
                  lg: '18rem',
                }}
                display="flex"
                justifyContent="start !important"
                alignItems="center"
                minHeight="2.75rem"
                backgroundColor="#9CDBAD"
                paddingTop="0 !important"
                paddingLeft="0.5rem"
                cursor={isDisabled ? 'not-allowed' : 'pointer'}
                onClick={() => {
                  if (isDisabled) return;

                  openModal(ownersList?.length || 0);
                  setCurrentOwnerIndex(ownersList?.length || 0);
                }}
              >
                <Img
                  src="/icons/user_icon_inverted.svg"
                  width="1.875rem"
                  height="1.875rem"
                  cursor="pointer"
                  background="white"
                  borderRadius="50%"
                  mr="0.5rem"
                />
                <Text
                  width="1.875rem"
                  as="span"
                  fontSize={{
                    xxsm: '0.7rem',
                    xsm: '0.9rem',
                    md: '0.9rem',
                  }}
                >
                  Adicionar Proprietário
                </Text>
              </DefaultButtonCursor>
            </Div>
          </Flex>
        </Flex>
      ) : (
        <Grid
          height="100%"
          width="100%"
          gridTemplateRows={{
            xxsm: 'repeat(18, 1fr)',
            xsm: 'repeat(18, 1fr)',
            lg: 'repeat(10, 1fr)',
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
              lg: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '1 / span 3',
            }}
          >
            <FormReactSelect
              control={methods.control}
              label="Requerente"
              validationName={`ownerData[${currentOwnerIndex}].application_type`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.application_type
              }
              options={applicantTypesOptions}
              disabled={isDisabled}
              selectStyles={{
                control: (baseStyles) => ({
                  ...baseStyles,
                  borderColor: '#DCDCDC !important',
                  outline: 'none',
                  borderRadius: '0.6rem',
                  height: '3rem',
                }),
                container: (baseStyles) => ({
                  ...baseStyles,
                  outline: 'none',
                }),
              }}
            ></FormReactSelect>
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '4 / span 1',
            }}
          >
            <MaskedInput
              label="CPF/CNPJ"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].cpfCnpj`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.cpfCnpj
              }
              mask={[
                { mask: '000.000.000-00' },
                { mask: '00.000.000/0000-00' },
              ]}
              disabled={isDisabled}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xsm: '0rem',
              lg: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '5 / span 1',
            }}
          >
            <FormInput
              label="RG/SSP"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].identity_document`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.identity_document
              }
              // mask={'00.000.000-0'}
              disabled={isDisabled}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '1 / span 4',
            }}
          >
            <FormInput
              label="Nome Completo"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].name`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]?.name
              }
              disabled={isDisabled}
              // mask={/^[A-Za-z]+$/}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '5 / span 1',
            }}
          >
            <MaskedInput
              label="Data de Nascimento"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].birth_date`}
              mask={'00/00/0000'}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.birth_date
              }
              disabled={isDisabled}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '1 / span 2',
            }}
          >
            <FormInput
              label="Naturalidade"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].nativity`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.nativity
              }
              disabled={isDisabled}
              // mask={/^[A-Za-z]+$/}
            />
          </Div>

          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '3 / span 2',
            }}
          >
            <FormInput
              label="Nacionalidade"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].nationality`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.nationality
              }
              disabled={isDisabled}
              // mask={/^[A-Za-z]+$/}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '5 / span 1',
            }}
          >
            {/* <FormSelect
              label="Estado Civil"
              options={}
              validationName={`ownerData[${currentOwnerIndex}].marital_status`}
              formContext={methods}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.marital_status
              }
            /> */}
            <FormReactSelect
              control={methods.control}
              label="Estado Civil"
              validationName={`ownerData[${currentOwnerIndex}].marital_status`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.marital_status
              }
              options={maritalStatusOptions}
              disabled={isDisabled}
              selectStyles={{
                control: (baseStyles) => ({
                  ...baseStyles,
                  borderColor: '#DCDCDC !important',
                  outline: 'none',
                  borderRadius: '0.6rem',
                  height: '3rem',
                }),
                container: (baseStyles) => ({
                  ...baseStyles,
                  outline: 'none',
                }),
              }}
            ></FormReactSelect>
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '1 / span 2',
            }}
          >
            <MaskedInput
              label="Celular"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].mobile_number`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.mobile_number
              }
              mask={'(00) 00000-0000'}
              disabled={isDisabled}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '3 / span 3',
            }}
          >
            <FormInput
              label="E-mail"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].email`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]?.email
              }
              disabled={isDisabled}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '1 / span 4',
            }}
          >
            {/* <FormSelect
              label="Logradouro"
              options={addressTypeOption}
              validationName={`ownerData[${currentOwnerIndex}].address_type`}
              formContext={methods}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.address_type
              }
            /> */}
            <FormReactSelect
              control={methods.control}
              label="Logradouro"
              validationName={`ownerData[${currentOwnerIndex}].address_type`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.address_type
              }
              options={addressTypeOption}
              disabled={isDisabled}
              selectStyles={{
                control: (baseStyles) => ({
                  ...baseStyles,
                  borderColor: '#DCDCDC !important',
                  outline: 'none',
                  borderRadius: '0.6rem',
                  height: '3rem',
                }),
                container: (baseStyles) => ({
                  ...baseStyles,
                  outline: 'none',
                }),
              }}
            ></FormReactSelect>
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '5 / span 1',
            }}
          >
            <MaskedInput
              label="CEP"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].postal_code`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.postal_code
              }
              mask={'00000-000'}
              disabled={isDisabled}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '1 / span 3',
            }}
          >
            <FormInput
              label="Endereço"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].address`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.address
              }
              disabled={isDisabled}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '4 / span 1',
            }}
          >
            <FormInput
              label="Número"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].number`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]?.number
              }
              disabled={isDisabled}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '5 / span 1',
            }}
          >
            <FormInput
              label="Bairro"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].neighborhood`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.neighborhood
              }
              disabled={isDisabled}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '0rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '1 / span 3',
            }}
          >
            <FormInput
              label="Complemento"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].complement`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]
                  ?.complement
              }
              disabled={isDisabled}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '4 / span 1',
            }}
          >
            <FormInput
              label="Estado"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].state`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]?.state
              }
              disabled={true}
            />
          </Div>
          <Div
            as="label"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              lg: '1rem',
            }}
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '5 / span 1',
            }}
          >
            <FormInput
              label="Cidade"
              register={register}
              validationName={`ownerData[${currentOwnerIndex}].city`}
              errors={
                methods.formState.errors?.ownerData?.[currentOwnerIndex]?.city
              }
              disabled={isDisabled}
            />
          </Div>

          <Div
            height="200px"
            gridColumn={{
              xxsm: '1 / span 10',
              xsm: '1 / span 10',
              lg: '1 / span 5',
            }}
            gridRow={{
              xxsm: '19 / span 10',
              xsm: '19 / span 10',
              lg: '8 / span 2',
            }}
            mt="1rem"
            pl="0rem"
            overflow="auto"
          >
            <Text as="strong" fontSize="1.2rem" fontWeight="700">
              Upload de documentos
            </Text>

            {methods.formState.errors?.ownerData?.[currentOwnerIndex]?.files
              ?.message && (
              <Text color="red-negative">
                {
                  methods.formState.errors?.ownerData?.[currentOwnerIndex]
                    ?.files?.message
                }
              </Text>
            )}

            <Flex flexDirection="column">
              {files?.length > 0 &&
                files?.map((file, index) => {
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
                            src="/icons/green_circle_check_icon.svg"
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
                            Especificação do Documento: {file.file!.name}
                          </Text>
                        </Flex>
                        <Img
                          src="/icons/eye_icon.svg"
                          ml="1rem"
                          cursor="pointer"
                          onClick={async () => {
                            console.log('entrou no click', file);
                            window.open(
                              URL.createObjectURL(file.file!),
                              '_blank',
                            );
                          }}
                        />
                        <Img
                          display={isDisabled ? 'none' : 'initial'}
                          src="/icons/trash_icon.svg"
                          ml="1rem"
                          cursor="pointer"
                          onClick={() => {
                            const changedFile = { ...files[index] };

                            changedFile.wasUploaded = false;

                            const changedFiles = [...files];

                            changedFiles.splice(index, 1, changedFile);

                            setValue(
                              `ownerData[${currentOwnerIndex}].files`,
                              changedFiles,
                            );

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
                              src="/icons/file_rounded_blue_icon.svg"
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
                                const tempInput =
                                  document.createElement('input');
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
                                  setValue(
                                    `ownerData[${currentOwnerIndex}].files`,
                                    changedFiles,
                                  );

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
          <Flex>
            <Div key={Math.random()}>
              <DefaultButtonCursor
                minWidth={{
                  xxsm: '8rem',
                  xsm: '12rem',
                  md: '18rem',
                }}
                display="flex"
                justifyContent="start !important"
                alignItems="center"
                minHeight="2.75rem"
                backgroundColor="#9CDBAD"
                paddingTop="0 !important"
                paddingLeft="0.5rem"
                cursor={isDisabled ? 'not-allowed' : 'pointer'}
                onClick={async () => {
                  if (isDisabled) return;

                  await trigger(`ownerData.${currentOwnerIndex}`);
                  if (formState?.errors?.ownerData) return;
                  const tempOwners = getValues('ownerData');
                  setOwnersList(tempOwners);
                  openModal();
                }}
                overflow="auto"
              >
                <Img
                  src="/icons/user_icon_inverted.svg"
                  width="1.875rem"
                  height="1.875rem"
                  cursor="pointer"
                  background="white"
                  borderRadius="50%"
                  mr="0.5rem"
                />
                <Text
                  width="1.875rem"
                  as="span"
                  fontSize={{
                    xxsm: '0.7rem',
                    xsm: '0.9rem',
                    md: '0.9rem',
                  }}
                >
                  Salvar Proprietário
                </Text>
              </DefaultButtonCursor>
            </Div>
          </Flex>
        </Grid>
      )}
    </>
  );
};

export default OwnerData;
