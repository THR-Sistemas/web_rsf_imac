import React, { useEffect, useRef, useState } from 'react';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Button from 'components/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import { AxiosError } from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useMutation, useQuery } from '@tanstack/react-query';
import { parseErrors, ResponseErrors } from 'utils/parseErrors';
import GridNone from 'components/styled/Containers/GridNone';
import {
  getCategoryById,
  getConditional,
  IConditionalQuery,
  patchConditional,
} from 'services/http/conditional';
import {
  ConditionalOrderingType,
  ICategory,
  IConditional,
} from 'types/Conditional';
import { IPaginate } from 'types/Pagination';
import { LoadingModal } from 'components/LoadingModal';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import FormInput from 'components/Inputs/FormInput';
import Label from 'components/styled/Containers/Labels';
import { useForm } from 'react-hook-form';
import { ISelectOption } from 'types/Select';
import { ConditionalOrderingOptions } from 'utils/selectOptions';
import Footer from 'components/Tables/DataTable/Footer';
import { Pagination } from 'components/Tables/DataTable/types';
import { FormReactSelect } from 'components/Selects/FormReactSelect';

interface IQueryForm {
  code?: number;
  offset?: number;
  limit?: number;
  category?: string;
  type?: ISelectOption<'A' | 'M' | 'D'>;
  frequency?: string;
  deadline?: string;
  file?: string;
  ordering?: ISelectOption<ConditionalOrderingType>;
}

const Conditional = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const MySwal = withReactContent(Swal);
  const maxRowNumber = 10;

  const [showModal, setShowModal] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState<IConditionalQuery>();

  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
  } = useForm<IQueryForm>();

  const handleFilter = (data: IQueryForm) => {
    const onlyNumbersCode = String(data.code).toLowerCase().replace('c', '0');

    setQuery({
      ...query,
      ...data,
      type: data?.type?.value,
      ordering: data?.ordering?.value,
      code: +onlyNumbersCode || null,
    });
    setPages({ ...pages, currentPage: 1 });
    setShowModal(false);
  };

  const { data: categoryData } = useQuery<
    ICategory,
    AxiosError<ResponseErrors>,
    ICategory
  >(['getConditionalById', id], () => getCategoryById(id!), {
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  const {
    data,
    refetch,
    isLoading: areCategoriesLoading,
  } = useQuery<
    IPaginate<IConditional>,
    AxiosError<ResponseErrors>,
    IPaginate<IConditional>
  >(
    ['getConditionalList', pages, query],
    () =>
      getConditional({
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
        ...query,
        category: id,
        active: true,
      }),
    {
      onSuccess: (res) => {
        setPages({
          currentPage: pages.currentPage,
          totalPages: Math.ceil(res?.count / maxRowNumber),
        });
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  //SINCE THE CONDITIONAL SHOULD'NT BE DELETED THE CODE IS CHANGING IT'S STATUS TO INACTIVE INSTEAD

  const {
    mutate: deleteConditionalMutation,
    isLoading: isDeletingConditional,
  } = useMutation<{}, AxiosError<ResponseErrors>, string>(
    (mutation) => patchConditional(mutation, { active: false }),
    {
      onSuccess: () => {
        refetch();
      },
      onError: (error) => {
        toast.error(parseErrors(error));
      },
    },
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const targetElement = event.target as Element;
      const divElement = modalRef.current as HTMLDivElement;

      if (
        divElement &&
        !divElement.contains(event.target as Node) &&
        targetElement.tagName !== 'svg' &&
        targetElement.tagName !== 'path'
      ) {
        setShowModal(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [modalRef]);

  return (
    <>
      {(areCategoriesLoading || isDeletingConditional) && (
        <>
          <LoadingModal />
        </>
      )}
      <Div minHeight="90vh" overflowY="hidden" paddingBottom="5rem">
        <Flex
          width={{
            xxs: '90%',
            sm: '80%',
          }}
          margin="auto"
          alignItems="center"
          my="2rem"
          mb="3rem"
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
            onClick={() => navigate('/registrations/conditional')}
            cursor="pointer"
            style={{ alignSelf: 'start' }}
          >
            <Img src="/icons/arrow_left.svg" size="0.75rem" mr="0.25rem"></Img>
            Voltar
          </DefaultButton>

          <Flex
            marginX="auto"
            alignItems="center"
            flexDirection={{
              xxs: 'column',
              lg: 'row',
            }}
            style={{ rowGap: '1rem' }}
          >
            <Text
              as="h1"
              textAlign="center"
              fontSize={{ xxsm: '1.5rem', sm: '1.75rem' }}
              fontWeight="700"
              lineHeight="34px"
              color="green-primary-700"
            >
              Listagem Condicionantes
            </Text>
            <Flex
              alignItems="center"
              justifyContent="center"
              marginLeft={{ lg: '20%' }}
              cursor="pointer"
              height="fit-content"
              position="relative"
            >
              <Flex cursor="pointer" onClick={() => setShowModal(!showModal)}>
                <img
                  id="filterIcon"
                  src="/icons/filter.svg"
                  height="20px"
                  alt="filter"
                />

                <Text fontWeight="700" color="dark-primary-600">
                  Filtro
                </Text>
              </Flex>
              {showModal && (
                <form
                  onSubmit={handleSubmit(handleFilter)}
                  className="formFilter"
                >
                  <Flex
                    ref={modalRef}
                    justifyContent="center"
                    alignItems="center"
                    width={{
                      xxsm: '16rem',
                      xsm: '19rem',
                      md: '22rem',
                      lg: '25rem',
                    }}
                    position="absolute"
                    top="2rem"
                    left={{
                      xxsm: '-9rem',
                      xsm: '-8rem',
                      md: '-12rem',
                      lg: '-10rem',
                      xl: '0rem',
                    }}
                    background="#FFFFFF"
                    borderRadius="0.5rem"
                    className="shadow"
                  >
                    <Div
                      py="0.75rem"
                      position="absolute"
                      right="3%"
                      top="0%"
                      onClick={() => setShowModal(false)}
                      cursor="pointer"
                    >
                      x
                    </Div>
                    <Flex
                      width="100%"
                      height="100%"
                      py="1rem"
                      px="1rem"
                      flexDirection="column"
                      justifyContent="center"
                    >
                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
                          Código:
                        </Text>
                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={register}
                          validationName="code"
                          errors={errors?.code}
                          border="1px solid #9CDBAD"
                        />
                      </Label>
                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
                          Texto:
                        </Text>
                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={register}
                          validationName="file"
                          errors={errors?.file}
                          border="1px solid #9CDBAD"
                        />
                      </Label>
                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                          mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                        >
                          Periodicidade:
                        </Text>
                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={register}
                          validationName="frequency"
                          errors={errors?.frequency}
                          border="1px solid #9CDBAD"
                        />
                      </Label>
                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
                          Prazo:
                        </Text>
                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={register}
                          validationName="deadline"
                          errors={errors?.deadline}
                          border="1px solid #9CDBAD"
                        />
                      </Label>

                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                          mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                        >
                          Tipo:
                        </Text>
                        <FormReactSelect
                          control={control}
                          label=""
                          clearable
                          options={[
                            { value: 'A', label: 'Ano(s)' },
                            { value: 'M', label: 'Mes(es)' },
                            { value: 'D', label: 'Dias(s)' },
                          ]}
                          validationName="type"
                          selectStyles={{
                            control: (baseStyles) => ({
                              ...baseStyles,
                              borderColor: '#9CDBAD !important',
                              outline: 'none',
                              borderRadius: '0.6rem',
                              height: '2.5rem',
                            }),
                            container: (baseStyles) => ({
                              ...baseStyles,
                              outline: 'none',
                            }),
                          }}
                        ></FormReactSelect>
                      </Label>

                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                          mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                        >
                          Ordenar por:
                        </Text>
                        <FormReactSelect
                          control={control}
                          label=""
                          clearable
                          options={ConditionalOrderingOptions}
                          validationName="ordering"
                          selectStyles={{
                            control: (baseStyles) => ({
                              ...baseStyles,
                              borderColor: '#9CDBAD !important',
                              outline: 'none',
                              borderRadius: '0.6rem',
                              height: '2.5rem',
                            }),
                            container: (baseStyles) => ({
                              ...baseStyles,
                              outline: 'none',
                            }),
                          }}
                        ></FormReactSelect>
                      </Label>

                      <Flex py="1rem" justifyContent="flex-end">
                        {/* <DefaultButtonBlack
                        type="button"
                        width="6rem"
                        onClick={() => methods.reset()}
                      >
                        Limpar
                      </DefaultButtonBlack> */}
                        <Button
                          type="submit"
                          backgroundColor="blue-positive"
                          width="6rem"
                        >
                          Aceitar
                        </Button>
                      </Flex>
                    </Flex>
                  </Flex>
                </form>
              )}
            </Flex>
          </Flex>
        </Flex>

        <Flex as="main" flexDirection="column" alignItems="center">
          <Div as="table" width="80%">
            <Div
              as="thead"
              display={{
                md: 'grid',
              }}
              pb="0.5rem"
              borderBottom="1px solid #353D49"
            >
              <Flex
                as="tr"
                flexDirection={{
                  xxsm: 'column',
                  xsm: 'column',
                  md: 'row',
                }}
                mb="1rem"
              >
                <Div as="td" mr="0.25rem">
                  <Link
                    to="/registrations/parameterizations"
                    style={{
                      textDecoration: 'none',
                      color: '#909AAA',
                      fontWeight: '700',
                    }}
                  >
                    Parametrizações
                  </Link>
                </Div>
                <Div as="td">
                  <Img
                    src="/icons/chevron_left.svg"
                    style={{
                      transform: 'rotate(180deg)',
                    }}
                  />
                </Div>

                <Div as="td" ml="0.25rem" mr="0.25rem">
                  <Text fontWeight="700">{categoryData?.name}</Text>
                </Div>

                <Div as="td">
                  <Img
                    src="/icons/chevron_left.svg"
                    style={{
                      transform: 'rotate(180deg)',
                    }}
                  />
                </Div>

                <Div
                  as="td"
                  ml="0.25rem"
                  cursor="pointer"
                  onClick={() => navigate('/registrations/conditional')}
                >
                  <Text fontWeight="700">Listagem Condicionantes</Text>
                </Div>
              </Flex>

              <GridNone as="tr" gridTemplateColumns="1fr 3fr 1fr 1fr 1fr 1fr">
                <Div as="th" paddingLeft="1.5rem" justifySelf="start">
                  Código
                </Div>
                <Div as="th" justifySelf="start" mr="2.5rem">
                  Texto
                </Div>
                <Div as="th" justifySelf="start" mr="1.5rem">
                  Tipo Prazo
                </Div>
                <Div as="th" justifySelf="start" mr="1.5rem">
                  Prazo de Execução
                </Div>
                <Div as="th" justifySelf="start" mr="1.5rem">
                  Periodicidade
                </Div>
                <Div as="th" justifySelf="center" ml="1.5rem">
                  Ações
                </Div>
              </GridNone>
            </Div>

            <Div
              as="tbody"
              display="block"
              maxHeight="50vh"
              overflow="auto"
              mt="0.5rem"
              className="scroll_table"
            >
              {data?.results?.map((conditional) => {
                return (
                  <Grid
                    as="tr"
                    key={Math.random()}
                    gridTemplateColumns={{
                      xxsm: '100%',
                      xsm: '100%',
                      md: '1fr 3fr 1fr 1fr 1fr 1fr',
                    }}
                    gridTemplateRows={{
                      xxsm: 'repeat(6, 2.5rem)',
                      xsm: 'repeat(6, 2.5rem)',
                      md: '100%',
                    }}
                    alignItems="center"
                    mb="1rem"
                    px="1.5rem"
                    py="0.3rem"
                    gridRowGap={{
                      xxsm: '1rem',
                      xsm: '0rem',
                      md: '0rem',
                    }}
                    maxHeight={{ lg: '10rem' }}
                    bg="dark-primary-50"
                    borderRadius="0.65rem"
                    className="registrations_list__hover"
                  >
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        sm: 'center',
                        md: 'start',
                      }}
                    >
                      <Text
                        fontWeight="700"
                        fontSize={{
                          xxsm: '0.75rem',
                          xsm: '0.9rem',
                          sm: '0.9rem',
                        }}
                        color="dark-primary-300"
                      >
                        {conditional?.code_str}
                      </Text>
                    </Div>
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        sm: 'center',
                        md: 'start',
                      }}
                      overflow="hidden"
                      maxWidth="100%"
                      pr="1rem"
                    >
                      <Text
                        display="-webkit-box"
                        fontWeight="700"
                        height="2.2rem"
                        fontSize={{
                          xxsm: '0.75rem',
                          xsm: '0.9rem',
                          sm: '0.9rem',
                        }}
                        color="dark-primary-300"
                        style={{
                          textOverflow: 'ellipsis',
                          overflowWrap: 'break-word',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                        }}
                        overflow="hidden"
                        dangerouslySetInnerHTML={{ __html: conditional?.file }}
                      ></Text>
                    </Div>
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        sm: 'center',
                        md: 'start',
                      }}
                    >
                      <Text
                        fontWeight="700"
                        fontSize={{
                          xxsm: '0.75rem',
                          xsm: '0.9rem',
                          sm: '0.9rem',
                        }}
                        color="dark-primary-300"
                      >
                        {conditional?.type_name}
                      </Text>
                    </Div>
                    <Div as="td" justifySelf="center">
                      <Text
                        fontWeight="700"
                        fontSize={{
                          xxsm: '0.75rem',
                          xsm: '0.9rem',
                        }}
                        color="dark-primary-300"
                      >
                        {conditional?.deadline}
                      </Text>
                    </Div>
                    <Div as="td" justifySelf="center">
                      <Text
                        fontWeight="700"
                        fontSize={{
                          xxsm: '0.75rem',
                          xsm: '0.9rem',
                        }}
                        color="dark-primary-300"
                      >
                        {conditional?.frequency}
                      </Text>
                    </Div>
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        md: 'end',
                      }}
                    >
                      <Img
                        src="/icons/trash_icon.svg"
                        cursor="pointer"
                        size="28px"
                        mb="5px"
                        style={{ filter: 'var(--filter-dark-primary-600)' }}
                        onClick={() => {
                          MySwal.fire({
                            title: 'Tem certeza?',
                            text: `A condicionante '${conditional?.title}' será deletada permanentemente!`,
                            icon: 'warning',
                            showCancelButton: true,
                            confirmButtonColor: '#3085d6',
                            cancelButtonColor: '#d33',
                            confirmButtonText: 'Deletar',
                            cancelButtonText: 'Cancelar',
                          }).then((result) => {
                            if (result.isConfirmed) {
                              deleteConditionalMutation(conditional?.id);
                            }
                          });
                        }}
                      />
                      <Img
                        src="/icons/black_edit_icon.svg"
                        cursor="pointer"
                        onClick={() =>
                          navigate(
                            `/registrations/conditional/edit/${conditional.id}`,
                          )
                        }
                      />
                    </Div>
                  </Grid>
                );
              })}
            </Div>
          </Div>
          <Flex width="80%" mt="0.5rem" justifyContent="end">
            <Div
              width="fit-content"
              cursor="pointer"
              onClick={() =>
                navigate(`/registrations/conditional/register/${id}`)
              }
            >
              <Text
                textAlign="right"
                color="blue-positive"
                fontWeight="700"
                fontSize={{
                  xxsm: '0.9rem',
                  xsm: '0.9rem',
                  sm: '0.9rem',
                  md: '1rem',
                  lg: '1.2rem',
                }}
                my="1rem"
              >
                + Cadastrar nova condicionante
              </Text>
            </Div>
          </Flex>
          <Footer pagination={pages} setPagination={setPages} />
        </Flex>

        <Div
          display={{
            xxsm: 'none',
            xsm: 'none',
            md: 'block',
          }}
          position="absolute"
          right="1.3rem"
          bottom="1.3rem"
        >
          <Img src="/icons/brasil_icon.svg" />
        </Div>
      </Div>
    </>
  );
};

export { Conditional };
