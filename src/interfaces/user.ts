export interface Profile {
  id: string;
  name: string;
  username: string;
  email: string;
  type?: string;
}

export interface UserInfo {
  id: string;
  username: string;
  firstname: string;
  lastname: string;
  phoneNumber: string;
  email: string;
  company: string;
  address: string;
  roles: string[];
  isFirstTimeLogin: boolean;
}
