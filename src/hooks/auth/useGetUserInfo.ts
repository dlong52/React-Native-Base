import { useQuery } from "@tanstack/react-query";

import { CommonFilters } from "@/interfaces/common";
import AuthService from "@/services/modules/auth";

const useGetUserInfo = ({
  key,
  filters,
  isTrigger,
}: {
  key?: string;
  filters?: CommonFilters;
  isTrigger: boolean;
}) =>
  useQuery({
    queryKey: ["useGetUserInfo", key, filters],
    queryFn: async () => {
      const response = await AuthService.getUserInfo();
      return response.data.data;
    },
    retry: false,
    enabled: isTrigger,
  });

export default useGetUserInfo;
