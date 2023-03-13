import React, { useEffect, useRef, useState } from 'react';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import { AxiosError } from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useMutation, useQuery } from '@tanstack/react-query';
import { parseErrors, ResponseErrors } from 'utils/parseErrors';
import GridNone from 'components/styled/Containers/GridNone';
import {
  IConditionalBody,
  postConditionalCategory,
} from 'services/http/conditional';
import { IConditional } from 'types/Conditional';
import { IPaginate } from 'types/Pagination';
import { LoadingModal } from 'components/LoadingModal';
import Button from 'components/Buttons/DefaultButton';
import FormInput from 'components/Inputs/FormInput';
import Label from 'components/styled/Containers/Labels';
import { useForm } from 'react-hook-form';
import {
  deleteRecommendation,
  getRecommendation,
  IRecommendationQuery,
  patchRecommendation,
} from 'services/http/recommendation';
import {
  IRecommendation,
  RecommendationOrderingType,
} from 'types/Recommendation';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { ISelectOption } from 'types/Select';
import { RecommendationOrderingOptions } from 'utils/selectOptions';
import Footer from 'components/Tables/DataTable/Footer';
import { Pagination } from 'components/Tables/DataTable/types';
import { FormReactSelect } from 'components/Selects/FormReactSelect';

export interface IRecommendationsQueryForm {
  code?: number;
  file?: string;
  limit?: number;
  offset?: number;
  active?: boolean | null;
  ordering?: ISelectOption<RecommendationOrderingType>;
}

const ListRecommendations = () => {
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);
  const maxRowNumber = 10;

  const [conditional, setConditional] = useState<IConditionalBody>();

  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const [showModal, setShowModal] = useState<boolean>(false);
  const [showFilterModal, setShowFilterModal] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const [isInactive, setIsInactive] = useState<boolean>(false);
  const [isActive, setIsActive] = useState<boolean>(false);

  const [query, setQuery] = useState<IRecommendationQuery>();

  const {
    handleSubmit,
    register,
    formState: { errors },
    setValue,
    getValues,
    control,
  } = useForm<IRecommendationsQueryForm>();

  const handleFilter = (data: IRecommendationsQueryForm) => {
    if (isActive !== isInactive) {
      if (isActive) setValue('active', true);
      if (isInactive) setValue('active', false);
    } else {
      setValue('active', null);
    }

    setQuery({
      ...query,
      ...data,
      active: getValues('active'),
      ordering: data?.ordering?.value,
    });
    setPages({ ...pages, currentPage: 1 });
    setShowFilterModal(false);
  };

  const {
    data,
    refetch,
    isLoading: areRecommendationsLoading,
  } = useQuery<
    IPaginate<IRecommendation>,
    AxiosError<ResponseErrors>,
    IPaginate<IRecommendation>
  >(
    ['getRecommendationList', pages, query],
    () =>
      getRecommendation({
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
        ...query,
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

  const { mutate: createConditionalCategoryMutation, isLoading } = useMutation<
    IConditional,
    AxiosError<ResponseErrors>,
    IConditionalBody
  >((mutation) => postConditionalCategory(mutation), {
    onSuccess: () => {
      refetch();
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const {
    mutate: updateRecommendationMutation,
    isLoading: isUpdatingRecommendationCategory,
  } = useMutation<
    IRecommendation,
    AxiosError<ResponseErrors>,
    { body: Partial<IRecommendation>; id: string }
  >((mutation) => patchRecommendation(mutation.id, mutation.body), {
    onSuccess: () => {
      refetch();
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const {
    mutate: deleteRecommendationMutation,
    isLoading: isDeletingRecommendationCategory,
  } = useMutation<{}, AxiosError<ResponseErrors>, string>(
    (mutation) => deleteRecommendation(mutation),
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
        setShowFilterModal(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [modalRef]);

  return (
    <>
      {(isLoading ||
        areRecommendationsLoading ||
        isUpdatingRecommendationCategory ||
        isDeletingRecommendationCategory) && (
        <>
          <LoadingModal />
        </>
      )}
      <Div minHeight="90vh" overflowY="hidden" paddingBottom="5rem">
        <Modal show={showModal} width="400px" height="400px">
          <Flex
            width="100%"
            height="100%"
            py="2rem"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
          >
            <Text fontSize="1.5rem" textAlign="center" fontWeight="700">
              Cadastro de Recomendações: Criação
            </Text>

            <Text as="label" mt="1.5rem" fontWeight="600">
              Cadastro de Recomendações
            </Text>
            <Input
              type="text"
              value={conditional?.name ?? ''}
              onChange={(e) =>
                setConditional({
                  ...conditional,
                  name: e.target.value,
                })
              }
              width="80%"
              height="2.5rem"
              pl="1rem"
              bg="dark-primary-50"
              border="1px solid #DCDCDC"
              borderRadius="0.6rem"
              fontSize="1rem"
            />
            <Flex
              width="100%"
              mt="2rem"
              justifyContent="space-around"
              alignItems="center"
              flexDirection={{
                xxsm: 'column',
                xsm: 'column',
                md: 'row',
              }}
            >
              <DefaultButton
                width="8rem"
                height="2rem"
                cursor="pointer"
                border="0"
                borderRadius="2rem"
                letterSpacing="0.25rem"
                bg="dark-primary-100"
                fontSize="1rem"
                fontWeight="300"
                color="black"
                onClick={() => {
                  setConditional(undefined);
                  setShowModal(false);
                }}
              >
                Cancelar
              </DefaultButton>
              <DefaultButton
                width="8rem"
                height="2rem"
                cursor="pointer"
                border="0"
                borderRadius="2rem"
                letterSpacing="0.25rem"
                bg="green-primary-600"
                fontSize="1rem"
                fontWeight="300"
                color="white"
                mt={{
                  xxsm: '1rem',
                  xsm: '1rem',
                  md: '0rem',
                }}
                onClick={() => {
                  createConditionalCategoryMutation(conditional!);
                  setShowModal(false);
                }}
              >
                Salvar
              </DefaultButton>
            </Flex>
          </Flex>
        </Modal>
        <Flex
          marginX="auto"
          alignItems="center"
          justifyContent="center"
          flexDirection={{
            xxs: 'column',
            lg: 'row',
          }}
          style={{ rowGap: '1rem' }}
          my="2rem"
          mb="3rem"
        >
          <Text
            as="h1"
            textAlign="center"
            fontSize={{ xxsm: '1.5rem', sm: '1.75rem' }}
            fontWeight="700"
            lineHeight="34px"
            color="green-primary-700"
          >
            Cadastro de Recomendações
          </Text>

          <Flex
            alignItems="center"
            justifyContent="center"
            marginLeft={{ lg: '1rem' }}
            cursor="pointer"
            height="fit-content"
            position="relative"
          >
            <Flex
              cursor="pointer"
              onClick={() => setShowFilterModal(!showFilterModal)}
            >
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
            {showFilterModal && (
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
                    xxsm: '-8rem',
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
                    onClick={() => setShowFilterModal(false)}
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
                      <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                        Recomendação:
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

                    <Flex
                      width="100%"
                      justifyContent="space-between"
                      alignItems="center"
                      py="1rem"
                    >
                      <Text
                        fontSize="0.9rem"
                        fontWeight="600"
                        color="#353D49"
                        ml="1rem"
                      >
                        Status:
                      </Text>

                      <Flex
                        width="100%"
                        justifyContent="center"
                        alignItems="center"
                      >
                        <Input
                          className="checkbox"
                          type="checkbox"
                          mt="0rem !important"
                          checked={isActive}
                          onChange={(e) => {
                            setIsActive(e.target.checked);
                          }}
                        />
                        <Text
                          fontSize="0.9rem"
                          fontWeight="400"
                          color="#353D49"
                          ml="1rem"
                        >
                          Ativo
                        </Text>
                      </Flex>

                      <Flex
                        width="100%"
                        justifyContent="center"
                        alignItems="center"
                      >
                        <Input
                          className="checkbox"
                          type="checkbox"
                          mt="0rem !important"
                          checked={isInactive}
                          onChange={(e) => {
                            setIsInactive(e.target.checked);
                          }}
                        />
                        <Text
                          fontSize="0.9rem"
                          fontWeight="400"
                          color="#353D49"
                          ml="1rem"
                        >
                          Inativo
                        </Text>
                      </Flex>
                    </Flex>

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
                        options={RecommendationOrderingOptions}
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

                <Div as="td" ml="0.25rem">
                  <Text fontWeight="700">Cadastro de Recomendações</Text>
                </Div>
              </Flex>

              <GridNone as="tr" gridTemplateColumns="repeat(3, 1fr)">
                <Div as="th" justifySelf="start">
                  Recomendações
                </Div>
                <Div as="th" justifySelf="end" mr="2.5rem">
                  Status
                </Div>
                <Div as="th" justifySelf="end" mr="2.5rem">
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
              {data?.results?.map((recommendation) => {
                return (
                  <Grid
                    key={recommendation.id}
                    as="tr"
                    gridTemplateColumns={{
                      xxsm: '100%',
                      xsm: '100%',
                      md: 'repeat(3, 1fr)',
                    }}
                    gridTemplateRows={{
                      xxsm: 'repeat(3, 2rem)',
                      xsm: 'repeat(3, 2rem)',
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
                    maxHeight="10rem"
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
                        display="-webkit-box"
                        fontWeight="700"
                        height="1.2rem"
                        fontSize={{
                          xxsm: '0.75rem',
                          xsm: '0.9rem',
                          sm: '0.9rem',
                        }}
                        color="dark-primary-300"
                        style={{
                          textOverflow: 'ellipsis',
                          overflowWrap: 'break-word',
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: 'vertical',
                        }}
                        overflow="hidden"
                        dangerouslySetInnerHTML={{
                          __html: recommendation?.file,
                        }}
                      ></Text>
                    </Div>
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        md: 'end',
                      }}
                    >
                      <DefaultButton
                        width="8rem"
                        height="2rem"
                        bg={
                          recommendation?.active
                            ? 'blue-positive'
                            : 'dark-primary-200'
                        }
                        border="0px"
                        borderRadius="1rem"
                        cursor="pointer"
                        onClick={() =>
                          updateRecommendationMutation({
                            body: { active: !recommendation.active },
                            id: recommendation.id!,
                          })
                        }
                      >
                        <Text color="white" fontSize="0.9rem">
                          {recommendation?.active ? 'Ativo' : 'Inativo'}
                        </Text>
                      </DefaultButton>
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
                            text: `A Recomendação será deletada permanentemente!`,
                            icon: 'warning',
                            showCancelButton: true,
                            confirmButtonColor: '#3085d6',
                            cancelButtonColor: '#d33',
                            confirmButtonText: 'Deletar',
                            cancelButtonText: 'Cancelar',
                          }).then((result) => {
                            if (result.isConfirmed) {
                              deleteRecommendationMutation(recommendation.id!);
                            }
                          });
                        }}
                      />
                      <Img
                        src="/icons/black_edit_icon.svg"
                        cursor="pointer"
                        onClick={() =>
                          navigate(
                            `/registrations/recommendation/edit/${recommendation.id}`,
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
              onClick={() => navigate('/registrations/recommendation/register')}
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
                + Adicionar novo item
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

export { ListRecommendations };
