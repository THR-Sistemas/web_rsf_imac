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
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import {
  IActivityGroupRes,
  IActivityGroupPost,
  postActivityGroup,
  patchActivityGroup,
} from 'services/http/activity';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { getGroupList } from 'services/http/group';
import GridNone from 'components/styled/Containers/GridNone';

// PENDING: CREATE AN ENDPOINT THAT CAN GET A GROUP BY DIVISION ID

interface GroupsListItem {
  id?: string;
  name?: string;
  active?: boolean;
  groups?: Array<string>;
  creation_date?: string;
  modified_date?: string;
}

const Groups = () => {
  const [groups, setGroups] = useState<Array<GroupsListItem>>([]);

  const [selectedGroup, setSelectedGroup] = useState<GroupsListItem | null>(
    null,
  );

  const [showModal, setShowModal] = useState<boolean>(false);

  const params = useParams();
  const navigate = useNavigate();

  const { mutate: createActivityGroupMutation } = useMutation<
    IActivityGroupRes,
    AxiosError<ResponseErrors>,
    IActivityGroupPost
  >((group) => postActivityGroup(group), {
    onSuccess: (res) => {
      setGroups([...groups, res]);
      setSelectedGroup(null);
      setShowModal(false);
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const { mutate: patchActivityGroupMutation } = useMutation<
    IActivityGroupRes,
    AxiosError<ResponseErrors>,
    { body: Partial<IActivityGroupPost>; id: string; index?: number }
  >((group) => patchActivityGroup(group.body, group.id), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  useQuery<
    IActivityGroupRes[],
    AxiosError<ResponseErrors>,
    IActivityGroupRes[]
  >(['groupsList'], () => getGroupList({ division: params.id! }), {
    onSuccess: (res) => {
      setGroups(res);
    },
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  const createGroup = async (newGroup: GroupsListItem) => {
    createActivityGroupMutation({
      name: newGroup.name!,
      active: true,
      division: params.id!,
    });
  };

  const updateGroup = async (editedGroup: GroupsListItem) => {
    patchActivityGroupMutation(
      {
        body: { name: editedGroup.name },
        id: editedGroup.id!,
      },
      {
        onSuccess: () => {
          const changedGroups = [...groups];
          const index = groups.findIndex((d) => d.id === editedGroup.id);

          changedGroups.splice(index, 1, editedGroup);
          setGroups(changedGroups);
          setSelectedGroup(null);
          setShowModal(false);
        },
      },
    );
  };

  const updateGroupStatus = async (id: string, index: number) => {
    const updatedGroup = { ...groups[index] };
    patchActivityGroupMutation(
      {
        body: { active: !updatedGroup.active },
        id: id!,
      },
      {
        onSuccess: (res) => {
          const changedGroups = [...groups];
          updatedGroup.active = res.active;
          changedGroups.splice(index, 1, updatedGroup);
          setGroups(changedGroups);
        },
      },
    );
  };

  return (
    <Div mt="1rem" minHeight="90vh" overflowY="hidden">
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
            Grupo: {selectedGroup?.id ? 'Edição' : 'Criação'}
          </Text>

          <Text as="label" mt="1.5rem" fontWeight="600">
            Grupo
          </Text>
          <Input
            type="text"
            value={selectedGroup?.name ?? ''}
            onChange={(e) =>
              setSelectedGroup({
                ...selectedGroup,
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
                setShowModal(false);
                setSelectedGroup(null);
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
              onClick={() =>
                selectedGroup?.id
                  ? updateGroup(selectedGroup!)
                  : createGroup(selectedGroup!)
              }
            >
              Salvar
            </DefaultButton>
          </Flex>
        </Flex>
      </Modal>

      <Text
        as="h1"
        my="2rem"
        mb="3rem"
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Grupos
      </Text>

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
              mb="1rem"
              flexDirection={{
                xxsm: 'column',
                xsm: 'column',
                md: 'row',
              }}
            >
              <Div as="td" mr="0.25rem">
                <Link
                  to="/registrations/parameterizations"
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
                  to={`/registrations/divisions/`}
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
              <Div as="td" ml="0.25rem">
                <Text fontWeight="bolder">Grupos</Text>
              </Div>
            </Flex>

            <GridNone as="tr" gridTemplateColumns="repeat(4, 1fr)">
              <Div as="th" justifySelf="start">
                Grupo
              </Div>
              <Div as="th" justifySelf="end" mr="2.5rem">
                Status
              </Div>
              <Div as="th" justifySelf="end" mr="0.75rem">
                Editar
              </Div>
              <Div as="th" justifySelf="end" mr="1.5rem">
                Atividades
              </Div>
            </GridNone>
          </Div>

          <Div
            as="tbody"
            display="block"
            maxHeight="calc(100vh - 250px)"
            overflow="auto"
            mt="0.5rem"
            className="scroll_table"
          >
            {groups.map((groupItem, index) => {
              return (
                <Grid
                  key={groupItem.id}
                  as="tr"
                  gridTemplateColumns={{
                    xxsm: '100%',
                    xsm: '100%',
                    md: 'repeat(4, 1fr)',
                  }}
                  gridTemplateRows={{
                    xxsm: 'repeat(4, 2rem)',
                    xsm: 'repeat(4, 2rem)',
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
                  maxHeight="15rem"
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
                      md: 'left',
                    }}
                  >
                    <Text
                      fontWeight="700"
                      fontSize={{
                        xxsm: '0.9rem',
                        xsm: '0.9rem',
                        sm: '0.9rem',
                        md: '1rem',
                        lg: '1.2rem',
                      }}
                    >
                      {groupItem.name}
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
                    <DefaultButton
                      width="8rem"
                      height="2rem"
                      bg={
                        groupItem?.active ? 'blue-positive' : 'dark-primary-200'
                      }
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() => updateGroupStatus(groupItem.id!, index)}
                    >
                      <Text color="white" fontSize="0.9rem">
                        {groupItem?.active ? 'Ativo' : 'Inativo'}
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
                    onClick={() => {
                      setSelectedGroup(groupItem);
                      setShowModal(true);
                    }}
                  >
                    <Img src="/icons/black_edit_icon.svg" cursor="pointer" />
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      md: 'end',
                    }}
                    onClick={() =>
                      navigate(
                        `/registrations/divisions/${params.id}/groups/${groupItem.id}/activities`,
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
              setSelectedGroup({});
              setShowModal(true);
            }}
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
  );
};

export default Groups;
