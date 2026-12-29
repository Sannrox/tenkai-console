import { useQuery } from "@tanstack/react-query";
import { DecodeError, type Decoder } from "../api/decode";
import { ApiError, request } from "../api/http";
import {
  ChannelPage,
  DeliveryHoldView,
  EnvironmentInspectReport,
  EnvironmentListEntryArray,
  FleetStatusReport,
} from "../api/tenkai.gen";
import { collectChannelPages } from "./channels";
import { fetchDependencies } from "./dependencies";

const read = async <T>(
  decoder: Decoder<T>,
  path: string,
  token: string | undefined,
): Promise<T> => {
  try {
    return await request(decoder, path, { token });
  } catch (error) {
    if (error instanceof DecodeError) {
      throw error;
    }
    const status = error instanceof ApiError ? error.status : 0;
    const detail = error instanceof Error ? error.message : String(error);
    throw new ApiError(status, `${path}: ${detail}`);
  }
};

/**
 * Fleet tables from bulk routes: `v1/fleet/status`, the environment list, and
 * paginated `v1/channels`. Inspect is a separate hook for the selected row.
 */
export const useDelivery = (token: string | undefined) => {
  const enabled = token !== undefined;
  const fleet = useQuery({
    queryKey: ["fleet", token],
    queryFn: () => read(FleetStatusReport, "v1/fleet/status", token),
    enabled,
    retry: false,
  });
  const list = useQuery({
    queryKey: ["environments", token],
    queryFn: () => read(EnvironmentListEntryArray, "v1/environments", token),
    enabled,
    retry: false,
  });
  const channels = useQuery({
    queryKey: ["channels", token],
    queryFn: () =>
      collectChannelPages((cursor) => {
        const query = cursor
          ? `v1/channels?limit=100&cursor=${encodeURIComponent(cursor)}`
          : "v1/channels?limit=100";
        return read(ChannelPage, query, token);
      }),
    enabled,
    retry: false,
  });
  return {
    fleet: fleet.data,
    list: list.data,
    channels: channels.data,
    loading: fleet.isPending || list.isPending,
    channelsLoading: channels.isPending,
    error: fleet.error ?? list.error,
    fleetError: fleet.error,
    listError: list.error,
    channelsError: channels.error,
  };
};

/** Inspect one environment; used by the environments detail rail. */
export const useEnvironmentInspect = (token: string | undefined, name: string | undefined) =>
  useQuery({
    queryKey: ["environment", name, token],
    queryFn: () =>
      read(EnvironmentInspectReport, `v1/environments/${encodeURIComponent(name ?? "")}`, token),
    enabled: token !== undefined && Boolean(name),
    retry: false,
  });

/** Environment hold, failure threshold, and hold audit trail. */
export const useEnvironmentHold = (token: string | undefined, name: string | undefined) =>
  useQuery({
    queryKey: ["hold", name, token],
    queryFn: () =>
      read(DeliveryHoldView, `v1/environments/${encodeURIComponent(name ?? "")}/hold`, token),
    enabled: token !== undefined && Boolean(name),
    retry: false,
  });

/** Product graph and holds for the selected environment. */
export const useEnvironmentDependencies = (token: string | undefined, name: string | undefined) =>
  useQuery({
    queryKey: ["dependencies", name, token],
    queryFn: () => fetchDependencies(name ?? "", token ?? ""),
    enabled: token !== undefined && Boolean(name),
    retry: false,
  });

/**
 * Instance status: workload certificates and live health. Health turns
 * `unknown` on the server 60s after the last observation by default, so it is
 * reread every 30s rather than left showing an old healthy.
 */
export const useEnvironmentStatus = (token: string | undefined, name: string | undefined) =>
  useQuery({
    queryKey: ["status", name, token],
    queryFn: () =>
      import("./identity-status").then((mod) => mod.fetchStatus(name ?? "", token ?? "")),
    enabled: token !== undefined && Boolean(name),
    retry: false,
    staleTime: 30_000,
    refetchInterval: 30_000,
  });
