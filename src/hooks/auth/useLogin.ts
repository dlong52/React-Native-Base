import { useMutation } from "@tanstack/react-query";

import AuthService from "@/services/modules/auth";

const useLogin = () =>
  useMutation({
    mutationFn: AuthService.login,
    retry: false,
  });

export default useLogin;
