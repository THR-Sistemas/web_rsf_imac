import React, { useState } from 'react';
import Flex from 'components/styled/Containers/Flex';
import { Controller, useForm } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { formats, modules } from 'utils/editor';
import Div from 'components/styled/Containers/Div';
import { toast } from 'react-toastify';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import DefaultButton from 'components/Buttons/DefaultButton';

interface IForm {
  text: string;
}

const Feedback = () => {
  const { control, handleSubmit } = useForm<IForm>();
  const [file, setFile] = useState<File | null>(null);

  const onSubmit = (data: IForm) => {
    console.log(data);
  };

  return (
    <form
      action="post"
      onSubmit={handleSubmit(onSubmit)}
      style={{ height: '100%', width: '100%' }}
    >
      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        <Div width="100%" mb="1.5rem">
          <Controller
            name="text"
            control={control}
            render={({ field: { onChange, value } }) => (
              <ReactQuill
                theme="snow"
                value={value}
                onChange={onChange}
                modules={modules}
                formats={formats}
                placeholder=""
              />
            )}
          />
        </Div>

        <Flex
          mb="1.5rem"
          width="100%"
          maxWidth="39rem"
          height="80%"
          p="1rem"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          backgroundColor="#F0F0F0"
          borderRadius="0.625rem"
          border="2px dotted #ced4db"
          cursor="pointer"
          onClick={async () => {
            const tempInput = document.createElement('input');
            tempInput.type = 'file';
            tempInput.onchange = () => {
              if (!tempInput.files) {
                return;
              }

              const newFile = tempInput.files[0];
              setFile(newFile);

              if (newFile?.type !== 'application/pdf') {
                setFile(null);
                return toast.error('O arquivo deve ser um pdf');
              }
            };
            tempInput.click();
          }}
        >
          <Img
            src="/icons/file_upload_icon.svg"
            height="65px"
            width="65px"
            cursor="pointer"
          />
          {file ? (
            <Text
              mt="1rem"
              color="blue-positive"
              fontWeight="bolder"
              fontSize="1.2rem"
            >
              {file.name}
            </Text>
          ) : (
            <>
              <Text
                mt="1rem"
                color="blue-positive"
                fontWeight="bolder"
                fontSize="1.2rem"
              >
                Clique aqui
              </Text>
              <Text textAlign="center">
                ou arraste o arquivo do <br /> documento
              </Text>
            </>
          )}
        </Flex>

        <DefaultButton
          width="280px"
          height="2rem"
          backgroundColor="blue-positive"
          mb="1rem"
        >
          Gerar Parecer
        </DefaultButton>
      </Flex>
    </form>
  );
};

export { Feedback };
