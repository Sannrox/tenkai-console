import { type } from "arktype";

/**
 * Checks one response body. Any ArkType type is a decoder, and so is a parse
 * function that answers `undefined` for a body it does not accept: JSON
 * itself never yields `undefined`.
 */
export type Decoder<T> = (raw: unknown) => T | type.errors | undefined;

/**
 * A 2xx body that does not match its declared shape. `message` is safe to
 * show; `summary` names the mismatch and may quote server values.
 */
export class DecodeError extends Error {
  constructor(readonly summary: string) {
    super("Unexpected response");
  }
}

/** The body as `T`, or a `DecodeError`. */
export const decode = <T>(decoder: Decoder<T>, raw: unknown): T => {
  const value = decoder(raw);
  if (value instanceof type.errors) {
    throw new DecodeError(value.summary);
  }
  if (value === undefined) {
    throw new DecodeError("not the expected shape");
  }
  return value;
};

/**
 * A decoder generated from the vendored contract. `T` is generated from the
 * same schema, so the two cannot disagree. It checks what `T` claims:
 * undeclared fields pass, so a newer server may add some. `build` runs on
 * first use, so an unread shape costs nothing at startup; `node` lets other
 * generated decoders refer to this one.
 */
export const contract = <T>(
  build: () => unknown,
): Decoder<T> & { node: () => ReturnType<typeof type.raw> } => {
  let built: ReturnType<typeof type.raw> | undefined;
  const node = () => (built ??= type.raw(build()));
  return Object.assign((raw: unknown) => node()(raw) as T | type.errors, { node });
};
