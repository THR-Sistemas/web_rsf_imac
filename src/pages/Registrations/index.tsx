import React from 'react';
import Div from 'components/styled/Containers/Div';
import Text from 'components/styled/Texts/Text';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';

import './style.css';
import { useNavigate } from 'react-router-dom';

const Registrations = () => {
  const navigate = useNavigate();

  return (
    <Div py="2rem" minHeight="90vh" overflowY="hidden">
      <Text
        as="h1"
        // mt={{
        //   xxsm: '1rem',
        //   xsm: '1rem',
        //   sm: '2rem',
        //   md: '3rem',
        //   '2xl': '6.5rem',
        // }}
        my="2rem"
        mb="3rem"
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Cadastros
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center">
        {/* <Flex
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
          onClick={() => navigate('/registrations/area')}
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
            Área (Divisão de Atendimento)
          </Text>
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
        </Flex> */}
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
          onClick={() => navigate('/registrations/recommendation/register')}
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
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
          onClick={() => navigate('/registrations/document-types')}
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
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
          onClick={() => navigate('/registrations/divisions')}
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
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
          onClick={() => navigate('/registrations/institution')}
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
            Instituição
          </Text>
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
          onClick={() => navigate('/registrations/applicant-type')}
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
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
          onClick={() => navigate('/registrations/license-type')}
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
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
          onClick={() => navigate('/UsuariosCadastrados')}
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
            Usuários
          </Text>
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
          onClick={() => navigate('/registrations/role')}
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
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
          onClick={() => navigate('/registrations/position')}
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
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
          onClick={() => navigate('/registrations/conditional')}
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
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
          onClick={() => navigate('/registrations/organization-chart')}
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
            Organograma
          </Text>
          <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
        <Img src="/images/brasil_icon.svg" />
      </Div>
    </Div>
  );
};

export default Registrations;
