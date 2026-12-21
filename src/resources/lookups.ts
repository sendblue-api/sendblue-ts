// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

/**
 * Operations for looking up service availability for phone numbers
 */
export class Lookups extends APIResource {
  /**
   * Check both services on one eligible sending line without sending a message.
   * Supply from_number to use your dedicated line. A line-scoped temporary token
   * must specify a permitted line. Without from_number, the check uses your sole
   * dedicated line. For accounts with zero or multiple dedicated lines, Sendblue
   * samples an eligible fleet line and returns null for from_number. A selected line
   * is never replaced on failure. Each admitted request consumes one lookup. A null
   * service result means unknown. Neither a positive result nor the timestamp
   * guarantees delivery.
   */
  checkCapabilities(
    query: LookupCheckCapabilitiesParams,
    options?: RequestOptions,
  ): APIPromise<LookupCheckCapabilitiesResponse> {
    return this._client.get('/api/check-capabilities', { query, ...options });
  }

  /**
   * Ask the specified line whether the recipient is reachable over RCS. A negative
   * result returns false. A failed lookup leaves reachability unknown. Each admitted
   * request consumes one lookup. This check does not send a message or set the
   * service for a future send.
   */
  checkRcsAvailability(
    query: LookupCheckRcsAvailabilityParams,
    options?: RequestOptions,
  ): APIPromise<LookupCheckRcsAvailabilityResponse> {
    return this._client.get('/api/check-rcs-availability', { query, ...options });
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
  /**
   * Time the check completed.
   */
  checked_at: string;

  /**
   * Your dedicated line or null for a general fleet lookup.
   */
  from_number: string | null;

  /**
   * iMessage reachability or null if inconclusive.
   */
  imessage: boolean | null;

  /**
   * The recipient phone number.
   */
  number: string;

  /**
   * RCS reachability or null if inconclusive.
   */
  rcs: boolean | null;
}

export interface LookupCheckRcsAvailabilityResponse {
  /**
   * RCS reachability from this line at lookup time.
   */
  available: boolean;

  from_number: string;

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
  /**
   * Recipient phone number in E.164 format.
   */
  number: string;

  /**
   * Dedicated Sendblue number in E.164 format.
   */
  from_number?: string;
}

export interface LookupCheckRcsAvailabilityParams {
  /**
   * Dedicated Sendblue number in E.164 format.
   */
  from_number: string;

  /**
   * Recipient phone number in E.164 format.
   */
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
