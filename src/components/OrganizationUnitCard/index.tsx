import DefaultButton from 'components/Buttons/DefaultButton';
import OrganizationUnitCardStyle from 'components/styled/Cards/OrganizationUnitCard';
import React, { useState } from 'react';
import { IOrganizationUnit } from 'types/OrganizationUnit';
import Text from 'components/styled/Texts/Text';
import Flex from 'components/styled/Containers/Flex';
import FormInput from 'components/Inputs/FormInput';
import { useForm } from 'react-hook-form';
import { IOrganizationUnitPostBody } from 'services/http/organizationUnit';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { UseMutateFunction } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { ResponseErrors } from 'utils/parseErrors';

interface Props {
  onPost?: (text: string) => void;
  onEdit?: (body: Partial<IOrganizationUnitPostBody>, id: string) => void;
  onDelete?: UseMutateFunction<
    {},
    AxiosError<ResponseErrors, any>,
    string,
    unknown
  >;
  onClick?: () => void;
  organizationUnit?: IOrganizationUnit;
  isEditing?: boolean;
  [key: string]: any;
}

interface ICardForm {
  name: string;
}

const OrganizationUnitCard = ({
  onPost,
  onEdit,
  onDelete,
  onClick,
  organizationUnit,
  isEditing,
  ...props
}: Props) => {
  const [areOptionsVisible, setAreOptionsVisible] = useState(false);
  const [isEditingState, setIsEditingState] = useState(isEditing);
  const { register, watch, setFocus, reset } = useForm<ICardForm>({
    defaultValues: {
      name: organizationUnit?.name || 'Insira aqui o novo Cargo / setor',
    },
  });
  const MySwal = withReactContent(Swal);

  const nameText = watch('name');
  const [nameState, setNameState] = useState(nameText);

  return (
    <>
      <OrganizationUnitCardStyle
        mr="1.25rem"
        cursor="pointer"
        position="relative"
        hover="{background-color: #556275 !important;}"
        onClick={() => {
          if (isEditingState) return;
          onClick?.();
          if (!organizationUnit) {
            setIsEditingState(true);
            setTimeout(() => {
              setFocus('name');
            }, 100);
          }
        }}
        {...props}
      >
        {organizationUnit && (
          <DefaultButton
            backgroundColor="transparent"
            position="absolute"
            height="auto !important"
            top="0"
            right="0.25rem"
            fontSize="1rem !important"
            fontWeight="700 !important"
            onMouseEnter={() => setAreOptionsVisible(true)}
            onMouseLeave={() => setAreOptionsVisible(false)}
            onClick={(e) => e.stopPropagation()}
          >
            ...
            <Flex
              flexDirection="column"
              position="absolute"
              display={
                areOptionsVisible ? 'flex !important' : 'none !important'
              }
              fontSize="0.625rem"
              letterSpacing="0"
              right="2px"
              top="8px"
              background="#AFB7C2"
              padding="4px"
              cursor="pointer"
              borderRadius="8px"
            >
              <Text
                mb="4px"
                onClick={() => {
                  setIsEditingState(true);
                  setTimeout(() => {
                    setFocus('name');
                  }, 100);
                }}
              >
                Editar
              </Text>
              <Text
                onClick={() => {
                  MySwal.fire({
                    title: 'Tem certeza?',
                    text: `A Unidade Organizacional '${organizationUnit?.name}' será deletada permanentemente!`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Deletar',
                    cancelButtonText: 'Cancelar',
                  }).then((result) => {
                    if (result.isConfirmed) {
                      onDelete?.(organizationUnit?.id);
                    }
                  });
                }}
              >
                Excluir
              </Text>
            </Flex>
          </DefaultButton>
        )}
        {isEditingState ? (
          <FormInput
            register={register}
            validationName="name"
            label=""
            background="transparent"
            disabled={!isEditingState}
            fontSize="0.75rem"
            color="white"
            height="2rem"
            onBlur={() => {
              if (
                nameText ===
                (organizationUnit?.name || 'Insira aqui o novo Cargo / setor')
              ) {
                setIsEditingState(false);
                return;
              }

              if (organizationUnit) {
                onEdit?.({ name: nameText }, organizationUnit.id);
                setNameState(nameText);
              } else {
                onPost?.(nameText);
              }
              reset();
              setIsEditingState(false);
            }}
          ></FormInput>
        ) : (
          <>{nameState}</>
        )}
      </OrganizationUnitCardStyle>
    </>
  );
};

export { OrganizationUnitCard };
