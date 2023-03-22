/* eslint-disable @typescript-eslint/no-unused-vars */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import Load from 'components/styled/Utils/Load';
import Toast from 'components/Toast';
import { getDivisionList } from 'services/http/division';
import { getGroupList } from 'services/http/group';
import { IDivision } from 'types/Division';
import { IGroup } from 'types/Group';
import { getActivityList } from 'services/http/activity';
import { IActivity } from 'types/Activity';
import { ISupportTable } from 'types/SupportTable';
import { getSupportTable } from 'services/http/supportTable';
import { useForm } from 'react-hook-form';
import SelectField from 'components/Selects/SelectField';
import { getDocumentList, postDocument } from 'services/http/document';
import { toBase64 } from 'utils/file';
import { postPropertyLicenses } from 'services/http/properties';
import { IPropertyLicenses } from 'types/Properties';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { ResponseErrors } from 'utils/parseErrors';
import { toast } from 'react-toastify';
import { ROUTES } from 'utils/routes';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

interface RequiredFile {
  id: string;
  name: string;
  fileUploaded?: File;
}

interface IForm {
  division?: string;
  group?: string;
  activity?: string;
  licenseType?: string;
  requiredFiles?: string;
}

const PropertyRegisterLicense = () => {
  const navigate = useNavigate();
  const params = useParams();
  const MySwal = withReactContent(Swal);

  const { register, getValues, setValue, watch } = useForm<IForm>({
    defaultValues: {
      division: undefined,
      group: undefined,
      activity: undefined,
      licenseType: undefined,
      requiredFiles: undefined,
    },
  });

  const [divisionOptions, setDivisionOptions] = useState<any[]>([]);
  const [groupOptions, setGroupOptions] = useState<any[]>([]);
  const [activityOptions, setActivityOptions] = useState<any[]>([]);
  const [licenseTypeOptions, setLicenseTypeOptions] = useState<any[]>([]);
  const [requiredFiles, setRequiredFiles] = useState<Array<RequiredFile>>([]);

  const [showToast, setShowToast] = useState(false);
  // const [showModal, setShowModal] = useState(false);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const canDisplayRequiredFiles = useRef<boolean>(false);
  const [disabledFields, setDisabledFields] = useState({
    group: true,
    activity: true,
    licenseType: true,
  });

  const loadGroupList = useCallback(async (divisionId: string) => {
    const groupList = await getGroupList({ division: divisionId });
    return setGroupOptions([
      groupOptions,
      ...groupList.map((res: IGroup) => {
        return { id: res.id, label: res.name };
      }),
    ]);
  }, []);

  const loadActivityList = useCallback(async (groupId: string) => {
    const activityList = await getActivityList({ group: groupId });
    return setActivityOptions([
      activityOptions,
      ...activityList.map((res: IActivity) => {
        return { id: res.id, label: res.name };
      }),
    ]);
  }, []);

  const loadTypologyList = useCallback(async () => {
    const typologyList = await getSupportTable({
      type: SupportTableEnum.TipologiaDaLicenca,
      active: true,
    });
    return setLicenseTypeOptions([
      licenseTypeOptions,
      ...typologyList.map((res: ISupportTable) => {
        return { id: res.id, label: res.name };
      }),
    ]);
  }, []);

  const canSubmitLicense =
    !!requiredFiles.length &&
    requiredFiles.every((requiredFile) => requiredFile.fileUploaded);

  const displayToast = () => {
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 6000);
  };

  const handleFileUpload = (index: number) => {
    const maxFileSize = 15728640; //<- 15 mb em bytes

    const tempInput = document.createElement('input');

    tempInput.type = 'file';
    tempInput.accept = 'image/*,.pdf';

    tempInput.onchange = () => {
      if (!tempInput.files) {
        return;
      }

      if (tempInput.files[0].size > maxFileSize) {
        displayToast();
        return;
      }

      const requiredFileUploaded = { ...requiredFiles[index] };
      requiredFileUploaded.fileUploaded = tempInput.files[0];

      const requiredFilesChanged = [...requiredFiles];
      requiredFilesChanged.splice(index, 1, requiredFileUploaded);

      setRequiredFiles(requiredFilesChanged);
    };

    tempInput.click();
  };

  const fetchFiles = async (activityId: string) => {
    setIsLoading(true);
    setRequiredFiles([]);

    try {
      const documents = await getDocumentList({
        activity: activityId,
        active: true,
      });

      const files: Array<RequiredFile> = documents.map((document) => {
        return {
          id: document.id,
          name: document.name,
          fileUploaded: undefined,
        } as RequiredFile;
      });

      setRequiredFiles(files);

      canDisplayRequiredFiles.current = true;
      setIsLoading(false);
    } catch (error) {}
  };

  const handleSubmit = async () => {
    try {
      const formattedDataForApi = {
        property: params.id,
        division: getValues('division'),
        group: getValues('group'),
        activity: getValues('activity'),
        typology: getValues('licenseType'),
      };

      try {
        const response = await postPropertyLicenses(
          formattedDataForApi as Partial<IPropertyLicenses>,
        );

        requiredFiles.forEach(async ({ id, name, fileUploaded }) => {
          const base64File = await toBase64(fileUploaded);

          await postDocument({
            name: fileUploaded!.name,
            solicitation: response.id,
            file: base64File as string,
            application_type: fileUploaded!.type,
          });
        });

        MySwal.fire({
          title: <p>Pedido de Licença enviado com sucesso!</p>,
          icon: 'success',
          showConfirmButton: true,
          didClose: () => {
            navigate(ROUTES.protocolPdf(response.task.id, response.property));
          },
        });
      } catch (error) {
        console.log(error);
      }
    } catch (error) {
      //
    }

    // setShowModal(true);

    // setTimeout(() => {
    //   setShowModal(false);

    //   navigate(`/properties/${params.id}/licenses`);
    // }, 3000);
  };

  const {
    data,
    isLoading: divisionListLoading,
    isRefetching,
  } = useQuery<IDivision[], AxiosError<ResponseErrors>, IDivision[]>(
    ['divisionList'],
    () => getDivisionList(),
    {
      onSuccess: (divisionList) => {
        setDivisionOptions([
          divisionOptions,
          ...divisionList.map((res: IDivision) => {
            return { id: res.id, label: res.name };
          }),
        ]);
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  const onDivisionChange = (divisionId: string) => {
    loadGroupList(divisionId);
    setDisabledFields({
      group: false,
      activity: true,
      licenseType: true,
    });
  };

  const onGroupChange = (groupId: string) => {
    loadActivityList(groupId);
    setDisabledFields({
      group: false,
      activity: false,
      licenseType: true,
    });
  };

  const onActivityChange = (activityId: string) => {
    loadTypologyList();
    setDisabledFields({
      group: false,
      activity: false,
      licenseType: false,
    });
    fetchFiles(activityId);
  };

  return (
    <>
      <Toast show={showToast} duration="6s">
        <Div
          height="100%"
          width="80px"
          px="0.5rem"
          bg="white"
          borderTopLeftRadius="0.5rem"
          borderBottomLeftRadius="0.5rem"
        >
          <Img src="/icons/attention_icon.svg" width="100%" height="100%" />
        </Div>
        <Text px="0.5rem">O arquivo não pode ter mais de 15 megabytes.</Text>
      </Toast>

      {/* <Modal show={showModal} width="566px" height="392px">
        <Flex
          width="100%"
          height="100%"
          pb="2rem"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Img src="/gifs/green_check.gif" width="20.5rem" height="15.6rem" />
          <Text fontSize="2rem" textAlign="center" fontWeight="600">
            Pedido de Licença enviado com sucesso!
          </Text>
        </Flex>
      </Modal> */}

      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        <Text
          as="h1"
          mt="2rem"
          textAlign="center"
          color="green-primary-700"
          fontWeight="700"
          fontSize={{
            xxsm: '1rem',
            xsm: '1.5rem',
            md: '2rem',
          }}
        >
          Enquadramento da Atividade
        </Text>

        <Flex
          maxHeight={{
            xxsm: '40rem',
            xsm: '40rem',
            md: '35rem',
            lg: '25rem',
          }}
          width={{
            xsm: '90%',
            xxsm: '90%',
            md: '90%',
            lg: '90%',
            xl: '80%',
          }}
          flexDirection="column"
          mt="1.5rem"
          py="1rem"
          bg="dark-primary-50"
          borderRadius="0.75rem"
        >
          <Flex
            width="100%"
            flexDirection="row"
            justifyContent="space-around"
            flexWrap={{
              xxsm: 'wrap',
              xsm: 'wrap',
              lg: 'nowrap',
            }}
          >
            <Div
              as="label"
              width={{
                xxsm: '80%',
                xsm: '80%',
                sm: '40%',
                md: '40%',
                lg: '22%',
                xl: '20%',
              }}
              mt={{
                xxsm: '0rem',
                xsm: '0rem',
                md: '0rem',
                lg: '0rem',
              }}
            >
              <SelectField
                label="Divisão"
                options={divisionOptions}
                setValue={setValue}
                register={register('division')}
                validationName="division"
                onChange={(e: any) => onDivisionChange(e.target.value)}
              />
            </Div>{' '}
            <Div
              as="label"
              width={{
                xxsm: '80%',
                xsm: '80%',
                sm: '40%',
                md: '40%',
                lg: '22%',
                xl: '20%',
              }}
              mt={{
                xxsm: '0rem',
                xsm: '0rem',
                md: '0rem',
                lg: '0rem',
              }}
            >
              <SelectField
                label="Grupo"
                options={groupOptions}
                setValue={setValue}
                register={register('group')}
                validationName="group"
                disabled={disabledFields.group}
                onChange={(e: any) => onGroupChange(e.target.value)}
              />
            </Div>{' '}
            <Div
              as="label"
              width={{
                xxsm: '80%',
                xsm: '80%',
                sm: '40%',
                md: '40%',
                lg: '22%',
                xl: '20%',
              }}
              mt={{
                xxsm: '1.5rem',
                xsm: '1.5rem',
                md: '1rem',
                lg: '0rem',
              }}
            >
              <SelectField
                label="Atividade"
                options={activityOptions}
                setValue={setValue}
                register={register('activity')}
                validationName="activity"
                disabled={disabledFields.activity}
                onChange={(e: any) => onActivityChange(e.target.value)}
              />
            </Div>{' '}
            <Div
              as="label"
              width={{
                xxsm: '80%',
                xsm: '80%',
                sm: '40%',
                md: '40%',
                lg: '22%',
                xl: '20%',
              }}
              mt={{
                xxsm: '1.5rem',
                xsm: '1.5rem',
                md: '1rem',
                lg: '0rem',
              }}
            >
              <SelectField
                label="Tipologia da Licença"
                options={licenseTypeOptions}
                setValue={setValue}
                register={register('licenseType')}
                validationName="typology"
                disabled={disabledFields.licenseType}
              />
            </Div>
          </Flex>

          {isLoading && (
            <Flex mt="1.5rem" flexDirection="column" alignItems="center">
              <Text fontWeight="700" mb="0.5rem" textAlign="center">
                Um momento, os documentos necessários estão sendo carregados.
              </Text>
              <Load
                width="1.25rem"
                height="1.25rem"
                position="relative"
                border="2px solid black"
                borderRadius="50%"
                borderRightColor="transparent"
                borderBottomColor="transparent"
              />
            </Flex>
          )}

          {canDisplayRequiredFiles.current && (
            <>
              <Text
                mt="1.5rem"
                color="red-negative"
                fontWeight="500"
                fontSize="0.9rem"
                textAlign="center"
              >
                Cada arquivo só pode conter no máximo 15 megabytes.
              </Text>
              <Div
                mt="0.8rem"
                height="100%"
                overflowY="auto"
                px="1rem"
                className="scroll_table"
              >
                {requiredFiles.map((requiredFile, index) => (
                  <Grid
                    key={requiredFile.id}
                    gridTemplateColumns="repeat(3, 1fr)"
                    bg="dark-primary-100"
                    mb="1rem"
                    px={{
                      xxsm: '0',
                      xsm: '0',
                      sm: '0.5rem',
                    }}
                    borderRadius="0.5rem"
                  >
                    <Flex alignItems="center">
                      <Img
                        src={`${
                          requiredFile.fileUploaded
                            ? '/icons/green_circle_check_icon.svg'
                            : '/icons/file_rounded_blue_icon.svg'
                        }`}
                        width="1.5rem"
                        height="45px"
                      />
                      <Text
                        ml="0.5rem"
                        fontSize={{
                          xxsm: '0.6rem',
                          xsm: '0.9rem',
                          sm: '0.9rem',
                          md: '0.9rem',
                          lg: '0.9rem',
                          xl: '0.9rem',
                        }}
                      >
                        {requiredFile.name}
                      </Text>
                    </Flex>

                    <Div justifySelf="center">
                      {requiredFile.fileUploaded && (
                        <Text
                          display={{
                            xxsm: 'none',
                            xsm: 'none',
                            md: 'block',
                          }}
                          pt="0.8rem"
                          fontWeight="bolder"
                          fontSize={{
                            xxsm: '0.6rem',
                            xsm: '0.9rem',
                            sm: '0.9rem',
                            md: '0.9rem',
                            lg: '0.9rem',
                            xl: '0.9rem',
                          }}
                        >
                          {requiredFile.fileUploaded.name}
                        </Text>
                      )}
                    </Div>
                    <Flex
                      justifySelf="end"
                      alignItems="center"
                      cursor="pointer"
                      onClick={() => handleFileUpload(index)}
                    >
                      <Text
                        // display={{
                        //   xxsm: 'none',
                        //   xsm: 'none',
                        //   md: 'block',
                        // }}
                        mr="0.5rem"
                        fontWeight="bolder"
                        fontSize={{
                          xxsm: '0.5rem',
                          xsm: '0.9rem',
                          sm: '0.9rem',
                          md: '0.9rem',
                          lg: '0.9rem',
                          xl: '0.9rem',
                        }}
                      >
                        Clique aqui para realizar upload
                      </Text>
                      <Img
                        src="/icons/file_upload_icon.svg"
                        width="1.15rem"
                        height="23px"
                        cursor="pointer"
                      />
                    </Flex>
                  </Grid>
                ))}
              </Div>
            </>
          )}
        </Flex>

        <Flex
          mt="1rem"
          alignItems="center"
          justifyContent="center"
          flexWrap={{
            xxsm: 'wrap',
            xsm: 'wrap',
            sm: 'wrap',
            md: 'wrap',
            lg: 'nowrap',
            xl: 'nowrap',
          }}
        >
          <DefaultButton
            width={{
              xxsm: '10rem',
              xsm: '10rem',
              sm: '10rem',
              md: '10rem',
              lg: '15rem',
              xl: '15rem',
            }}
            height="2.5rem"
            mt="1rem"
            border="0px"
            borderRadius="2rem"
            letterSpacing="0.25rem"
            fontWeight="300"
            bg="dark-primary-100"
            cursor="pointer"
            fontSize="0.9rem"
            color="black"
            onClick={() => navigate(`/properties/${params.id}/licenses`)}
          >
            CANCELAR
          </DefaultButton>
          <DefaultButton
            width={{
              xxsm: '10rem',
              xsm: '10rem',
              sm: '10rem',
              md: '10rem',
              lg: '15rem',
              xl: '15rem',
            }}
            height="2.5rem"
            mt="1rem"
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              sm: '3rem',
              md: '3rem',
              lg: '3rem',
            }}
            border="0px"
            borderRadius="2rem"
            bg="blue-positive"
            letterSpacing="0.25rem"
            fontWeight="300"
            opacity={`${!canSubmitLicense ? '0.7' : '1'}`}
            cursor={`${!canSubmitLicense ? 'not-allowed' : 'pointer'}`}
            fontSize="0.9rem"
            color="white"
            disabled={!canSubmitLicense}
            onClick={handleSubmit}
          >
            SOLICITAR
          </DefaultButton>
        </Flex>
      </Flex>
    </>
  );
};

export default PropertyRegisterLicense;
