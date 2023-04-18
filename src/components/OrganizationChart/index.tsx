import OrganizationUnitCardStyle from 'components/styled/Cards/OrganizationUnitCard';
import Div from 'components/styled/Containers/CenterDiv';
import Flex from 'components/styled/Containers/Flex';
import React, { useEffect, useState } from 'react';
import { IOrganizationUnit } from 'types/OrganizationUnit';
import Text from 'components/styled/Texts/Text';
import Img from '../styled/Images/Img';
import { OrganizationUnitCard } from 'components/OrganizationUnitCard';
import {
  deleteOrganizationUnit,
  IOrganizationUnitPostBody,
  patchOrganizationUnit,
  postOrganizationUnit,
} from 'services/http/organizationUnit';
import { UseMutateFunction, useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { OrganizationUnitLevelsEnumArray } from 'utils/enums/organizationUnitLevels.enum';
import { ISelectOption } from 'types/Select';

interface Props {
  cardsQuant: number;
  organizationUnitsArray: IOrganizationUnit[][];
  setOrganizationUnitsDictionary: React.Dispatch<
    React.SetStateAction<IOrganizationUnit[][]>
  >;
  institution: ISelectOption;
  firstSelectedCard?: IOrganizationUnit;
  onClick: UseMutateFunction<
    IOrganizationUnit[],
    AxiosError<ResponseErrors, any>,
    IOrganizationUnit,
    unknown
  >;
}

const OrganizationChart = ({
  cardsQuant,
  organizationUnitsArray,
  setOrganizationUnitsDictionary,
  firstSelectedCard,
  institution,
  onClick,
}: Props) => {
  const [addCardsVisibilityArr, setAddCardsVisibilityArr] = useState<boolean[]>(
    [],
  );

  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const [cardParentNames, setCardParentNames] = useState<string[]>([]);
  const cardWidthInRem = 11;
  const cardGapInRem = 1.25;
  const [pageOffset, setPageOffset] = useState<number[]>([0]);
  const [index, setIndex] = useState<number[]>([]);

  const { mutate: createOrganizationUnitMutation } = useMutation<
    IOrganizationUnit,
    AxiosError<ResponseErrors>,
    IOrganizationUnitPostBody
  >((organizationUnit) => postOrganizationUnit(organizationUnit), {
    onSuccess: (res) => {
      if (organizationUnitsArray[res?.level - 1]?.length) {
        organizationUnitsArray[res?.level - 1].unshift(res);
      } else {
        organizationUnitsArray[res?.level - 1] = [];
        organizationUnitsArray[res?.level - 1].push(res);
      }
      toast.success('Cadastro realizado com sucesso! ');
    },
    onError: (error) => {
      parseErrors(error);
    },
  });

  const { mutate: patchOrganizationUnitMutation } = useMutation<
    IOrganizationUnit,
    AxiosError<ResponseErrors>,
    { body: Partial<IOrganizationUnitPostBody>; id: string }
  >((mutation) => patchOrganizationUnit(mutation.body, mutation.id), {
    onSuccess: () => {
      toast.success('Edição realizada com sucesso! ');
    },
    onError: (error) => {
      parseErrors(error);
    },
  });

  const { mutate: deleteOrganizationUnitMutation } = useMutation<
    {},
    AxiosError<ResponseErrors>,
    string
  >((id) => deleteOrganizationUnit(id), {
    onSuccess: (res, id) => {
      toast.success('Deletado com sucesso! ');
      organizationUnitsArray.forEach((line, lineIndex) => {
        const indexOfDeleted = line.findIndex((found) => found?.id === id);
        const tempOrganizationUnitsArr = organizationUnitsArray;
        delete tempOrganizationUnitsArr[lineIndex][indexOfDeleted];
        setOrganizationUnitsDictionary([...tempOrganizationUnitsArr]);
        return;
      });
    },
    onError: (error) => {
      parseErrors(error);
    },
  });

  const hasMorePages = (line: number) => {
    return (
      Math.floor(organizationUnitsArray[line]?.length / cardsQuant) >=
      (index[line] || 1)
    );
  };

  const setAddCardVisible = (line: number) => {
    const tempCardsArr = addCardsVisibilityArr;
    tempCardsArr[line] = !tempCardsArr[line];
    setAddCardsVisibilityArr([...tempCardsArr]);
  };

  const addNewCard = (text: string, parent?: string) => {
    createOrganizationUnitMutation({
      name: text,
      institution: institution.value,
      parent: parent ? parent : null,
    });
  };

  const onEdit = (
    organizationUnit: Partial<IOrganizationUnitPostBody>,
    id: string,
  ) => {
    patchOrganizationUnitMutation(
      { body: organizationUnit, id },
      {
        onSuccess: (res) => {
          organizationUnitsArray.forEach((line, lineIndex) => {
            if (selectedCards[lineIndex] === res?.id) {
              const tempCardParentNames = cardParentNames;
              tempCardParentNames[lineIndex + 1] = res?.name;
              setCardParentNames([...tempCardParentNames]);
              return;
            }
          });
        },
      },
    );
  };

  const nextPage = (line: number) => {
    if (!hasMorePages(line)) return;
    const tempOffset = pageOffset;
    const tempIndex = index;
    tempIndex[line] = (index[line] || 1) + 1;
    tempOffset[line] =
      (cardGapInRem + cardWidthInRem) * cardsQuant * -1 * (tempIndex[line] - 1);
    setPageOffset([...tempOffset]);
    setIndex([...tempIndex]);
  };

  const prevPage = (line: number) => {
    if (index[line] <= 1 || !index[line]) return;
    const tempOffset = pageOffset;
    const tempIndex = index;
    tempIndex[line] = (index[line] || 1) - 1;
    tempOffset[line] =
      (cardGapInRem + cardWidthInRem) * cardsQuant * -1 * (tempIndex[line] - 1);
    setPageOffset([...tempOffset]);
    setIndex([...tempIndex]);
  };

  useEffect(() => {
    setCardParentNames([]);
    setSelectedCards([]);
  }, [institution]);

  return (
    <>
      {organizationUnitsArray?.map((organizationUnits, line) => {
        return (
          <Div
            mb="1.125rem"
            key={line}
            width={
              (cardWidthInRem + cardGapInRem) * cardsQuant -
              cardGapInRem +
              'rem'
            }
            overflowX="hidden"
            marginX="auto"
            position="relative"
            minHeight="5.5rem"
            marginBottom="1.25rem"
          >
            <hr style={{ width: '100%', marginBottom: '0.5rem' }} />
            <Text mb="1rem" color="#353D49" style={{ alignSelf: 'start' }}>
              {`${OrganizationUnitLevelsEnumArray[line]}: ${
                line === 0 ? firstSelectedCard?.name : cardParentNames?.[line]
              }`}
            </Text>
            <Flex
              position="absolute"
              minHeight="5.5rem"
              top="2.75rem"
              left="0"
              transform={`translateX(${pageOffset[line] + 'rem'})`}
            >
              <OrganizationUnitCardStyle
                backgroundColor="#ECEDF1 !important"
                border="1px solid #AFB7C2;"
                hover="{background-color: #556275 !important; img { transform: rotate(45deg); }}"
                mr="1.25rem"
                cursor="pointer"
                transition="all 0.5s ease-in-out"
                onClick={() => {
                  setAddCardVisible(line);
                }}
              >
                <Flex
                  flexDirection="column"
                  alignItems="center"
                  cursor="pointer"
                >
                  <Img
                    src="/icons/add_icon.svg"
                    height="1.5rem"
                    width="1.5rem"
                    alt="+"
                    transition="all 0.5s ease-in-out;"
                    cursor="pointer"
                  />
                  <Text color="#AFB7C2">Adicionar novo</Text>
                </Flex>
              </OrganizationUnitCardStyle>
              <OrganizationUnitCard
                display={
                  addCardsVisibilityArr[line]
                    ? 'flex !important'
                    : 'none !important'
                }
                mr="1.25rem"
                cursor="pointer"
                key={`new${line}`}
                onPost={(text: string) => {
                  addNewCard(
                    text,
                    selectedCards[line - 1] || firstSelectedCard?.id,
                  );
                  setAddCardVisible(line);
                }}
              ></OrganizationUnitCard>
              {organizationUnits?.map((organizationUnit) => {
                return (
                  <OrganizationUnitCard
                    mr="1.25rem"
                    cursor="pointer"
                    key={organizationUnit.id}
                    organizationUnit={organizationUnit}
                    onEdit={onEdit}
                    onDelete={deleteOrganizationUnitMutation}
                    backgroundColor={
                      selectedCards[line] === organizationUnit?.id
                        ? '#5FC89A !important'
                        : ''
                    }
                    hover={
                      selectedCards[line] === organizationUnit?.id
                        ? 'background-color: #52af87 !important'
                        : 'background-color: #556275 !important'
                    }
                    onClick={() => {
                      if (
                        line ===
                        OrganizationUnitLevelsEnumArray?.length - 1
                      ) {
                        toast.error('Nenhum filho existente para "Divisão"');
                        return;
                      }
                      if (selectedCards[line] === organizationUnit?.id) {
                        const tempUnitsArr = organizationUnitsArray;
                        while (tempUnitsArr?.length > line + 1) {
                          organizationUnitsArray.pop();
                          setOrganizationUnitsDictionary([
                            ...organizationUnitsArray,
                          ]);
                        }
                        const tempSelectedCards = selectedCards;
                        tempSelectedCards[line] = '';
                        setSelectedCards([...tempSelectedCards]);
                        return;
                      }
                      onClick(organizationUnit, {
                        onSuccess: () => {
                          const tempSelectedCards = selectedCards;
                          const tempCardParentNames = cardParentNames;
                          tempSelectedCards[line] = organizationUnit?.id;
                          setSelectedCards([...tempSelectedCards]);
                          tempCardParentNames[line + 1] =
                            organizationUnit?.name;
                          setCardParentNames([...tempCardParentNames]);
                        },
                      });
                    }}
                  ></OrganizationUnitCard>
                );
              })}
            </Flex>
            <Flex mt="6rem" ml="auto">
              <Img
                src="/icons/chevron_left.svg"
                width="1.5rem"
                height="26px"
                cursor="pointer"
                onClick={() => prevPage(line)}
              />
              {index[line] > 1 && (
                <Text
                  width="24px"
                  textAlign="center"
                  padding="0.25rem 0.5rem"
                  mx="0.25rem"
                >
                  {index[line] - 1}
                </Text>
              )}
              <Text
                width="24px"
                textAlign="center"
                mx="0.25rem"
                color="white"
                backgroundColor="green-primary-600"
                padding="0.25rem 0.5rem"
                style={{ borderRadius: '0.3rem' }}
              >
                {index[line] || 1}
              </Text>
              {hasMorePages(line) && (
                <Text
                  width="24px"
                  textAlign="center"
                  padding="0.25rem 0.5rem"
                  mx="0.25rem"
                >
                  {(index[line] || 1) + 1}
                </Text>
              )}
              <Img
                src="/icons/chevron_right.svg"
                width="1.5rem"
                height="26px"
                cursor="pointer"
                onClick={() => nextPage(line)}
              />
            </Flex>
          </Div>
        );
      })}
    </>
  );
};

export default OrganizationChart;
