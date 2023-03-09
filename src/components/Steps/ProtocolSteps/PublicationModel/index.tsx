import React from 'react';
import Flex from 'components/styled/Containers/Flex';
import { Controller, useFormContext } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { formats, modules } from 'utils/editor';
import Div from 'components/styled/Containers/Div';
import { ITask } from 'types/Task';
import { ErrorMessage } from '@hookform/error-message';
import { ErrorText } from 'components/styled/Texts/ErrorText';
import { IStepsProps } from 'types/Stepper';

interface Props extends IStepsProps {
  task: ITask;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const PublicationModelStep = ({ task, isDisabled }: Props) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        <Div width="100%" mb="1.5rem">
          <Controller
            name="publicationModel.text"
            control={control}
            render={({ field: { onChange, value } }) => (
              <ReactQuill
                theme="snow"
                value={value}
                onChange={onChange}
                modules={modules}
                formats={formats}
                placeholder=""
                readOnly={isDisabled}
                style={{ cursor: isDisabled ? 'not-allowed' : 'initial' }}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="publicationModel.text"
            render={({ message }) => (
              <ErrorText color="red-negative">{message}</ErrorText>
            )}
          />
        </Div>
      </Flex>
    </>
  );
};

export { PublicationModelStep };
