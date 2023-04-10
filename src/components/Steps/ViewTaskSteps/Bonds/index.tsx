import React from 'react';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';
import { ITask } from 'types/Task';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getAllTasks } from 'services/http/task';
import { IPaginate } from 'types/Pagination';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import Div from 'components/styled/Containers/CenterDiv';
import { format } from 'date-fns';

interface Props {
  task: ITask;
}

const Bonds = ({ task }: Props) => {
  const { data, isLoading, isRefetching } = useQuery<
    IPaginate<ITask>,
    AxiosError<ResponseErrors>,
    IPaginate<ITask>
  >(
    ['getAllTasks'],
    () =>
      getAllTasks({
        property: task.property.id,
        limit: 999,
      }),
    {
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  return (
    <>
      {(isLoading || isRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        {data &&
          data.results.map((result) => (
            <Flex
              backgroundColor="#ECEDF1"
              width="100%"
              minHeight="5.625rem"
              border="1px solid"
              borderColor="dark-primary-300"
              color="dark-primary-700"
              flexDirection={{ xxs: 'column', md: 'row' }}
              key={Math.random()}
            >
              <Div width={{ xxs: '100%', md: '70%' }} padding="1rem">
                <Text>{`${result.process_number} - ${result?.process}`}</Text>
              </Div>
              <Div
                width={{ xxs: '100%', md: '30%' }}
                borderLeft={{ xxs: 'none', md: '2px solid' }}
                borderTop={{ xxs: '2px solid', md: 'none' }}
                borderColor="#909aaa !important"
                padding="1rem"
              >
                <Text>
                  {format(new Date(result.creation_date!), 'dd/MM/yyyy')}
                </Text>
              </Div>
            </Flex>
          ))}
      </Flex>
    </>
  );
};

export { Bonds };
