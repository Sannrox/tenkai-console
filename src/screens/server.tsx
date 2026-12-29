import { useQuery } from "@tanstack/react-query";
import { request } from "../api/http";
import {
  type CertificateEntry,
  EnvironmentListEntryArray,
  RuntimeRunnerList,
} from "../api/tenkai.gen";
import { useSession } from "../auth/session";
import {
  describeCertificate,
  environmentAuth,
  hubTransport,
  type HubTransport,
} from "../delivery/transport";
import { Button, Card } from "../ui/kit";
import { RefreshFailed, STATUS_TONE, td, th, useTrustPosture } from "../ui/posture";

/**
 * The 2026-10-28 pick B (#39): hub transport facts (TLS mode, whether runner
 * mTLS is required, the runner CA with its fingerprint), then one row per
 * environment with its runners by auth, bearer in warning. A top-level tab
 * of its own, now a Platform tab; `server-status.tsx` stays the unreachable-hub panel.
 */
export const Server = () => {
  const token = useSession((state) => state.session?.accessToken);
  const trust = useTrustPosture(token);
  // Same keys and requests as the Runners screen, so the cache is shared.
  const runners = useQuery({
    queryKey: ["runners", token],
    queryFn: () => request(RuntimeRunnerList, "v1/runners", { token }),
    enabled: token !== undefined,
    retry: false,
  });
  const environments = useQuery({
    queryKey: ["environments", token],
    queryFn: () => request(EnvironmentListEntryArray, "v1/environments", { token }),
    enabled: token !== undefined,
    retry: false,
  });
  // The table needs both lists: without the registry every count would read
  // zero, and without the environment list environments with no runner vanish.
  // Data a later refresh failed to replace stays, with a notice above.
  const pending =
    runners.data && environments.data
      ? undefined
      : (runners.error?.message ?? environments.error?.message ?? "Loading");
  const rows =
    runners.data && environments.data
      ? environmentAuth(
          runners.data.runners,
          environments.data.map((entry) => entry.name),
        )
      : [];
  const unknownAuth = rows.some((row) => row.unknown > 0);

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h1 className="m-0 text-lg font-semibold">Server</h1>
        <Button
          variant="ghost"
          className="ml-auto"
          onClick={() =>
            void Promise.all([trust.refetch(), runners.refetch(), environments.refetch()])
          }
        >
          Refresh
        </Button>
      </div>
      <RefreshFailed
        queries={[
          ["trust", trust],
          ["runners", runners],
          ["environments", environments],
        ]}
      />
      <Card className="mb-3 overflow-x-auto">
        {trust.data ? (
          <Facts transport={hubTransport(trust.data)} />
        ) : (
          <p className="m-0 px-3.5 py-2 text-xs text-muted">
            {trust.error ? trust.error.message : "Loading"}
          </p>
        )}
      </Card>
      <Card className="overflow-x-auto">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr>
              <th className={th}>Environment</th>
              <th className={th}>Runners</th>
              <th className={th}>mTLS</th>
              <th className={th}>Bearer</th>
              {unknownAuth && <th className={th}>Auth not reported</th>}
            </tr>
          </thead>
          <tbody>
            {pending !== undefined ? (
              <tr>
                <td className={`${td} border-b-0 text-muted`} colSpan={5}>
                  {pending}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.environment} className="[&:last-child>td]:border-b-0">
                  <td className={td}>{row.environment}</td>
                  <td className={`${td} ${row.runners === 0 ? "text-muted" : ""}`}>
                    {row.runners}
                  </td>
                  <td className={`${td} ${row.mtls === 0 ? "text-muted" : ""}`}>{row.mtls}</td>
                  <td className={`${td} ${row.bearer > 0 ? "text-warning" : "text-muted"}`}>
                    {row.bearer}
                  </td>
                  {unknownAuth && <td className={`${td} text-muted`}>{row.unknown}</td>}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Card>
    </>
  );
};

/** One line per certificate, coloured by its status. */
const Certificates = ({
  certificates,
  fingerprints = false,
}: {
  certificates: CertificateEntry[];
  fingerprints?: boolean;
}) =>
  certificates.map((certificate) => (
    <div
      // Subject and expiry tell certificates of one source apart.
      key={`${certificate.subject ?? ""}|${certificate.not_after ?? ""}|${certificate.error ?? ""}`}
      className={STATUS_TONE[certificate.status] ?? ""}
    >
      {describeCertificate(certificate)}
      {fingerprints && certificate.sha256_fingerprint && (
        <div className="font-mono text-[11px] text-muted select-all">
          SHA-256 {certificate.sha256_fingerprint}
        </div>
      )}
    </div>
  ));

const MTLS_TONE = { required: "", optional: "text-warning", unknown: "text-muted" } as const;

const Facts = ({ transport }: { transport: HubTransport }) => (
  <table className="w-full border-collapse text-xs">
    <tbody>
      <tr>
        <th className={th}>TLS</th>
        <td className={td}>
          <div>{transport.tls}</div>
          <Certificates certificates={transport.listener} />
        </td>
      </tr>
      <tr>
        <th className={th}>Runner mTLS</th>
        <td className={td}>
          <div className={MTLS_TONE[transport.mtls]}>
            {transport.mtls === "unknown" ? "not reported" : transport.mtls}
          </div>
          <Certificates certificates={transport.clientCa} />
        </td>
      </tr>
      <tr className="[&>*]:border-b-0">
        <th className={th}>Runner CA</th>
        <td className={td}>
          {transport.runnerCa.length > 0 ? (
            <Certificates certificates={transport.runnerCa} fingerprints />
          ) : (
            <span className="text-muted">none</span>
          )}
        </td>
      </tr>
    </tbody>
  </table>
);
