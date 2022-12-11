import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Modal from 'components/Modal';
import FormSelect, { FormSelectOption } from 'components/Selects/FormSelect';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import Load from 'components/styled/Utils/Load';
import Toast from 'components/Toast';

interface RequiredFile {
  id: number;
  name: string;
  fileUploaded?: File;
}

const PropertyRegisterLicense = () => {
  const options = [
    { id: 1, label: 'Matheus' },
    { id: 2, label: 'Test2' },
    { id: 3, label: 'Test3' },
    { id: 4, label: 'Test4' },
    { id: 5, label: 'Test5' },
    { id: 6, label: 'Test6' },
    { id: 7, label: 'Test7' },
    { id: 8, label: 'Test8' },
    { id: 9, label: 'Test9' },
    { id: 10, label: 'Test10' },
    { id: 11, label: 'Test11' },
    { id: 12, label: 'Test12' },
    { id: 13, label: 'Test13' },
  ];

  const navigate = useNavigate();
  const params = useParams();

  const [division, setDivision] = useState<FormSelectOption | null>(null);
  const [group, setGroup] = useState<FormSelectOption | null>(null);
  const [activity, setActivity] = useState<FormSelectOption | null>(null);
  const [licenseType, setLicenseType] = useState<FormSelectOption | null>(null);
  const [requiredFiles, setRequiredFiles] = useState<Array<RequiredFile>>([]);

  const [showToast, setShowToast] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const canDisplayRequiredFiles = useRef<boolean>(false);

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

  const fetchFiles = () => {
    setIsLoading(true);

    try {
      setTimeout(() => {
        const files: Array<RequiredFile> = [
          { id: 1, name: 'Certidão de nascimento' },
          { id: 2, name: 'Certidão de obito' },
          { id: 3, name: 'Certidão de casamento' },
          { id: 4, name: 'RG' },
        ];

        setRequiredFiles(files);

        canDisplayRequiredFiles.current = true;
        setIsLoading(false);
      }, 3000);
    } catch (error) {}
  };

  useEffect(() => {
    if (!!division && !!group && !!activity && !!licenseType) {
      fetchFiles();
    }
  }, [division, group, activity, licenseType]);

  const handleSubmit = () => {
    try {
      //
      setShowModal(true);

      setTimeout(() => {
        setShowModal(false);

        navigate(`/properties/${params.id}/licenses`);
      }, 1900);
    } catch (error) {
      //
    }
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
          <Img src="/images/attention_icon.svg" width="100%" height="100%" />
        </Div>
        <Text px="0.5rem">O arquivo não pode ter mais de 15 megabytes.</Text>
      </Toast>

      <Modal show={showModal} width="566px" height="392px">
        <Flex
          width="100%"
          height="100%"
          pb="2rem"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Img src="/gifs/green_check.gif" width="20.5rem" height="15.6rem" />
          <Text fontSize="2rem" textAlign="center" fontWeight="900">
            Pedido de Licença enviado com sucesso!
          </Text>
        </Flex>
      </Modal>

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
          fontWeight="bolder"
          fontSize={{
            xsm: '1.5rem',
            md: '2rem',
          }}
        >
          Enquadramento da Atividade
        </Text>

        <Flex
          maxHeight={{
            xsm: '40rem',
            md: '35rem',
            lg: '25rem',
          }}
          width={{
            xsm: '90%',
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
              xsm: 'wrap',
              lg: 'nowrap',
            }}
          >
            <Div
              as="label"
              width={{
                md: '35%',
                lg: '22%',
                xl: 'auto',
              }}
            >
              <FormSelect
                label="Divisão"
                options={options}
                setValue={setDivision}
              />
            </Div>{' '}
            <Div
              as="label"
              width={{
                md: '35%',
                lg: '22%',
                xl: 'auto',
              }}
              mt={{
                xsm: '1.5rem',
                md: '0rem',
                lg: '0rem',
              }}
            >
              <FormSelect label="Grupo" options={options} setValue={setGroup} />
            </Div>{' '}
            <Div
              as="label"
              width={{
                md: '35%',
                lg: '22%',
                xl: 'auto',
              }}
              mt={{
                xsm: '1.5rem',
                md: '1rem',
                lg: '0rem',
              }}
            >
              <FormSelect
                label="Atividade"
                options={options}
                setValue={setActivity}
              />
            </Div>
            <Div
              as="label"
              width={{
                md: '35%',
                lg: '22%',
                xl: 'auto',
              }}
              mt={{
                xsm: '1.5rem',
                md: '1rem',
                lg: '0rem',
              }}
            >
              <FormSelect
                label="Tipologia da Licença"
                options={options}
                setValue={setLicenseType}
              />
            </Div>
          </Flex>

          {isLoading && (
            <Flex mt="1.5rem" flexDirection="column" alignItems="center">
              <Text fontWeight="bolder" mb="0.5rem" textAlign="center">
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
                fontWeight="bolder"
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
                    px="0.5rem"
                    borderRadius="0.5rem"
                  >
                    <Flex alignItems="center">
                      <Img
                        src={`${
                          requiredFile.fileUploaded
                            ? '/images/green_circle_check_icon.svg'
                            : '/images/file_rounded_blue_icon.svg'
                        }`}
                        width="35px"
                        height="45px"
                      />
                      <Text ml="0.5rem">{requiredFile.name}</Text>
                    </Flex>

                    <Div justifySelf="center">
                      {requiredFile.fileUploaded && (
                        <Text
                          display={{
                            xsm: 'none',
                            md: 'block',
                          }}
                          pt="0.8rem"
                          fontWeight="bolder"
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
                      <Text mr="0.5rem" fontWeight="bolder" fontSize="0.8rem">
                        Clique aqui para realizar upload
                      </Text>
                      <Img
                        src="/images/file_upload_icon.svg"
                        width="20px"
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
          mt="3rem"
          justifyContent="center"
          flexWrap={{
            xsm: 'wrap',
            md: 'nowrap',
          }}
        >
          <DefaultButton
            width="15rem"
            height="2.5rem"
            border="0px"
            borderRadius="1rem"
            bg="dark-primary-100"
            cursor="pointer"
            fontSize="1.3rem"
            color="white"
            onClick={() => navigate(`/properties/${params.id}/licenses`)}
          >
            CANCELAR
          </DefaultButton>
          <DefaultButton
            width="15rem"
            height="2.5rem"
            mt={{
              xms: '2rem',
              md: '0rem',
            }}
            ml={{
              xsm: '0rem',
              md: '3rem',
            }}
            border="0px"
            borderRadius="1rem"
            bg="green-primary-700"
            opacity={`${!canSubmitLicense ? '0.7' : '1'}`}
            cursor={`${!canSubmitLicense ? 'not-allowed' : 'pointer'}`}
            fontSize="1.3rem"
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
