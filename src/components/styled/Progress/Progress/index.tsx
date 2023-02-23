import styled from 'styled-components';
import { BaseProgress } from '../base.styled';

const Progress = styled(BaseProgress)`
width: 100%;
&[value] {
    appearance: none;
    ::-webkit-progress-bar {
        background-color: #ECEDF1;
        border-radius: 30px;
    }
    ::-webkit-progress-value {
        border-radius: 30px;
    }
}
`;

export { Progress };
