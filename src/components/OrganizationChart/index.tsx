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
import useViewport from 'hooks/useViewPort';
import { OrganizationUnitLevelsEnumArray } from 'utils/enums/organizationUnitLevels.enum';
import { ISelectOption } from 'types/Select';

interface Props {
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

  const { width } = useViewport();

  const [cardsQuant, setCardsQuant] = useState<number>(1);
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
      toast.error(parseErrors(error));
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
      toast.error(parseErrors(error));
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
      toast.error(parseErrors(error));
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
    if (index[line] <= 1) return;
    const tempOffset = pageOffset;
    const tempIndex = index;
    tempIndex[line] = (index[line] || 1) - 1;
    tempOffset[line] =
      (cardGapInRem + cardWidthInRem) * cardsQuant * -1 * (tempIndex[line] - 1);
    setPageOffset([...tempOffset]);
    setIndex([...tempIndex]);
  };

  useEffect(() => {
    if (width < 700) setCardsQuant(1);
    if (width > 700 && width < 1000) setCardsQuant(3);
    if (width > 1000) setCardsQuant(4);
  }, [width]);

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
            width={(cardWidthInRem + cardGapInRem) * cardsQuant + 'rem'}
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
                    src="/images/add_icon.svg"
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
                        ? '#009E2C !important'
                        : ''
                    }
                    hover={
                      selectedCards[line] === organizationUnit?.id
                        ? 'background-color: #017622 !important'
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
            <Flex mt="6rem">
              <Img
                src="/images/chevron_left.svg"
                width="1.5rem"
                height="20px"
                cursor="pointer"
                onClick={() => prevPage(line)}
              />
              {index[line] > 1 && <Text mr="0.5rem">{index[line] - 1}</Text>}
              <Text
                mr={hasMorePages(line) ? '0.5rem' : ''}
                color="blue"
                style={{ textDecoration: 'underline' }}
              >
                {index[line] || 1}
              </Text>
              {hasMorePages(line) && <Text>{(index[line] || 1) + 1}</Text>}
              <Img
                src="/images/chevron_right.svg"
                width="1.5rem"
                height="20px"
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
