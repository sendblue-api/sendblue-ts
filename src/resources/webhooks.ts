// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as WebhooksAPI from './webhooks';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

/**
 * Operations for managing webhook subscriptions
 */
export class Webhooks extends APIResource {
  /**
   * Add new webhooks to the account. Webhooks are appended to existing ones.
   *
   * With a line-scoped temporary bearer token, only receive webhooks can be added.
   * String webhook URLs are automatically scoped to the token's phone numbers;
   * webhook objects must use `sendblue_numbers` within the token's allowed phone
   * numbers.
   */
  create(body: WebhookCreateParams, options?: RequestOptions): APIPromise<WebhookCreateResponse> {
    return this._client.post('/api/account/webhooks', { body, ...options });
  }

  /**
   * Without expectedRevision, replace all subscriptions including omitted types.
   * Self-service mode changes require an unrestricted live credential, the revision
   * from GET and a matching confirmedSigningMode. Leave the mode unchanged on edits.
   * Keep all intended subscriptions and signing keys, including any legacy account
   * secret returned by GET. Omitting a fallback key can leave destinations unsigned.
   * With expectedRevision, reject stale edits and retain unrecognized stored fields.
   * A Verify-only update preserves other subscriptions.
   */
  update(body: WebhookUpdateParams, options?: RequestOptions): APIPromise<WebhookUpdateResponse> {
    return this._client.put('/api/account/webhooks', { body, ...options });
  }

  /**
   * Get webhooks configured for the authenticated account.
   *
   * With a line-scoped temporary bearer token, this returns receive webhooks for the
   * token's phone numbers.
   */
  list(options?: RequestOptions): APIPromise<WebhookListResponse> {
    return this._client.get('/api/account/webhooks', options);
  }

  /**
   * Delete specific webhooks from the account.
   *
   * With a line-scoped temporary bearer token, this can only remove receive webhooks
   * for the token's phone numbers.
   */
  delete(body: WebhookDeleteParams, options?: RequestOptions): APIPromise<WebhookDeleteResponse> {
    return this._client.delete('/api/account/webhooks', { body, ...options });
  }
}

export interface WebhookConfiguration {
  /**
   * Webhook endpoint URL for receiving callbacks
   */
  url: string;

  /**
   * Secret for webhook signature verification
   */
  secret?: string;

  /**
   * Receive webhooks only. When present, only inbound messages received by these
   * Sendblue line numbers are delivered to this webhook.
   */
  sendblue_numbers?: Array<string>;
}

export interface WebhookCreateResponse {
  message?: string;

  rawBodySigningAvailable?: boolean;

  rawBodySigningSelfService?: boolean;

  status?: string;

  webhooks?: WebhookCreateResponse.Webhooks;
}

export namespace WebhookCreateResponse {
  export interface Webhooks {
    /**
     * Webhooks fired once per call when its recording and transcript are final
     * (deduplicate on call_id)
     */
    call_completed?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for call log events
     */
    call_log?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for contact created events
     */
    contact_created?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for durable contact-profile publication completion and failure events
     */
    contact_profile?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Signed confirmation that a deletion request's in-scope data was deleted and
     * verified. Every destination must be signed by a per-URL secret, globalSecret or
     * secret; a save that drops the account secret a destination relied on keeps that
     * destination signed with it. Deduplicate by event_id.
     */
    data_deletion_completed?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Signing fallback when a destination has no secret
     */
    globalSecret?: string;

    /**
     * Webhooks for inbound call events
     */
    inbound_call?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for line assigned events
     */
    line_assigned?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for line blocked events
     */
    line_blocked?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for outbound message status updates
     */
    outbound?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for inbound message events
     */
    receive?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for seat created events
     */
    seat_created?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Legacy account signing key used when neither the destination nor globalSecret
     * supplies a key. Preserve this value exactly on replacement.
     */
    secret?: string;

    /**
     * Account-wide signing format. Omission preserves the existing mode.
     */
    signingMode?: 'legacy' | 'raw_body_sha256';

    /**
     * Webhooks for typing indicator events
     */
    typing_indicator?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * One public HTTPS URL for Sendblue Verify events. The server issues the signing
     * secret for a new URL, keeps it for the same URL and ignores any caller-supplied
     * secret.
     */
    verify?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Opt in to voice_memo_transcription.completed and
     * voice_memo_transcription.unavailable. Deduplicate by event_id. Each notification
     * includes message_handle and voice_memo_transcription.
     */
    voice_memo_transcription?: Array<string | WebhooksAPI.WebhookConfiguration>;
  }
}

export interface WebhookUpdateResponse {
  message?: string;

  rawBodySigningAvailable?: boolean;

  rawBodySigningSelfService?: boolean;

  /**
   * Webhook revision after this update.
   */
  revision?: string;

  status?: string;

  webhooks?: WebhookUpdateResponse.Webhooks;
}

export namespace WebhookUpdateResponse {
  export interface Webhooks {
    /**
     * Webhooks fired once per call when its recording and transcript are final
     * (deduplicate on call_id)
     */
    call_completed?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for call log events
     */
    call_log?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for contact created events
     */
    contact_created?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for durable contact-profile publication completion and failure events
     */
    contact_profile?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Signed confirmation that a deletion request's in-scope data was deleted and
     * verified. Every destination must be signed by a per-URL secret, globalSecret or
     * secret; a save that drops the account secret a destination relied on keeps that
     * destination signed with it. Deduplicate by event_id.
     */
    data_deletion_completed?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Signing fallback when a destination has no secret
     */
    globalSecret?: string;

    /**
     * Webhooks for inbound call events
     */
    inbound_call?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for line assigned events
     */
    line_assigned?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for line blocked events
     */
    line_blocked?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for outbound message status updates
     */
    outbound?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for inbound message events
     */
    receive?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for seat created events
     */
    seat_created?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Legacy account signing key used when neither the destination nor globalSecret
     * supplies a key. Preserve this value exactly on replacement.
     */
    secret?: string;

    /**
     * Account-wide signing format. Omission preserves the existing mode.
     */
    signingMode?: 'legacy' | 'raw_body_sha256';

    /**
     * Webhooks for typing indicator events
     */
    typing_indicator?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * One public HTTPS URL for Sendblue Verify events. The server issues the signing
     * secret for a new URL, keeps it for the same URL and ignores any caller-supplied
     * secret.
     */
    verify?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Opt in to voice_memo_transcription.completed and
     * voice_memo_transcription.unavailable. Deduplicate by event_id. Each notification
     * includes message_handle and voice_memo_transcription.
     */
    voice_memo_transcription?: Array<string | WebhooksAPI.WebhookConfiguration>;
  }
}

export interface WebhookListResponse {
  /**
   * Whether the account has an existing staff enrollment for raw-body signing.
   */
  rawBodySigningAvailable?: boolean;

  /**
   * When true, a confirmed versioned PUT may change account-wide signing. Visibility
   * never changes the saved mode.
   */
  rawBodySigningSelfService?: boolean;

  /**
   * Opaque webhook revision for conditional PUT. Omitted for line-scoped
   * credentials.
   */
  revision?: string;

  status?: string;

  /**
   * Webhook types accepted by this API for the current credentials. Line-scoped
   * tokens only support receive.
   */
  supportedTypes?: Array<string>;

  webhooks?: WebhookListResponse.Webhooks;
}

export namespace WebhookListResponse {
  export interface Webhooks {
    /**
     * Webhooks fired once per call when its recording and transcript are final
     * (deduplicate on call_id)
     */
    call_completed?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for call log events
     */
    call_log?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for contact created events
     */
    contact_created?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for durable contact-profile publication completion and failure events
     */
    contact_profile?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Signed confirmation that a deletion request's in-scope data was deleted and
     * verified. Every destination must be signed by a per-URL secret, globalSecret or
     * secret; a save that drops the account secret a destination relied on keeps that
     * destination signed with it. Deduplicate by event_id.
     */
    data_deletion_completed?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Signing fallback when a destination has no secret
     */
    globalSecret?: string;

    /**
     * Webhooks for inbound call events
     */
    inbound_call?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for line assigned events
     */
    line_assigned?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for line blocked events
     */
    line_blocked?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for outbound message status updates
     */
    outbound?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for inbound message events
     */
    receive?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for seat created events
     */
    seat_created?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Legacy account signing key used when neither the destination nor globalSecret
     * supplies a key. Preserve this value exactly on replacement.
     */
    secret?: string;

    /**
     * Account-wide signing format. Omission preserves the existing mode.
     */
    signingMode?: 'legacy' | 'raw_body_sha256';

    /**
     * Webhooks for typing indicator events
     */
    typing_indicator?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * One public HTTPS URL for Sendblue Verify events. The server issues the signing
     * secret for a new URL, keeps it for the same URL and ignores any caller-supplied
     * secret.
     */
    verify?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Opt in to voice_memo_transcription.completed and
     * voice_memo_transcription.unavailable. Deduplicate by event_id. Each notification
     * includes message_handle and voice_memo_transcription.
     */
    voice_memo_transcription?: Array<string | WebhooksAPI.WebhookConfiguration>;
  }
}

export interface WebhookDeleteResponse {
  message?: string;

  status?: string;
}

export interface WebhookCreateParams {
  /**
   * Array of webhook URLs or webhook objects
   */
  webhooks: Array<string | WebhookConfiguration>;

  /**
   * Global secret for webhook signature verification
   */
  globalSecret?: string;

  /**
   * Type of webhook to add
   */
  type?:
    | 'receive'
    | 'line_blocked'
    | 'line_assigned'
    | 'outbound'
    | 'typing_indicator'
    | 'call_log'
    | 'call_completed'
    | 'inbound_call'
    | 'contact_profile'
    | 'voice_memo_transcription'
    | 'contact_created'
    | 'seat_created'
    | 'verify'
    | 'data_deletion_completed';
}

export interface WebhookUpdateParams {
  webhooks: WebhookUpdateParams.Webhooks;

  /**
   * For a deliberate self-service switch only. Requires expectedRevision and the
   * same webhooks.signingMode. New self-service raw activations require a global
   * signing key.
   */
  confirmedSigningMode?: 'legacy' | 'raw_body_sha256';

  /**
   * Optional webhook revision from GET. Omit for unconditional replacement.
   */
  expectedRevision?: string;
}

export namespace WebhookUpdateParams {
  export interface Webhooks {
    /**
     * Webhooks fired once per call when its recording and transcript are final
     * (deduplicate on call_id)
     */
    call_completed?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for call log events
     */
    call_log?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for contact created events
     */
    contact_created?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for durable contact-profile publication completion and failure events
     */
    contact_profile?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Signed confirmation that a deletion request's in-scope data was deleted and
     * verified. Every destination must be signed by a per-URL secret, globalSecret or
     * secret; a save that drops the account secret a destination relied on keeps that
     * destination signed with it. Deduplicate by event_id.
     */
    data_deletion_completed?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Signing fallback when a destination has no secret
     */
    globalSecret?: string;

    /**
     * Webhooks for inbound call events
     */
    inbound_call?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for line assigned events
     */
    line_assigned?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for line blocked events
     */
    line_blocked?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for outbound message status updates
     */
    outbound?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for inbound message events
     */
    receive?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Webhooks for seat created events
     */
    seat_created?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Legacy account signing key used when neither the destination nor globalSecret
     * supplies a key. Preserve this value exactly on replacement.
     */
    secret?: string;

    /**
     * Account-wide signing format. Omission preserves the existing mode.
     */
    signingMode?: 'legacy' | 'raw_body_sha256';

    /**
     * Webhooks for typing indicator events
     */
    typing_indicator?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * One public HTTPS URL for Sendblue Verify events. The server issues the signing
     * secret for a new URL, keeps it for the same URL and ignores any caller-supplied
     * secret.
     */
    verify?: Array<string | WebhooksAPI.WebhookConfiguration>;

    /**
     * Opt in to voice_memo_transcription.completed and
     * voice_memo_transcription.unavailable. Deduplicate by event_id. Each notification
     * includes message_handle and voice_memo_transcription.
     */
    voice_memo_transcription?: Array<string | WebhooksAPI.WebhookConfiguration>;
  }
}

export interface WebhookDeleteParams {
  /**
   * Array of webhook URLs to delete
   */
  webhooks: Array<string>;

  /**
   * Type of webhook to delete from
   */
  type?:
    | 'receive'
    | 'line_blocked'
    | 'line_assigned'
    | 'outbound'
    | 'typing_indicator'
    | 'call_log'
    | 'call_completed'
    | 'inbound_call'
    | 'contact_profile'
    | 'voice_memo_transcription'
    | 'contact_created'
    | 'seat_created'
    | 'verify'
    | 'data_deletion_completed';
}

export declare namespace Webhooks {
  export {
    type WebhookConfiguration as WebhookConfiguration,
    type WebhookCreateResponse as WebhookCreateResponse,
    type WebhookUpdateResponse as WebhookUpdateResponse,
    type WebhookListResponse as WebhookListResponse,
    type WebhookDeleteResponse as WebhookDeleteResponse,
    type WebhookCreateParams as WebhookCreateParams,
    type WebhookUpdateParams as WebhookUpdateParams,
    type WebhookDeleteParams as WebhookDeleteParams,
  };
}
