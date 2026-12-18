import { Profile } from "@/interfaces/user";

export interface RequestLogin {
  username: string;
  password: string;
}

export interface LoginResponse {
  admin: Profile;
  access_token: string;
  token_type?: string;
  expires_in?: number;
}

export type GetUserInfoResponse = {
  data: Profile;
};
