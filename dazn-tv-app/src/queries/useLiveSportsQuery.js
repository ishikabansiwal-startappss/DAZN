import { useQuery } from "@tanstack/react-query";
import { getFixtures } from "../services/liveSportsService";

export const useLiveSportsQuery = () => {
  return useQuery({
    queryKey: ["fixtures"],

    queryFn: getFixtures,

    refetchInterval: 30000,

    staleTime: 20000,
  });
};