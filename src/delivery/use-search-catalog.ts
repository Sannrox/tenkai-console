import { useQuery } from "@tanstack/react-query";
import { ApiError, request } from "../api/http";
import { AdvisoryFeedStatus, ReleasePage, RuntimeRunnerList } from "../api/tenkai.gen";
import { collectReleasePages } from "./releases";
import type { SearchCatalog } from "./search";
import { useDelivery } from "./use-delivery";

/** Every published release, all pages; Search and the object pages share it. */
export const useReleaseCatalog = (token: string | undefined) =>
  useQuery({
    queryKey: ["releases", token],
    queryFn: () =>
      collectReleasePages((cursor) => {
        const query = cursor
          ? `v1/releases?limit=100&cursor=${encodeURIComponent(cursor)}`
          : "v1/releases?limit=100";
        return request(ReleasePage, query, { token });
      }),
    enabled: token !== undefined,
    retry: false,
  });

/** No list to search: the read failed and nothing older is held. 404 and 405 mean the server has no such list. */
const unread = (data: unknown, error: Error | null): boolean =>
  data === undefined &&
  error !== null &&
  !(error instanceof ApiError && (error.status === 404 || error.status === 405));

/**
 * The list catalogs Search and quick search already share with those screens,
 * and the names of those that could not be read, so results never look complete
 * without them.
 */
export const useSearchCatalog = (
  token: string | undefined,
): { catalog: SearchCatalog; missing: Array<keyof SearchCatalog> } => {
  const delivery = useDelivery(token);
  const enabled = token !== undefined;
  const releases = useReleaseCatalog(token);
  const runners = useQuery({
    queryKey: ["runners", token],
    queryFn: () => request(RuntimeRunnerList, "v1/runners", { token }),
    enabled,
    retry: false,
  });
  const feed = useQuery({
    queryKey: ["advisory-feed", token],
    queryFn: () => request(AdvisoryFeedStatus, "v1/advisory-feed", { token }),
    enabled,
    retry: false,
  });
  const products = [
    ...new Set((delivery.channels?.items ?? []).map((item) => item.product)),
  ].toSorted();
  const catalog = {
    environments: delivery.fleet?.environments ?? delivery.list ?? [],
    products,
    releases: (releases.data?.items ?? []).map((item) => ({
      product: item.product,
      version: item.version,
    })),
    runners: runners.data?.runners ?? [],
    findings: (feed.data?.matches ?? []).map((item) => ({
      advisory_id: item.advisory_id,
      release: item.release,
      component: item.component,
    })),
  };
  const failed: Record<keyof SearchCatalog, boolean> = {
    // Either route serves the names, so only both settled without data is a gap.
    environments:
      !delivery.loading &&
      (unread(delivery.fleet ?? delivery.list, delivery.fleetError) ||
        unread(delivery.fleet ?? delivery.list, delivery.listError)),
    products: unread(delivery.channels, delivery.channelsError),
    releases: unread(releases.data, releases.error),
    runners: unread(runners.data, runners.error),
    findings: unread(feed.data, feed.error),
  };
  const missing = (Object.keys(failed) as Array<keyof SearchCatalog>).filter(
    (name) => failed[name],
  );
  return { catalog, missing };
};
