import React, { useState } from 'react';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import { AxiosError } from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  getActivityList,
  patchActivity,
  postActivity,
} from 'services/http/activity';
import { toast } from 'react-toastify';
import { useQuery } from '@tanstack/react-query';
import { IActivity } from 'types/Activity';
import { ResponseErrors } from 'utils/parseErrors';

// CORS ERROR!!!

interface ActivityListItem {
  id?: string;
  name?: string;
  active?: boolean;
  groups?: Array<string>;
  creation_date?: string;
  modified_date?: string;
}

const Activities = () => {
  const [activities, setActivities] = useState<Array<ActivityListItem>>([]);

  const [selectedActivity, setSelectedActivity] =
    useState<ActivityListItem | null>(null);

  const [showModal, setShowModal] = useState<boolean>(false);

  const navigate = useNavigate();
  const params = useParams();

  const createActivity = async (newActivity: ActivityListItem) => {
    try {
      const activity = {
        name: newActivity.name!,
        active: true,
        group: params.groupId!,
      };

      const res = await postActivity(activity);

      setActivities([...activities, res]);

      setSelectedActivity(null);
      setShowModal(false);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const updateActivity = async (editedActivity: ActivityListItem) => {
    try {
      await patchActivity({ name: editedActivity.name }, editedActivity.id!);

      const changedActivity = [...activities];

      const index = activities.findIndex((a) => a.id === editedActivity.id);

      changedActivity.splice(index, 1, editedActivity);

      setActivities(changedActivity);

      setSelectedActivity(null);
      setShowModal(false);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const updatedActivityStatus = async (id: string, index: number) => {
    try {
      const updatedActivity = { ...activities[index] };

      await patchActivity({ active: !updatedActivity.active }, id);
      const changedActivity = [...activities];

      updatedActivity.active = !updatedActivity.active;
      changedActivity.splice(index, 1, updatedActivity);

      setActivities(changedActivity);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  //IDEAL ADICIONAR TODAS AS FUNÇÕES NESSE USEQUERY E REMOVER O USESTATE

  useQuery<IActivity[], AxiosError<ResponseErrors>, IActivity[]>(
    ['getActivities'],
    () => getActivityList({ group: params.groupId }),
    {
      onSuccess: (res) => setActivities(res),
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  return (
    <Div mt="1rem">
      <Modal show={showModal} width="400px" height="400px">
        <Flex
          width="100%"
          height="100%"
          py="2rem"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Text
            fontSize={{
              xxsm: '1.5rem',
              xsm: '1.5rem',
              md: '1.8rem',
            }}
            textAlign="center"
            fontWeight="700"
          >
            Atividade: {selectedActivity?.id ? 'Edição' : 'Criação'}
          </Text>

          <Text as="label" mt="1.5rem" fontWeight="bolder">
            Atividade
          </Text>
          <Input
            type="text"
            value={selectedActivity?.name ?? ''}
            onChange={(e) =>
              setSelectedActivity({
                ...selectedActivity,
                name: e.target.value,
              })
            }
            width="20rem"
            height="2.5rem"
            pl="1rem"
            bg="dark-primary-50"
            border="1px solid #DCDCDC"
            borderRadius="0.6rem"
            fontSize="1rem"
          />
          <Flex width="100%" mt="2rem" justifyContent="space-around">
            <DefaultButton
              width="8rem"
              height="2rem"
              cursor="pointer"
              border="0"
              borderRadius="0.6rem"
              bg="dark-primary-100"
              fontSize="1.1rem"
              color="black"
              onClick={() => {
                setSelectedActivity(null);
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
              borderRadius="0.6rem"
              bg="green-primary-600"
              fontSize="1.1rem"
              color="white"
              onClick={() =>
                selectedActivity?.id
                  ? updateActivity(selectedActivity!)
                  : createActivity(selectedActivity!)
              }
            >
              Salvar
            </DefaultButton>
          </Flex>
        </Flex>
      </Modal>

      <Text
        as="h1"
        mt={{
          xsm: '1rem',
          sm: '2rem',
          '2xl': '3rem',
        }}
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Atividades
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center">
        <Div as="table" width="80%">
          <Div
            as="thead"
            display={{
              xsm: 'none',
              md: 'grid',
            }}
            pb="0.5rem"
            borderBottom="1px solid #353D49"
          >
            <Div as="tr" display="inline-flex" mb="1rem">
              <Div as="td" mr="0.25rem">
                <Link
                  to="/registrations"
                  style={{
                    textDecoration: 'none',
                    color: '#909AAA',
                    fontWeight: 'bolder',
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
              <Div as="td" mr="0.25rem" ml="0.25rem">
                <Link
                  to="/registrations/divisions"
                  style={{
                    textDecoration: 'none',
                    color: '#909AAA',
                    fontWeight: 'bolder',
                  }}
                >
                  Divisões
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
              <Div as="td" mr="0.25rem" ml="0.25rem">
                <Link
                  to={`/registrations/divisions/${params.id}/groups`}
                  style={{
                    textDecoration: 'none',
                    color: '#909AAA',
                    fontWeight: 'bolder',
                  }}
                >
                  Grupos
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
                <Text fontWeight="bolder">Atividades</Text>
              </Div>
            </Div>

            <Grid as="tr" gridTemplateColumns="repeat(4, 1fr)">
              <Div as="th" justifySelf="start">
                Atividade
              </Div>
              <Div as="th" justifySelf="end" mr="2.5rem">
                Status
              </Div>
              <Div as="th" justifySelf="end" mr="1.5rem">
                Editar
              </Div>
              <Div as="th" justifySelf="end" mr="1.5rem">
                Documentos
              </Div>
            </Grid>
          </Div>

          <Div
            as="tbody"
            display="block"
            maxHeight="calc(100vh - 250px)"
            overflow="auto"
            mt="0.5rem"
            className="scroll_table"
          >
            {activities.map((activityItem, index) => {
              return (
                <Grid
                  key={activityItem.id}
                  as="tr"
                  gridTemplateColumns={{
                    xsm: '100%',
                    md: 'repeat(4, 1fr)',
                  }}
                  gridTemplateRows={{
                    xsm: 'repeat(4, 2rem)',
                    md: '100%',
                  }}
                  alignItems="center"
                  mb="1rem"
                  px="1.5rem"
                  py="0.3rem"
                  gridRowGap={{
                    xsm: '0.6rem',
                    md: '0rem',
                  }}
                  maxHeight="8rem"
                  bg="dark-primary-50"
                  borderRadius="0.65rem"
                  className="registrations_list__hover"
                >
                  <Div as="td" justifySelf="start">
                    <Text fontWeight="bolder" fontSize="1.2rem">
                      {activityItem.name}
                    </Text>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xsm: 'start',
                      md: 'end',
                    }}
                  >
                    <DefaultButton
                      width="8rem"
                      height="2rem"
                      bg={
                        activityItem?.active
                          ? 'blue-positive'
                          : 'dark-primary-200'
                      }
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() =>
                        updatedActivityStatus(activityItem.id!, index)
                      }
                    >
                      <Text color="white" fontSize="1.1rem">
                        {activityItem?.active ? 'Ativo' : 'Inativo'}
                      </Text>
                    </DefaultButton>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xsm: 'start',
                      md: 'end',
                    }}
                    onClick={() => {
                      setSelectedActivity(activityItem);
                      setShowModal(true);
                    }}
                  >
                    <Img src="/icons/black_edit_icon.svg" cursor="pointer" />
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xsm: 'start',
                      md: 'end',
                    }}
                    onClick={() =>
                      navigate(
                        `/registrations/divisions/${params.id}/groups/${params.groupId}/activities/${activityItem.id}/documents`,
                      )
                    }
                  >
                    <Img src="/icons/arrow_icon.svg" cursor="pointer" />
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
            onClick={() => {
              setSelectedActivity({});
              setShowModal(true);
            }}
          >
            <Text textAlign="right" color="blue-positive" fontWeight="bolder">
              + Adicionar novo item
            </Text>
          </Div>
        </Flex>
      </Flex>

      <Div
        display={{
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
  );
};

export default Activities;
