import { DefaultTheme } from 'styled-components';

const theme: DefaultTheme = {
  breakpoints: {
    xsm: '22.5rem',
    sm: '40rem',
    md: '48rem',
    lg: '64rem',
    xl: '80rem',
    '2xl': '96rem',
  },
  colors: {
    'green-primary-900': '#006424',
    'green-primary-800': '#008438',
    'green-primary-700': '#019544',
    'green-primary-600': '#15a750',
    'green-primary-500': '#20b759',
    'green-primary-400': '#4dc272',
    'green-primary-300': '#71cd8c',
    'green-primary-200': '#9cdbad',
    'green-primary-100': '#c3e9cd',
    'green-primary-50': '#e6f6eb',

    'blue-secondary-900': '#1d4381',
    'blue-secondary-800': '#2960a1',
    'blue-secondary-700': '#3070b2',
    'blue-secondary-600': '#3981c4',
    'blue-secondary-500': '#418ed1',
    'blue-secondary-400': '#569ed7',
    'blue-secondary-300': '#6faedd',
    'blue-secondary-200': '#94c5e8',
    'blue-secondary-100': '#bcdbf1',
    'blue-secondary-50': '#e4f1f9',

    'dark-primary-900': '#353d49',
    'dark-primary-800': '#353d49',
    'dark-primary-700': '#444f5e',
    'dark-primary-600': '#556275',
    'dark-primary-500': '#627085',
    'dark-primary-400': '#798597',
    'dark-primary-300': '#909aaa',
    'dark-primary-200': '#afb7c2',
    'dark-primary-100': '#ced4db',
    'dark-primary-50': '#ecedf1',

    'green-complementary-900': '#897900',
    'green-complementary-700': '#b7b715',
    'green-complementary-500': '#d6df24',
    'green-complementary-300': '#ebf097',
    'green-complementary-50': '#fafbe6',
    'green-check': '#8CBE29',

    'yellow-complementary-900': '#fb7b00',
    'yellow-complementary-700': '#fdbf0f',
    'yellow-complementary-500': '#fed81a',
    'yellow-complementary-300': '#fff597',
    'yellow-complementary-50': '#fffde6',
    'yellow-attention': '#FDBF0F',

    'blue-positive': '#2791F3',

    'red-negative': '#FE2828',

    'gray-desable': '#CDD4D9',
  },
  fontSizes: {
    h1: 48,
    h2: 40,
    h3: 33,
    h4: 28,
    h5: 23,
    h6: 19,
    'sub-h': 16,
    body: 14,
  },
  fontWeight: {
    thin: 100,
    'extra-light': 200,
    light: 300,
    normal: 400,
    medium: 500,
    'semi-bold': 600,
    bold: 700,
    'extra-bold': 800,
  },
};

export default theme;
