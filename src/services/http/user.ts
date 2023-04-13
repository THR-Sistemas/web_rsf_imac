import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IOrganizationUnit } from 'types/OrganizationUnit';
import { IPaginate } from 'types/Pagination';
import User, { IRegisterUser, IUserOrganizationUnit } from 'types/User';

export interface IUserOrganizationalUnit {
  id: string;

  organization_unit: IOrganizationUnit;

  user: number;
}

export interface IUserPut {
  name?: string;
  username?: string;
  email?: string;
  identity_document?: string;
  ssp?: string;
  birth_date?: string;
  mobile_number?: string;
  is_superuser?: boolean;
  is_staff?: boolean;
  is_attendant?: boolean;
  is_collaborator?: boolean;
  is_active?: boolean;
}

export interface IGetAllUsersQuery {
  limit?: number;
  offset?: number;
  username?: string;
  institution?: string;
  organization?: string;
  ordering?: string;
  name?: string;
  is_active?: boolean | null;
}

export interface IGetAllOrganizationUnitsQuery {
  limit?: number;
  offset?: number;
  user_uuid: string;
}

export interface IRedefinePasswordBody {
  username: string;
  email?: string;
}

export interface IResetPasswordConfirmBody {
  new_password1: string;
  new_password2: string;
  uid: string;
  token: string;
}

export interface IChangePasswordBody {
  old_password: string;
  new_password1: string;
  new_password2: string;
}

export const getMyUser = async () => {
  const usersApi = getAxios();

  const response = await usersApi.get<any>(ENDPOINTS.myUser);

  return response.data;
};

export const getAllUsers = async (query: IGetAllUsersQuery) => {
  const usersApi = getAxios();

  const response = await usersApi.get<IPaginate<User>>(ENDPOINTS.users, {
    params: { ...query },
  });

  return response.data;
};

export const getUserById = async (id: string) => {
  const usersApi = getAxios();

  const response = await usersApi.get<User>(ENDPOINTS.getUserById(id));

  return response.data;
};

export const putUser = async (username: string, dataToChange: IUserPut) => {
  const usersApi = getAxios();

  const response = await usersApi.put<Partial<User>>(
    ENDPOINTS.putUser(username),
    dataToChange,
  );

  return response.data;
};

export const newUser = async (userBody: Partial<User>) => {
  const usersApi = getAxios();

  const response = await usersApi.post<Partial<User>>(
    ENDPOINTS.users,
    userBody,
  );

  return response.data;
};

export const registerUser = async (userBody: Partial<IRegisterUser>) => {
  const usersApi = getAxios();

  const response = await usersApi.post<Partial<IRegisterUser>>(
    ENDPOINTS.users,
    userBody,
  );

  return response.data;
};

export const putNewUser = async (
  username: string,
  dataToChange: Partial<IRegisterUser>,
) => {
  const usersApi = getAxios();

  const response = await usersApi.put<Partial<IRegisterUser>>(
    ENDPOINTS.putUser(username),
    dataToChange,
  );

  return response.data;
};

export const redefineUserPassword = async (userBody: IRedefinePasswordBody) => {
  const usersApi = getAxios();

  const response = await usersApi.post<IRedefinePasswordBody>(
    ENDPOINTS.redefineUserPassword,
    userBody,
  );

  return response.data;
};

export const resetPasswordConfirm = async (
  userBody: IResetPasswordConfirmBody,
) => {
  const usersApi = getAxios();

  const response = await usersApi.post<IResetPasswordConfirmBody>(
    ENDPOINTS.resetPasswordConfirm,
    userBody,
  );

  return response.data;
};

export const changePassword = async (userBody: IChangePasswordBody) => {
  const usersApi = getAxios();

  const response = await usersApi.post<IChangePasswordBody>(
    ENDPOINTS.changePassword,
    userBody,
  );

  return response.data;
};

export const getUserOrganizations = async (
  query: IGetAllOrganizationUnitsQuery,
) => {
  const organizationUnitApi = getAxios();

  const response = await organizationUnitApi.get<
    IPaginate<IUserOrganizationUnit[]>
  >(ENDPOINTS.userOrganizations, { params: { ...query } });

  return response.data;
};

export const getUserOrganizationById = async (organizationUnitId: string) => {
  const organizationUnitApi = getAxios();

  const response = await organizationUnitApi.get<IOrganizationUnit[]>(
    ENDPOINTS.userOrganizationsById(organizationUnitId),
  );

  return response.data;
};
