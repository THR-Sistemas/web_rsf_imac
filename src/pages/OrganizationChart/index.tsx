import OrganizationChart from 'components/OrganizationChart';
import { IOrganizationUnit } from 'types/OrganizationUnit';
import OrganizationUnitCard from 'components/styled/Cards/OrganizationUnitCard';
import { useEffect, useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import {
  getOrganizationUnitChildrenById,
  getOrganizationUnits,
} from 'services/http/organizationUnit';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import Div from 'components/styled/Containers/CenterDiv';
import { getAllInstitutions } from 'services/http/institution';
import { InstitutionProps } from 'types/Institution';
import { IPaginate } from 'types/Pagination';
import Select from 'react-select';
import { ISelectOption } from 'types/Select';
import Flex from 'components/styled/Containers/Flex';
import useViewport from 'hooks/useViewPort';
import { Title } from 'components/styled/Texts/Title';
import { Header } from 'components/Header';
import { GoBackButton } from 'components/Buttons/GoBackButton';

const OrganizationChartPage = () => {
  const [organizationUnitsDictionary, setOrganizationUnitsDictionary] =
    useState<IOrganizationUnit[][]>([]);

  const [institutionOptions, setInstitutionOptions] =
    useState<ISelectOption[]>();

  const [activeIstitution, setActiveIstitution] = useState<any>();
  const [isFirstLevelSelected, setIsFirstLevelSelected] = useState(false);
  const [firstCardSelected, setFirstCardSelected] =
    useState<IOrganizationUnit>();

  const { width } = useViewport();

  const [cardsQuant, setCardsQuant] = useState<number>(1);
  const cardWidthInRem = 11;
  const cardGapInRem = 1.25;

  const { isLoading: areInstitutionsLoading } = useQuery<
    IPaginate<InstitutionProps>,
    AxiosError<ResponseErrors>,
    IPaginate<InstitutionProps>
  >(['getAllInstitutions'], () => getAllInstitutions({ is_active: true }), {
    onSuccess: (res) => {
      setInstitutionOptions([
        ...(res as unknown as InstitutionProps[]).map((institution) => {
          return { value: institution.id, label: institution.label! };
        }),
      ]);
    },
    onError: (error) => parseErrors(error),
    refetchOnMount: 'always',
  });

  const { data: firstLevel } = useQuery<
    IPaginate<IOrganizationUnit> | IOrganizationUnit[],
    AxiosError<ResponseErrors>,
    IPaginate<IOrganizationUnit> | IOrganizationUnit[]
  >(
    ['getOrganizationUnits', activeIstitution],
    () =>
      getOrganizationUnits({ level: 0, institution: activeIstitution?.value }),
    {
      onError: (error) => parseErrors(error),
      refetchOnMount: 'always',
    },
  );

  const { mutate: getOrganizationUnitChildrenMutation, isLoading } =
    useMutation<
      IOrganizationUnit[],
      AxiosError<ResponseErrors>,
      IOrganizationUnit
    >((mutation) => getOrganizationUnitChildrenById(mutation?.id), {
      onSuccess: (res, organizationUnit) => {
        const temp = organizationUnitsDictionary;
        temp[organizationUnit?.level] = res;
        setOrganizationUnitsDictionary([...temp]);
      },
      onError: (error) => {
        parseErrors(error);
      },
    });

  useEffect(() => {
    if (width < 700) setCardsQuant(1);
    if (width > 700 && width < 1000) setCardsQuant(3);
    if (width > 1000) setCardsQuant(4);
    if (width > 1380) setCardsQuant(5);
    if (width > 1480) setCardsQuant(6);
  }, [width]);

  return (
    <>
      {(isLoading || areInstitutionsLoading) && <LoadingModal />}
      <Flex
        width="100%"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
      >
        <Header
          maxWidth={
            (cardWidthInRem + cardGapInRem) * cardsQuant - cardGapInRem + 'rem'
          }
        >
          <Flex
            flexDirection={{ xxsm: 'column', sm: 'row' }}
            justifyContent="space-between"
            style={{ rowGap: '0.5rem' }}
          >
            <Title>Instituição {activeIstitution?.label}</Title>
            <Select
              isClearable={true}
              isSearchable={true}
              name="institution"
              options={institutionOptions}
              onChange={(e) => {
                setOrganizationUnitsDictionary([]);
                setActiveIstitution(e);
                setIsFirstLevelSelected(false);
              }}
              styles={{ container: (css) => ({ ...css, minWidth: '150px' }) }}
              placeholder="Selecione uma instituição"
            />
          </Flex>
        </Header>
        {activeIstitution && (
          <>
            <Div
              width={
                (cardWidthInRem + cardGapInRem) * cardsQuant -
                cardGapInRem +
                'rem'
              }
              margin="auto"
              paddingBottom="5rem"
            >
              <Flex mb="1.125rem" key={0} width="100%" alignItems="start">
                <OrganizationUnitCard
                  backgroundColor={
                    isFirstLevelSelected ? '#5FC89A !important' : ''
                  }
                  hover={
                    isFirstLevelSelected
                      ? 'background-color: #52af87 !important'
                      : 'background-color: #556275 !important'
                  }
                  onClick={() => {
                    if (!(firstLevel as IOrganizationUnit[])[0])
                      return toast.error('Unidade não cadastrada!');
                    getOrganizationUnitChildrenMutation(
                      (firstLevel as IOrganizationUnit[])[0],
                      {
                        onSuccess: () => {
                          setIsFirstLevelSelected(!isFirstLevelSelected);
                          setFirstCardSelected(
                            (firstLevel as IOrganizationUnit[])[0],
                          );
                        },
                      },
                    );
                  }}
                >
                  Presidência
                </OrganizationUnitCard>
              </Flex>
              <OrganizationChart
                cardsQuant={cardsQuant}
                organizationUnitsArray={organizationUnitsDictionary}
                setOrganizationUnitsDictionary={setOrganizationUnitsDictionary}
                firstSelectedCard={firstCardSelected}
                institution={activeIstitution}
                onClick={getOrganizationUnitChildrenMutation}
              ></OrganizationChart>
            </Div>
          </>
        )}
        <Flex
          width={
            (cardWidthInRem + cardGapInRem) * cardsQuant - cardGapInRem + 'rem'
          }
        >
          <GoBackButton alignSelf="start">Voltar</GoBackButton>
        </Flex>
      </Flex>
    </>
  );
};

export default OrganizationChartPage;
