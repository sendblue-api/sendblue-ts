// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

/**
 * Operations for looking up service availability for phone numbers
 */
export class Lookups extends APIResource {
  /**
   * Check iMessage and RCS reachability in one lookup. Both can be available.
   * A null result means that the check for that service was inconclusive.
   *
   * Supply from_number to check a specific dedicated line. Otherwise, Sendblue
   * uses your sole dedicated line or samples the fleet when there is no single
   * dedicated line. A selected line is never replaced by another on failure.
   * Automatic retries are disabled by default for this operation.
   */
  checkCapabilities(
    query: LookupCheckCapabilitiesParams,
    options?: RequestOptions,
  ): APIPromise<LookupCheckCapabilitiesResponse> {
    return this._client.get('/api/check-capabilities', {
      query,
      ...options,
      maxRetries: options?.maxRetries ?? 0,
    });
  }

  /**
   * Check RCS reachability from a specific dedicated line without sending a
   * message. Automatic retries are disabled by default for this operation.
   */
  checkRcsAvailability(
    query: LookupCheckRcsAvailabilityParams,
    options?: RequestOptions,
  ): APIPromise<LookupCheckRcsAvailabilityResponse> {
    return this._client.get('/api/check-rcs-availability', {
      query,
      ...options,
      maxRetries: options?.maxRetries ?? 0,
    });
  }

  /**
   * Check iMessage support for a phone number or email address. A successful result
   * does not guarantee delivery. For email addresses, SMS means iMessage was not
   * detected; it does not mean the address can receive SMS. The from_number query
   * parameter does not select a sending line for this endpoint. Email results
   * indicating no iMessage support are not cached. An inconclusive lookup returns a
   * retryable error. Limit retries and use backoff after an inconclusive response. A
   * lookup does not guarantee that upstream availability data was freshly refreshed.
   */
  lookupNumber(
    query: LookupLookupNumberParams,
    options?: RequestOptions,
  ): APIPromise<LookupLookupNumberResponse> {
    return this._client.get('/api/evaluate-service', { query, ...options });
  }
}

export interface LookupCheckCapabilitiesResponse {
  /** ISO 8601 timestamp of the lookup. */
  checked_at: string;

  /** Your dedicated line in E.164 format, or null for a fleet lookup. */
  from_number: string | null;

  /** Whether iMessage was reachable, or null if unknown. */
  imessage: boolean | null;

  /** The recipient phone number in E.164 format. */
  number: string;

  /** Whether RCS was reachable, or null if unknown. */
  rcs: boolean | null;
}

export interface LookupCheckRcsAvailabilityResponse {
  /** Whether RCS was reachable from this line at lookup time. */
  available: boolean;

  /** Your dedicated line in E.164 format. */
  from_number: string;

  /** The recipient phone number in E.164 format. */
  number: string;
}

export interface LookupLookupNumberResponse {
  /**
   * The normalized phone number or email address evaluated
   */
  number?: string;

  /**
   * Whether iMessage support was detected
   */
  service?: 'iMessage' | 'SMS';
}

export interface LookupCheckCapabilitiesParams {
  /** The recipient phone number in E.164 format. */
  number: string;

  /** Your dedicated Sendblue line in E.164 format. */
  from_number?: string;
}

export interface LookupCheckRcsAvailabilityParams {
  /** Your dedicated Sendblue line in E.164 format. */
  from_number: string;

  /** The recipient phone number in E.164 format. */
  number: string;
}

export interface LookupLookupNumberParams {
  /**
   * The phone number in E.164 format or email address to evaluate
   */
  number: string;
}

export declare namespace Lookups {
  export {
    type LookupCheckCapabilitiesResponse as LookupCheckCapabilitiesResponse,
    type LookupCheckRcsAvailabilityResponse as LookupCheckRcsAvailabilityResponse,
    type LookupLookupNumberResponse as LookupLookupNumberResponse,
    type LookupCheckCapabilitiesParams as LookupCheckCapabilitiesParams,
    type LookupCheckRcsAvailabilityParams as LookupCheckRcsAvailabilityParams,
    type LookupLookupNumberParams as LookupLookupNumberParams,
  };
}
