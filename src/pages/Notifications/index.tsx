/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState } from 'react';
import SearchBar from 'components/SearchBar';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Text from 'components/styled/Texts/Text';

interface INotification {
  id: number;
  title: string;
  message: string;
  author: string;
  date: string;
  wasRead: boolean;
}

//TODO: INSERT TOKEN IN COOKIES TO PASS TO WEBSOCKET CONNECTION

const Notifications = () => {
  const [showSearchBarInMobile, setShowSearchBarInMobile] =
    useState<boolean>(false);

  const [notifications, setNotifications] = useState<Array<INotification>>([]);
  const [selectedNotification, setSelectedNotification] =
    useState<INotification | null>(null);

  const handleSearchTerm = async (searchTerm: string) => {
    try {
      // const response = await axios.get(`approval-panel?term${searchTerm}`)
      // approvalItems(response.data)
    } catch (error) {
      // Handle response error
    }
  };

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

  return (
    <>
      <Div
        width="100%"
        height="100%"
        px={{
          xxsm: '0rem',
          md: '1.5rem',
          lg: '3rem',
        }}
      >
        <Flex
          width="100%"
          pt="2.5rem"
          pb="1.5rem"
          justifyContent="space-between"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
          alignItems="center"
        >
          <Div />
          <Text
            as="h1"
            color="green-primary-600"
            ml={{
              xxsm: '0rem',
              lg: '10rem',
              xl: '15rem',
            }}
            fontSize={{
              xxsm: '1.2rem',
              xsm: '1.5rem',
              sm: '1.7rem',
              lg: '2rem',
            }}
            textAlign="center"
          >
            Caixa de entrada
          </Text>

          <Flex
            alignItems="center"
            mt={{ xxsm: '0rem', xsm: '1rem', md: '0rem' }}
          >
            <SearchBar
              handleSearch={handleSearchTerm}
              activeOnMobile={setShowSearchBarInMobile}
              isActiveOnMobile={showSearchBarInMobile}
            />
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
                    py="0.8rem"
                    width="3rem"
                    flexWrap="wrap"
                    cursor="pointer"
                    onClick={() => setSelectedNotification(null)}
                  >
                    <Div
                      width="2.2rem"
                      height="0.3rem"
                      position="relative"
                      borderRadius="0.5rem"
                      bg="dark-primary-400"
                      cursor="pointer"
                      style={{
                        transform: 'rotate(47deg)',
                      }}
                    ></Div>
                    <Div
                      width="2.2rem"
                      height="0.3rem"
                      position="relative"
                      bottom="10px"
                      borderRadius="0.5rem"
                      mt="0.3rem"
                      bg="dark-primary-400"
                      cursor="pointer"
                      style={{
                        transform: 'rotate(-47deg)',
                      }}
                    ></Div>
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
      </Div>
    </>
  );
};

export default Notifications;
