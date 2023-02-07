import React, { useState } from 'react';
import Flex from '../../../../components/styled/Containers/Flex';
import Img from '../../../../components/styled/Images/Img';
import Text from '../../../../components/styled/Texts/Text';

const SpatialData = () => {
  const [file, setFile] = useState<File | null>(null);
  const [imageHeight, setImageHeight] = useState('30%');
  const [imageWidth, setImageWidth] = useState('40%');

  const changeWidth = () => {
    if (imageWidth === '75%') {
      setImageWidth('40%');
      setImageHeight('30%');
      return;
    }
    setImageWidth('75%');
    setImageHeight('80%');
  };

  return (
    <Flex width="100%" height="100%" flexDirection="column" alignItems="center">
      <Flex
        height="225px"
        width={{
          xxsm: '10rem',
          xsm: '18rem',
          md: '27.5rem',
        }}
        bg="white"
        borderRadius="0.75rem"
        justifyContent="center"
        alignItems="center"
        className="shadow_lg"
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
          };
          tempInput.click();
        }}
      >
        <Flex
          width="90%"
          height="80%"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          bg="dark-primary-50"
          borderRadius="0.625rem"
          border="2px dotted #ced4db"
          cursor="pointer"
        >
          <Img
            src="/images/file_upload_icon.svg"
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
      </Flex>
      {file && (
        <>
          <Flex
            as="label"
            mt={{
              xxsm: '1rem',
              xsm: '1rem',
              md: '0rem',
            }}
            ml={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '1rem',
            }}
            flexDirection="column"
            position="relative"
            top="4rem"
            right="8rem"
          >
            {/* <Input
              type="text"
              width="20rem"
              height="2.5rem"
              border="2px solid #DCDCDC"
              borderRadius="0.6rem"
              pl="1rem"
              fontSize="1rem"
              opacity="0.8"
            /> */}
          </Flex>
          <Flex
            width="100%"
            marginTop="2rem"
            position="relative"
            onClick={() => changeWidth()}
            maxWidth={977}
          >
            <Img
              src="/images/map_background.png"
              height="100%"
              width="100%"
              maxWidth={977}
            />
            <Img
              src="/images/map_desc.png"
              height={imageHeight}
              width={imageWidth}
              borderRadius="0.75rem"
              position="absolute"
              bottom="0"
              right="0"
            />
          </Flex>
        </>
      )}
    </Flex>
  );
};

export default SpatialData;
