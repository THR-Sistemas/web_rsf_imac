import React from 'react';
import Div from 'components/styled/Containers/Div';
import Text from 'components/styled/Texts/Text';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from 'utils/routes';

const Parameterizations = () => {
  const navigate = useNavigate();

  return (
    <Div py="2rem" minHeight="90vh" overflowY="hidden">
      <Text
        as="h1"
        my="2rem"
        mb="3rem"
        textAlign="center"
        fontSize={{
          xxsm: '20px',
          xsm: '24px',
          md: '28px',
        }}
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Parametrizações
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center">
        <Flex
          width={{
            xxsm: '90%',
            xsm: '90%',
            md: '70%',
          }}
          height="3rem"
          justifyContent="space-between"
          alignItems="center"
          mt={{
            xsm: '1.4rem',
            xxsm: '1rem',
            md: '1rem',
          }}
          px="1.2rem"
          py={{
            xxsm: '0.3rem',
            xsm: '0.3rem',
            md: '0rem',
          }}
          bg="dark-primary-50"
          borderRadius="0.5rem"
          cursor="pointer"
          className="registrations_list__hover"
          onClick={() => navigate(ROUTES.position)}
        >
          <Text
            as="h6"
            fontSize={{
              xxsm: '0.75rem',
              xsm: '1.1rem',
              md: '1.25rem',
            }}
            fontWeight="700"
            color="dark-primary-900"
          >
            Cargos
          </Text>
          <Img src="/icons/arrow_icon.svg" cursor="pointer" />
        </Flex>

        <Flex
          width={{
            xxsm: '90%',
            xsm: '90%',
            md: '70%',
          }}
          height="3rem"
          justifyContent="space-between"
          alignItems="center"
          mt={{
            xsm: '1.4rem',
            xxsm: '1rem',
            md: '1rem',
          }}
          px="1.2rem"
          py={{
            xxsm: '0.3rem',
            xsm: '0.3rem',
            md: '0rem',
          }}
          bg="dark-primary-50"
          borderRadius="0.5rem"
          cursor="pointer"
          className="registrations_list__hover"
          onClick={() => navigate(ROUTES.conditionalCategories)}
        >
          <Text
            as="h6"
            fontSize={{
              xxsm: '0.75rem',
              xsm: '1.1rem',
              md: '1.25rem',
            }}
            fontWeight="700"
            color="dark-primary-900"
          >
            Condicionantes
          </Text>
          <Img src="/icons/arrow_icon.svg" cursor="pointer" />
        </Flex>

        <Flex
          width={{
            xxsm: '90%',
            xsm: '90%',
            md: '70%',
          }}
          height="3rem"
          justifyContent="space-between"
          alignItems="center"
          mt={{
            xxsm: '1rem',
            xsm: '1.4rem',
            md: '1rem',
          }}
          px="1.2rem"
          py={{
            xxsm: '0.3rem',
            xsm: '0.3rem',
            md: '0rem',
          }}
          bg="dark-primary-50"
          borderRadius="0.5rem"
          cursor="pointer"
          className="registrations_list__hover"
          onClick={() => navigate(ROUTES.documentTypes)}
        >
          <Text
            as="h6"
            fontSize={{
              xxsm: '0.75rem',
              xsm: '1.1rem',
              md: '1.25rem',
            }}
            fontWeight="700"
            color="dark-primary-900"
          >
            Documentos
          </Text>
          <Img src="/icons/arrow_icon.svg" cursor="pointer" />
        </Flex>

        <Flex
          width={{
            xxsm: '90%',
            xsm: '90%',
            md: '70%',
          }}
          height="3rem"
          justifyContent="space-between"
          alignItems="center"
          mt={{
            xxsm: '1rem',
            xsm: '1.4rem',
            md: '1rem',
          }}
          px="1.2rem"
          py={{
            xxsm: '0.3rem',
            xsm: '0.3rem',
            md: '0rem',
          }}
          bg="dark-primary-50"
          borderRadius="0.5rem"
          cursor="pointer"
          className="registrations_list__hover"
          onClick={() => navigate(ROUTES.divisions)}
        >
          <Text
            as="h6"
            fontSize={{
              xxsm: '0.75rem',
              xsm: '1.1rem',
              md: '1.25rem',
            }}
            fontWeight="700"
            color="dark-primary-900"
          >
            Enquadramento de Atividades
          </Text>
          <Img src="/icons/arrow_icon.svg" cursor="pointer" />
        </Flex>

        <Flex
          width={{
            xxsm: '90%',
            xsm: '90%',
            md: '70%',
          }}
          height="3rem"
          justifyContent="space-between"
          alignItems="center"
          mt={{
            xsm: '1.4rem',
            xxsm: '1rem',
            md: '1rem',
          }}
          px="1.2rem"
          py={{
            xxsm: '0.3rem',
            xsm: '0.3rem',
            md: '0rem',
          }}
          bg="dark-primary-50"
          borderRadius="0.5rem"
          cursor="pointer"
          className="registrations_list__hover"
          onClick={() => navigate(ROUTES.role)}
        >
          <Text
            as="h6"
            fontSize={{
              xxsm: '0.75rem',
              xsm: '1.1rem',
              md: '1.25rem',
            }}
            fontWeight="700"
            color="dark-primary-900"
          >
            Funções
          </Text>
          <Img src="/icons/arrow_icon.svg" cursor="pointer" />
        </Flex>

        <Flex
          width={{
            xxsm: '90%',
            xsm: '90%',
            md: '70%',
          }}
          height="3rem"
          justifyContent="space-between"
          alignItems="center"
          mt={{
            xxsm: '1rem',
            xsm: '1.4rem',
            md: '1rem',
          }}
          px="1.2rem"
          py={{
            xxsm: '0.3rem',
            xsm: '0.3rem',
            md: '0rem',
          }}
          bg="dark-primary-50"
          borderRadius="0.5rem"
          cursor="pointer"
          className="registrations_list__hover"
          onClick={() => navigate(ROUTES.protocolCategories)}
        >
          <Text
            as="h6"
            fontSize={{
              xxsm: '0.75rem',
              xsm: '1.1rem',
              md: '1.25rem',
            }}
            fontWeight="700"
            color="dark-primary-900"
          >
            Minuta
          </Text>
          <Img src="/icons/arrow_icon.svg" cursor="pointer" />
        </Flex>

        <Flex
          width={{
            xxsm: '90%',
            xsm: '90%',
            md: '70%',
          }}
          height="3rem"
          justifyContent="space-between"
          alignItems="center"
          mt={{
            xxsm: '1rem',
            xsm: '1.4rem',
            md: '1rem',
          }}
          px="1.2rem"
          py={{
            xxsm: '0.3rem',
            xsm: '0.3rem',
            md: '0rem',
          }}
          bg="dark-primary-50"
          borderRadius="0.5rem"
          cursor="pointer"
          className="registrations_list__hover"
          onClick={() => navigate(ROUTES.recommendation)}
        >
          <Text
            as="h6"
            fontSize={{
              xxsm: '0.75rem',
              xsm: '1.1rem',
              md: '1.25rem',
            }}
            fontWeight="700"
            color="dark-primary-900"
          >
            Recomendações
          </Text>
          <Img src="/icons/arrow_icon.svg" cursor="pointer" />
        </Flex>

        <Flex
          width={{
            xxsm: '90%',
            xsm: '90%',
            md: '70%',
          }}
          height="3rem"
          justifyContent="space-between"
          alignItems="center"
          mt={{
            xxsm: '1rem',
            xsm: '1.4rem',
            md: '1rem',
          }}
          px="1.2rem"
          py={{
            xxsm: '0.3rem',
            xsm: '0.3rem',
            md: '0rem',
          }}
          bg="dark-primary-50"
          borderRadius="0.5rem"
          cursor="pointer"
          className="registrations_list__hover"
          onClick={() => navigate(ROUTES.licenseType)}
        >
          <Text
            as="h6"
            fontSize={{
              xxsm: '0.75rem',
              xsm: '1.1rem',
              md: '1.25rem',
            }}
            fontWeight="700"
            color="dark-primary-900"
          >
            Tipologia da Licença
          </Text>
          <Img src="/icons/arrow_icon.svg" cursor="pointer" />
        </Flex>

        <Flex
          width={{
            xxsm: '90%',
            xsm: '90%',
            md: '70%',
          }}
          height="3rem"
          justifyContent="space-between"
          alignItems="center"
          mt={{
            xxsm: '1rem',
            xsm: '1.4rem',
            md: '1rem',
          }}
          px="1.2rem"
          py={{
            xxsm: '0.3rem',
            xsm: '0.3rem',
            md: '0rem',
          }}
          bg="dark-primary-50"
          borderRadius="0.5rem"
          cursor="pointer"
          className="registrations_list__hover"
          onClick={() => navigate(ROUTES.applicantType)}
        >
          <Text
            as="h6"
            fontSize={{
              xxsm: '0.75rem',
              xsm: '1.1rem',
              md: '1.25rem',
            }}
            fontWeight="700"
            color="dark-primary-900"
          >
            Tipos de Requerente
          </Text>
          <Img src="/icons/arrow_icon.svg" cursor="pointer" />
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

export { Parameterizations };
