import { useQuery } from "@tanstack/react-query";
import { getMediaDetail } from "../services/mediaDetailService";

export const useMediaDetailQuery = (id) => {
  return useQuery({
    queryKey: ["media-detail", id],
    queryFn: () => getMediaDetail(id),
    enabled: !!id,
  });
};