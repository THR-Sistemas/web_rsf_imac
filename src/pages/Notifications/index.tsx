/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useRef, useState } from 'react';
import SearchBar from 'components/SearchBar';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Text from 'components/styled/Texts/Text';
import Img from 'components/styled/Images/Img';
import Button from '../../components/Buttons/DefaultButton';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import Label from 'components/styled/Containers/Labels';
import FormInput from 'components/Inputs/FormInput';
import { useForm } from 'react-hook-form';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import { Link } from 'react-router-dom';
import Input from 'components/styled/Inputs/Input';
import { ISelectOption } from 'types/Select';
import { INotification, NotificationOrderingType } from 'types/Notification';
import { NotificationsOrderingOptions } from 'utils/selectOptions';

interface ITasksQueryForm {
  date?: string;
  title?: string;
  author?: string;
  wasRead?: boolean | null;
  ordering?: ISelectOption<NotificationOrderingType>;
}

//TODO: INSERT TOKEN IN COOKIES TO PASS TO WEBSOCKET CONNECTION

const Notifications = () => {
  const [query, setQuery] = useState<any>();
  // const [query, setQuery] = useState<IGetAllTasks>();
  const [showModal, setShowModal] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const [notifications, setNotifications] = useState<Array<INotification>>([]);
  const [selectedNotification, setSelectedNotification] =
    useState<INotification | null>(null);

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    reset,
  } = useForm<ITasksQueryForm>();

  const markNotificationAsRead = (notificationIndex: number) => {
    const updatedNotifications = [...notifications];
    const notificationRead = { ...updatedNotifications[notificationIndex] };

    notificationRead.wasRead = true;

    updatedNotifications.splice(notificationIndex, 1, notificationRead);

    setNotifications(updatedNotifications);
  };

  const selectNotification = (notification: INotification, index: number) => {
    setSelectedNotification(notification);

    try {
      // Request to mark notification as read

      if (!notification.wasRead) {
        markNotificationAsRead(index);
      }
    } catch (error) {
      //
    }
  };

  useEffect(() => {
    setNotifications([
      {
        id: Math.round(Math.random() * 1000),
        title: 'Resultado da sua solicitação de licença: n° 808080',
        message:
          'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat.',
        author: 'Matheus',
        date: '2021-10-12 08:55:55',
        wasRead: Math.random() * 10 > 3,
      },
      {
        id: Math.round(Math.random() * 1000),
        title: 'Tittle test',
        message:
          'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat.',
        author: 'Matheus',
        date: '2023-12-12 08:55:55',
        wasRead: Math.random() * 10 > 3,
      },
      {
        id: Math.round(Math.random() * 1000),
        title: 'Tittle test',
        message:
          'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat.',
        author: 'Matheus',
        date: '2022-07-15 08:55:55',
        wasRead: Math.random() * 10 > 3,
      },
      {
        id: Math.round(Math.random() * 1000),
        title: 'Tittle test',
        message:
          'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat.',
        author: 'Matheus',
        date: '2021-01-01 08:55:55',
        wasRead: Math.random() * 10 > 3,
      },
      {
        id: Math.round(Math.random() * 1000),
        title: 'Tittle test',
        message:
          'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat.',
        author: 'Matheus',
        date: '2021-04-12 08:55:55',
        wasRead: Math.random() * 10 > 3,
      },
      {
        id: Math.round(Math.random() * 1000),
        title: 'Tittle test',
        message:
          'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat.',
        author: 'Matheus',
        date: '2019-12-12 08:55:55',
        wasRead: Math.random() * 10 > 3,
      },
      {
        id: Math.round(Math.random() * 1000),
        title: 'Tittle test',
        message:
          'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat.',
        author: 'Matheus',
        date: '2021-12-12 12:00:00',
        wasRead: Math.random() * 10 > 3,
      },
      {
        id: Math.round(Math.random() * 1000),
        title: 'Tittle test',
        message:
          'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat.',
        author: 'Matheus',
        date: '2021-12-12 08:55:55',
        wasRead: Math.random() * 10 > 3,
      },
      {
        id: Math.round(Math.random() * 1000),
        title: 'Tittle test',
        message:
          'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat.',
        author: 'Matheus',
        date: '2021-12-12 08:55:55',
        wasRead: Math.random() * 10 > 3,
      },
      {
        id: Math.round(Math.random() * 1000),
        title: 'Tittle test',
        message:
          'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex sequi, aperiam ipsam dolores in inventore et velit repellat laudantium assumenda nesciunt sunt qui corrupti vitae? Beatae placeat officiis ab voluptatem.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus iusto illo aliquam. Magni odio beatae doloribus et architecto veritatis cum suscipit repellat, voluptate minus alias nihil explicabo reiciendis, sint nulla?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad, neque laudantium consectetur sequi velit hic aut officia molestiae culpa officiis nam, ut autem ullam fuga est consequuntur, eos illum quaerat.',
        author: 'Matheus',
        date: '2021-12-12 08:55:55',
        wasRead: Math.random() * 10 > 3,
      },
    ]);
  }, []);

  const openModal = () => {
    setTimeout(() => {
      setShowModal((prev) => !prev);
      reset();
    }, 100);
  };

  const handleFilter = (data: ITasksQueryForm) => {
    setQuery({
      ...query,
      year: data?.date?.split('-')[0],
      month: data?.date?.split('-')[1],
      day: data?.date?.split('-')[2],
      title: data?.title,
      author: data?.author,
      wasRead: data?.wasRead,
      // ordering: data?.ordering?.value,
    });

    openModal();
  };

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
        openModal();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [modalRef]);

  return (
    <>
      <Flex
        width="100%"
        height="100%"
        px={{
          xxsm: '0rem',
          md: '1.5rem',
          lg: '3rem',
        }}
        flexDirection="column"
      >
        <Flex
          width="100%"
          my="2rem"
          mb="3rem"
          justifyContent="center"
          alignContent="center"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
          alignItems="center"
          style={{ rowGap: '1rem' }}
        >
          <Link to="/">
            <DefaultButton
              height="2.125rem"
              minWidth="5.75rem"
              backgroundColor="#D4D8DE"
              border="none"
              borderRadius="100px"
              ml={{
                xxsm: '0rem',
                xsm: '0rem',
                md: '2rem',
              }}
              style={{ alignSelf: 'center', cursor: 'pointer' }}
            >
              <Img
                src="/icons/arrow_left.svg"
                size="0.75rem"
                mr="0.25rem"
              ></Img>
              Voltar
            </DefaultButton>
          </Link>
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
              color="green-primary-700"
              fontSize={{
                xxsm: '1.2rem',
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '2rem',
              }}
              textAlign="center"
              mr={{
                xxsm: '0rem',
                xsm: '0rem',
                md: '2rem',
              }}
            >
              Caixa de entrada
            </Text>

            <Flex
              position="relative"
              alignItems="center"
              justifyContent="center"
            >
              <Flex
                alignItems="center"
                justifyContent="center"
                cursor="pointer"
                onClick={openModal}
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
              {showModal ? (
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
                      onClick={openModal}
                      cursor="pointer"
                    >
                      <img src={'/icons/x.svg'} height="10px" alt="close" />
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
                          Data:
                        </Text>

                        <FormInput
                          type="date"
                          width="100%"
                          height="2.5rem"
                          label={''}
                          register={register}
                          validationName="date"
                          errors={errors?.date}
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
                          Título:
                        </Text>

                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={register}
                          validationName="title"
                          errors={errors?.title}
                          border="1px solid #9CDBAD"
                        />
                      </Label>

                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
                          Autor:
                        </Text>

                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={register}
                          validationName="author"
                          errors={errors?.author}
                          border="1px solid #9CDBAD"
                        />
                      </Label>

                      <Flex
                        width="100%"
                        justifyContent="center"
                        alignItems="center"
                        py="1rem"
                      >
                        <Text
                          width="50%"
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                          ml="1rem"
                        >
                          Foi lido:
                        </Text>

                        <Flex
                          width="100%"
                          justifyContent="start"
                          alignItems="center"
                        >
                          <Input
                            className="checkbox"
                            type="checkbox"
                            mt="0rem !important"
                            // checked={isActive}
                            // onChange={(e) => {
                            //   setIsActive(e.target.checked);
                            // }}
                          />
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
                          options={NotificationsOrderingOptions}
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
              ) : null}
            </Flex>
          </Flex>
        </Flex>

        <Grid
          as="main"
          height="78vh"
          gridTemplateColumns="40% 60%"
          position="relative"
        >
          <Div
            position="absolute"
            width={{
              xxsm: '100%',
              xsm: '100%',
              md: '40%',
            }}
            top="0rem"
            left="0rem"
            bottom="0rem"
            overflowY="auto"
            className="scroll_list"
          >
            {notifications.map((notification, index) => {
              const dateFormatted = new Date(notification.date).toLocaleString(
                'pt-br',
                {
                  day: '2-digit',
                  month: 'long',
                },
              );

              return (
                <Flex
                  key={notification.id}
                  height="10rem"
                  mb={{
                    xxsm: '1rem',
                    xsm: '1rem',
                    md: '1.25rem',
                  }}
                  pr="1rem"
                  cursor="pointer"
                  onClick={() => selectNotification(notification, index)}
                >
                  <Div
                    height="0.8rem"
                    width="0.9rem"
                    mt="0.5rem"
                    mr="1rem"
                    ml="0.5rem"
                    bg={
                      notification.wasRead ? 'dark-primary-100' : 'green-check'
                    }
                    border="0px"
                    borderRadius="50%"
                    cursor="pointer"
                    className={!notification.wasRead ? 'pulse' : ''}
                  />
                  <Flex
                    flexDirection="column"
                    width="100%"
                    cursor="pointer"
                    mt="0.2rem"
                  >
                    <Flex
                      flexDirection={{
                        xxsm: 'column',
                        xsm: 'column',
                        md: 'row',
                      }}
                      justifyContent="space-between"
                      alignItems={{
                        xxsm: 'start',
                        xsm: 'start',
                        md: 'center',
                      }}
                      cursor="pointer"
                      mb={{
                        xxsm: '0.25rem',
                        xsm: '0.25rem',
                        sm: '0.75rem',
                        md: '0.75rem',
                        lg: '0.75rem',
                      }}
                    >
                      <Text
                        as="h3"
                        color="dark-primary-700"
                        fontSize={{
                          xxsm: '0.9rem',
                          xsm: '1.1rem',
                          md: '1.2rem',
                        }}
                      >
                        {notification.title}
                      </Text>
                      <Text
                        as="h5"
                        mt={{
                          xxsm: '0.5rem',
                          xsm: '0.5rem',
                          md: '0rem',
                        }}
                        fontWeight="300"
                        fontSize="0.9rem"
                        color="dark-primary-300"
                      >
                        {dateFormatted}
                      </Text>
                    </Flex>
                    <Text
                      as="h5"
                      mt={{
                        xxsm: '0.5rem',
                        xsm: '0.5rem',
                        md: '0.3rem',
                      }}
                      fontWeight="700"
                      color="dark-primary-500"
                      fontSize="1rem"
                    >
                      @{notification.author}
                    </Text>
                    <Text
                      mt="0.8rem"
                      color="dark-primary-400"
                      fontWeight="400"
                      className="ellipsed_text"
                      fontSize={{
                        xxsm: '0.9rem',
                        xsm: '1.1rem',
                        md: '1.2rem',
                      }}
                    >
                      {notification.message}
                    </Text>
                  </Flex>
                </Flex>
              );
            })}
          </Div>
          <Div
            width={{
              xxsm: '0%',
              xsm: '0%',
              md: '60%',
            }}
            position="absolute"
            top="0rem"
            left={{
              xxsm: '0%',
              xsm: '0%',
              md: '40%',
            }}
            bottom="0rem"
            overflowY="auto"
            className={`scroll_list ${
              selectedNotification ? 'notification_area' : ''
            }`}
          >
            {selectedNotification && (
              <Flex flexDirection="column" px="1.75rem">
                <Flex
                  flexDirection="column"
                  justifyContent="space-between"
                  alignItems={{
                    xxsm: 'start',
                    xsm: 'start',
                    md: 'space-between',
                  }}
                >
                  <Flex
                    flexDirection="column"
                    mb="0.5rem"
                    // py="0.8rem"
                    // width="3rem"
                    flexWrap="wrap"
                    cursor="pointer"
                    onClick={() => setSelectedNotification(null)}
                  >
                    <Img cursor="pointer" src="/icons/x.svg"></Img>
                  </Flex>

                  <Flex
                    width="100%"
                    flexDirection={{
                      xxsm: 'column',
                      xsm: 'column',
                      md: 'row',
                    }}
                    justifyContent="space-between"
                    alignItems={{
                      xxsm: 'start',
                      xsm: 'start',
                      md: 'center',
                    }}
                    mb={{
                      xxsm: '0.25rem',
                      xsm: '0.25rem',
                      sm: '0.75rem',
                      md: '0.75rem',
                      lg: '0.75rem',
                    }}
                  >
                    <Text
                      as="h2"
                      color="dark-primary-700"
                      fontSize={{
                        xxsm: '0.9rem',
                        xsm: '1.2rem',
                        md: '1.5rem',
                      }}
                    >
                      {selectedNotification.title}
                    </Text>
                    <Text
                      as="h5"
                      mt={{
                        xxsm: '0.5rem',
                        xsm: '0.5rem',
                        md: '0rem',
                      }}
                      fontWeight="300"
                      fontSize="0.9rem"
                      color="dark-primary-300"
                    >
                      {new Date(selectedNotification.date).toLocaleTimeString(
                        'pt-br',
                        {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric',
                        },
                      )}
                    </Text>
                  </Flex>
                </Flex>
                <Text
                  as="h5"
                  mt={{
                    xxsm: '0.5rem',
                    xsm: '0.5rem',
                    md: '0.3rem',
                  }}
                  fontWeight="700"
                  color="dark-primary-500"
                  fontSize="1rem"
                >
                  @{selectedNotification.author}
                </Text>
                <Text
                  mt="1rem"
                  color="dark-primary-500"
                  fontWeight="400"
                  letterSpacing="0.05rem"
                  lineHeight="1.75rem"
                >
                  {selectedNotification.message}
                </Text>
              </Flex>
            )}
          </Div>
        </Grid>
      </Flex>
    </>
  );
};

export default Notifications;
