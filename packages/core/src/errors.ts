export type CompatErrorCode = 'BROWSERSLIST' | 'INVALID_AST' | 'INVALID_OPTIONS' | 'NO_TARGETS' | 'TOO_DEEP';

/**
 * An expected, input-dependent error. Adapters may turn these into
 * file-level warnings instead of aborting the whole lint run.
 */
export class CompatError extends Error {
  readonly code: CompatErrorCode;

  constructor(code: CompatErrorCode, message: string, options?: ErrorOptions) {
    super(message, options);
    this.code = code;
    this.name = 'CompatError';
  }
}
