import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Decoder } from "../api/decode";
import { ApiError, request } from "../api/http";
import { type DeliveryCapability, isRefused, type Scope, useSession } from "../auth/session";

export type Outcome = { tone: "ok" | "bad" | "unknown"; text: string };

/** Lost write: heading count slot says "outcome unknown"; Actions repeats this sentence. */
export const UNKNOWN_OUTCOME =
  "No answer from the server; the outcome is unknown until the next inspect.";

/**
 * What a failed management call means. A generic capability refusal is named
 * so the caller can see which grant was missing; any other server answer is
 * shown as sent. No answer at all, or a 2xx answer that does not decode,
 * leaves the outcome unknown.
 */
export const failure = (error: unknown, capability?: DeliveryCapability): Outcome => {
  if (!(error instanceof ApiError)) {
    return { tone: "unknown", text: UNKNOWN_OUTCOME };
  }
  const text =
    error.status === 403 && error.message === "insufficient delivery capability" && capability
      ? `missing ${capability} capability`
      : error.message;
  return { tone: "bad", text };
};

/**
 * Whether a refusal is about the credential rather than the request. Tenkai
 * also answers 403 to bad signatures, trust roots, and approvals, which a
 * corrected request can pass. These are its credential refusals; any other
 * 403 leaves the controls in place.
 */
export const refusesCredential = (error: unknown): boolean =>
  error instanceof ApiError &&
  error.status === 403 &&
  (error.message === "insufficient delivery capability" ||
    error.message === "invalid management credential" ||
    error.message.startsWith("environment-scoped credentials ") ||
    error.message.startsWith("runtime credentials "));

/**
 * A fresh identity for one click's request. `crypto.randomUUID` needs a
 * secure context, and the console may be served over plain http.
 */
export const newRequestId = (): string =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

/**
 * One management call, its answer checked by `decoder`, with its own request
 * identity, per confirmed click; the client never retries or defers
 * mutations (main.tsx). A credential refusal hides that capability's controls
 * for the session, and every settled call refreshes the environment, hold,
 * status, dependency, runtime, migration, runner, owner, delivery, promotion policy,
 * canary, recall, and history reads so the screen shows the server's state. History is reset, not invalidated, so extra
 * cursor pages are dropped instead of refetched against a shifted list.
 */
export const useManagementCall = <T>(
  decoder: Decoder<T>,
  token: string,
  scope: Scope,
  capability: DeliveryCapability,
  describe: (result: T) => string,
) => {
  const queryClient = useQueryClient();
  const allowed = useSession((state) => !isRefused(state.refused, scope, capability));
  const refuse = useSession((state) => state.refuse);
  const mutation = useMutation({
    mutationFn: (call: {
      path: string;
      body?: unknown;
      scope?: Scope;
      /** POST unless the route says otherwise (configuration uses PUT and DELETE). */
      method?: "POST" | "PUT" | "DELETE";
    }) =>
      request(decoder, call.path, {
        token,
        method: call.method ?? "POST",
        body: call.body,
        requestId: newRequestId(),
      }),
    onError: (error, call) => {
      if (refusesCredential(error)) {
        refuse(token, call.scope ?? scope, capability);
      }
    },
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["environments"] }),
        queryClient.invalidateQueries({ queryKey: ["fleet"] }),
        queryClient.invalidateQueries({ queryKey: ["channels"] }),
        // A publish adds to the catalog the product and release pages check.
        queryClient.invalidateQueries({ queryKey: ["releases"] }),
        queryClient.invalidateQueries({ queryKey: ["environment"] }),
        queryClient.invalidateQueries({ queryKey: ["status"] }),
        queryClient.invalidateQueries({ queryKey: ["hold"] }),
        queryClient.resetQueries({ queryKey: ["history"] }),
        queryClient.invalidateQueries({ queryKey: ["dependencies"] }),
        queryClient.invalidateQueries({ queryKey: ["runtime"] }),
        queryClient.invalidateQueries({ queryKey: ["migrations"] }),
        queryClient.invalidateQueries({ queryKey: ["migration"] }),
        queryClient.invalidateQueries({ queryKey: ["runners"] }),
        queryClient.invalidateQueries({ queryKey: ["backups"] }),
        // Backup age and state come from /healthz.
        queryClient.invalidateQueries({ queryKey: ["health"] }),
        queryClient.invalidateQueries({ queryKey: ["exports"] }),
        queryClient.invalidateQueries({ queryKey: ["exposures"] }),
        queryClient.invalidateQueries({ queryKey: ["advisory-feed"] }),
        queryClient.invalidateQueries({ queryKey: ["events"] }),
        queryClient.invalidateQueries({ queryKey: ["product-criticality"] }),
        queryClient.invalidateQueries({ queryKey: ["product-owners"] }),
        queryClient.invalidateQueries({ queryKey: ["webhook-deliveries"] }),
        queryClient.invalidateQueries({ queryKey: ["promotion-policy"] }),
        queryClient.invalidateQueries({ queryKey: ["canaries"] }),
        queryClient.invalidateQueries({ queryKey: ["debug-sessions"] }),
        queryClient.invalidateQueries({ queryKey: ["debug-elevations"] }),
        queryClient.invalidateQueries({ queryKey: ["recall"] }),
        queryClient.invalidateQueries({ queryKey: ["recall-ranges"] }),
      ]),
  });
  // By status, not data: some routes answer success with JSON `null`.
  const outcome: Outcome | undefined = mutation.isSuccess
    ? { tone: "ok", text: describe(mutation.data) }
    : mutation.error
      ? failure(mutation.error, capability)
      : undefined;
  return { ...mutation, allowed, outcome };
};
