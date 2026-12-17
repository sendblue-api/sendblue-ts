// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Look up teammates for message attribution. Enabled companies can create members and manage individual call forwarding.
 */
export class Seats extends APIResource {
  /**
   * Seat writes are disabled by default. Use the current live API keys for an
   * enabled company. Send an `Idempotency-Key` UUID. Save it with the request and
   * reuse it for retries. Create one member, optionally set their call forwarding
   * number, and choose whether to send an invitation email. The seat can exist even
   * if email delivery fails. Use the returned `seat_id` for later changes.
   *
   * @example
   * ```ts
   * const seat = await client.v2.seats.create({
   *   email: 'rep@example.com',
   *   'Idempotency-Key': '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * });
   * ```
   */
  create(params: SeatCreateParams, options?: RequestOptions): APIPromise<SeatCreateResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/api/v2/seats', {
      body,
      ...options,
      headers: buildHeaders([{ 'Idempotency-Key': idempotencyKey }, options?.headers]),
    });
  }

  /**
   * Retrieve a single seat by either its UUID or its Firebase Auth subject. Both
   * identifiers resolve to the same seat.
   *
   * @example
   * ```ts
   * const seat = await client.v2.seats.retrieve('seat_id');
   * ```
   */
  retrieve(seatID: string, options?: RequestOptions): APIPromise<SeatRetrieveResponse> {
    return this._client.get(path`/api/v2/seats/${seatID}`, options);
  }

  /**
   * Seat writes are disabled by default. Use the current live API keys for an
   * enabled company. Send an `Idempotency-Key` UUID. Save it with the request and
   * reuse it for retries. This changes the destination for calls routed to the
   * assigned teammate. It leaves the Sendblue line's fallback number and the
   * company's forwarding settings unchanged.
   *
   * @example
   * ```ts
   * const seat = await client.v2.seats.update(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   {
   *     forwarding_number: '+12125550124',
   *     'Idempotency-Key':
   *       '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   },
   * );
   * ```
   */
  update(seatID: string, params: SeatUpdateParams, options?: RequestOptions): APIPromise<SeatUpdateResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.patch(path`/api/v2/seats/${seatID}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Idempotency-Key': idempotencyKey }, options?.headers]),
    });
  }

  /**
   * Retrieve a list of seats (users) for the authenticated company. Use the returned
   * `seat_id` values when sending messages with the `seat_id` parameter to attribute
   * activity to a specific rep.
   *
   * @example
   * ```ts
   * const seats = await client.v2.seats.list();
   * ```
   */
  list(
    query: SeatListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SeatListResponse> {
    return this._client.get('/api/v2/seats', { query, ...options });
  }

  /**
   * Returns the number of seats for the authenticated company.
   *
   * @example
   * ```ts
   * const response = await client.v2.seats.count();
   * ```
   */
  count(
    query: SeatCountParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SeatCountResponse> {
    return this._client.get('/api/v2/seats/count', { query, ...options });
  }
}

export interface SeatCreateResponse {
  seat: SeatCreateResponse.Seat;

  status: 'OK';
}

export namespace SeatCreateResponse {
  export interface Seat {
    email: string;

    forwarding_number: string | null;

    /**
     * `sent` means the email provider accepted the invitation. `queued` means delivery
     * is pending. `skipped` means email was disabled. `failed` leaves the seat in
     * place. `unknown` means the seat exists but the invitation outcome could not be
     * confirmed. A retry with the same key does not send another invitation.
     */
    invitation_email_delivery: 'sent' | 'queued' | 'skipped' | 'failed' | 'unknown';

    seat_id: string;
  }
}

export interface SeatRetrieveResponse {
  seat?: SeatRetrieveResponse.Seat;

  status?: string;
}

export namespace SeatRetrieveResponse {
  export interface Seat {
    /**
     * Account name the seat belongs to
     */
    account?: string;

    /**
     * When the seat was created
     */
    created_at?: string;

    /**
     * Email address of the seat user
     */
    email?: string;

    /**
     * First name
     */
    first_name?: string | null;

    /**
     * Optional phone number used to forward calls
     */
    forwarding_number?: string | null;

    /**
     * Last name
     */
    last_name?: string | null;

    /**
     * Primary identifier for the seat. Pass this on the send endpoints' `seat_id`
     * parameter.
     */
    seat_id?: string;
  }
}

export interface SeatUpdateResponse {
  seat: SeatUpdateResponse.Seat;

  status: 'OK';
}

export namespace SeatUpdateResponse {
  export interface Seat {
    email: string | null;

    forwarding_number: string | null;

    seat_id: string;
  }
}

export type SeatListResponse = Array<SeatListResponse.SeatListResponseItem>;

export namespace SeatListResponse {
  export interface SeatListResponseItem {
    /**
     * Account name the seat belongs to
     */
    account?: string;

    /**
     * When the seat was created
     */
    created_at?: string;

    /**
     * Email address of the seat user
     */
    email?: string;

    /**
     * First name
     */
    first_name?: string | null;

    /**
     * Optional phone number used to forward calls
     */
    forwarding_number?: string | null;

    /**
     * Last name
     */
    last_name?: string | null;

    /**
     * Primary identifier for the seat. Pass this on the send endpoints' `seat_id`
     * parameter.
     */
    seat_id?: string;
  }
}

export interface SeatCountResponse {
  count?: number;
}

export interface SeatCreateParams {
  /**
   * Body param
   */
  email: string;

  /**
   * Header param: Generate a new UUID for each seat operation. To retry, reuse the
   * same key, path and body. Reusing a key for a different operation returns 409.
   */
  'Idempotency-Key': string;

  /**
   * Body param: Individual forwarding destination in E.164 format. Omit to leave it
   * unset.
   */
  forwarding_number?: string;

  /**
   * Body param
   */
  role?: 'member';

  /**
   * Body param: Set to false to create the seat without sending an invitation email.
   */
  send_invitation?: boolean;
}

export interface SeatUpdateParams {
  /**
   * Body param: Use E.164 format to set the destination or JSON null to clear it.
   */
  forwarding_number: string | null;

  /**
   * Header param: Generate a new UUID for each seat operation. To retry, reuse the
   * same key, path and body. Reusing a key for a different operation returns 409.
   */
  'Idempotency-Key': string;
}

export interface SeatListParams {
  /**
   * Optional exact-match filter on seat email
   */
  email?: string;

  /**
   * Maximum number of seats to return
   */
  limit?: number;

  /**
   * Number of seats to skip
   */
  offset?: number;
}

export interface SeatCountParams {
  /**
   * Optional exact-match filter on seat email
   */
  email?: string;
}

export declare namespace Seats {
  export {
    type SeatCreateResponse as SeatCreateResponse,
    type SeatRetrieveResponse as SeatRetrieveResponse,
    type SeatUpdateResponse as SeatUpdateResponse,
    type SeatListResponse as SeatListResponse,
    type SeatCountResponse as SeatCountResponse,
    type SeatCreateParams as SeatCreateParams,
    type SeatUpdateParams as SeatUpdateParams,
    type SeatListParams as SeatListParams,
    type SeatCountParams as SeatCountParams,
  };
}
