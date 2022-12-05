import React, { useEffect, useReducer } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FormProvider, useForm } from 'react-hook-form';
import { IpageCustom, reducer } from '../../reducers/page';
import steps from './steps';
import Header from '../../components/Forms/MultiStep/Header';
import Footer from '../../components/Forms/MultiStep/Footer';
import Flex from '../../components/styled/Containers/Flex';
import Text from '../../components/styled/Texts/Text';
import Div from '../../components/styled/Containers/Div';
import { yupResolver } from '@hookform/resolvers/yup';
import { mergeValidationSchemas } from '../../utils/yup';

const RegisterPropertyForm = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const initialState = (pages: Array<IpageCustom>) => {
    return pages[0];
  };

  const [currentPage, dispatch] = useReducer(reducer, steps, initialState);

  const methods = useForm({
    resolver: yupResolver(mergeValidationSchemas(steps)),
  });

  const redirectIfPropertyTypeNotInformed = () => {
    if (
      !state &&
      !(!!state?.propertyType?.URBAN || !!state?.propertyType?.RURAL)
    ) {
      navigate('/register/property');
    }
  };

  useEffect(() => {
    redirectIfPropertyTypeNotInformed();
  }, []);

  return (
    <Div
      width="100vw"
      height="calc(100vh - 70px)"
      px={{
        xms: '1rem',
        sm: '3rem',
        md: '8rem',
        lg: '10rem',
        xl: '12rem"',
      }}
    >
      <Text
        mt="1rem"
        fontSize="1.5rem"
        color="green-primary-700"
        textAlign="center"
      >
        CADASTRAR PROPRIEDADE
      </Text>
      <FormProvider {...methods}>
        <Div
          width="100%"
          maxHeight="3000px"
          mt="1.5rem"
          borderBottom="2px solid #afb7c2"
          p="0.5rem"
        >
          <Header pages={steps} currentPage={currentPage} />
          <Flex width="100%" maxHeight="3000px" justifyContent="center" p="2">
            {<currentPage.Component methods={methods}></currentPage.Component>}
          </Flex>
        </Div>
        <Footer
          currentPage={currentPage}
          pages={steps}
          pageReducer={dispatch}
        />
      </FormProvider>
    </Div>
  );
};

export default RegisterPropertyForm;
