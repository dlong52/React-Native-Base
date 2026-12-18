import { AxiosRequestConfig } from "axios";

import { apiUrl } from "@/consts/apiUrl";
import { PromiseResponseBase, ResponseCommon } from "@/interfaces/common";
import httpService from "@/services/httpService";

import { GetUserInfoResponse, LoginResponse, RequestLogin } from "./interface";

class AuthService {
  login(body: RequestLogin): PromiseResponseBase<LoginResponse> {
    return httpService.post<ResponseCommon<LoginResponse>>(apiUrl.LOGIN, body);
  }

  getUserInfo(configs?: AxiosRequestConfig): PromiseResponseBase<GetUserInfoResponse> {
    return httpService.get<ResponseCommon<GetUserInfoResponse>>(
      apiUrl.USER_INFO,
      configs,
    );
  }
}

export default new AuthService();
