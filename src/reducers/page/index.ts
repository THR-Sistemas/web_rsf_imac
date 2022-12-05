export enum PageActionEnum {
  NEXT_PAGE = 'NEXT_PAGE',
  PREVIOUS_PAGE = 'PREVIOUS_PAGE',
}

export interface IPage {
  number: number;
  title: string;
  Component: any;
}

export interface IpageCustom extends IPage {
  validationsSchema?: any;
}

export interface IPageAction {
  type: PageActionEnum;
  payload: Array<IpageCustom>;
}

const reducer = (state: IpageCustom, action: IPageAction) => {
  const { type, payload } = action;

  switch (type) {
    case PageActionEnum.NEXT_PAGE: {
      const nextPage = payload.find((page) => {
        if (state.number >= page.number) return false;

        return true;
      });

      return nextPage ? { ...nextPage } : { ...state };
    }

    case PageActionEnum.PREVIOUS_PAGE: {
      const previousPage = [...payload].reverse().find((page) => {
        if (page.number >= state.number) return false;

        return true;
      });

      return previousPage ? { ...previousPage } : { ...state };
    }
  }
};

const initialState = (pages: Array<IpageCustom>) => {
  return pages[0];
};

export { reducer, initialState };
