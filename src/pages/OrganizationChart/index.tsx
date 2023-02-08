import OrganizationChart from 'components/OrganizationChart';
import { IOrganizationUnit } from 'types/OrganizationUnit';
import Text from 'components/styled/Texts/Text';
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

  useQuery<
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
    onError: (error) => toast.error(parseErrors(error)),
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
      onError: (error) => toast.error(parseErrors(error)),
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
        toast.error(parseErrors(error));
      },
    });

  useEffect(() => {
    if (width < 700) setCardsQuant(1);
    if (width > 700 && width < 1000) setCardsQuant(3);
    if (width > 1000) setCardsQuant(4);
  }, [width]);

  return (
    <>
      {isLoading && <LoadingModal />}
      <Div>
        <Text
          as="h1"
          mt="1rem"
          textAlign="center"
          fontWeight="600"
          fontSize={{
            xxsm: '1rem',
            xsm: '1.75rem',
          }}
          color="#019544"
          mb="3rem"
        >
          Instituição {activeIstitution?.label}
        </Text>
        <Flex alignItems="center" mb="3rem">
          {/* <Text paddingRight="1rem">Selecione Uma Instituicao</Text> */}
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
      </Div>
      {activeIstitution && (
        <>
          <Div
            width={(cardWidthInRem + cardGapInRem) * cardsQuant + 'rem'}
            margin="auto"
            paddingBottom="5rem"
          >
            <Flex mb="1.125rem" key={0} width="100%" alignItems="start">
              <OrganizationUnitCard
                backgroundColor={
                  isFirstLevelSelected ? '#009E2C !important' : ''
                }
                hover={
                  isFirstLevelSelected
                    ? 'background-color: #017622 !important'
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
              organizationUnitsArray={organizationUnitsDictionary}
              setOrganizationUnitsDictionary={setOrganizationUnitsDictionary}
              firstSelectedCard={firstCardSelected}
              institution={activeIstitution}
              onClick={getOrganizationUnitChildrenMutation}
            ></OrganizationChart>
          </Div>
        </>
      )}
    </>
  );
};

export default OrganizationChartPage;
