import React from 'react';
import Flex from 'components/styled/Containers/Flex';
import Div from 'components/styled/Containers/Div';
import { useForm, Controller } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { modules, formats } from 'utils/editor';

const Inspection = () => {
  const { control } = useForm();

  return (
    <Flex width="100%" height="100%" flexDirection="column" alignItems="center">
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
    </Flex>
  );
};

export { Inspection };
