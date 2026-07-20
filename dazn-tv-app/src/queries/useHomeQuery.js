import { useQuery } from "@tanstack/react-query";
import { getHomeData } from "../services/homeService";

export const useHomeQuery = () => {
  return useQuery({
    queryKey: ["home"],
    queryFn: getHomeData,
  });
};