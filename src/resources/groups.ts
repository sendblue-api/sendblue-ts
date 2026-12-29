// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as MessagesAPI from './messages/messages';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';

/**
 * Operations for group messaging (beta)
 */
export class Groups extends APIResource {
  /**
   * Add an external participant to, or remove one from, an existing iMessage group
   * chat (beta feature). Success is reported only after the change is verified on
   * the device: the group's persisted membership changed and Sendblue's participant
   * state matches it. Removal requires the group to have at least four total members
   * before the operation and does not require the group's creator. Only iMessage
   * groups are supported. An account may also add a different active dedicated
   * Sendblue line assigned to that same account. That addition requires an explicit
   * from_number; company-owned line removal and self-target operations remain
   * unsupported.
   *
   * @example
   * ```ts
   * const response = await client.groups.modify({
   *   group_id: 'group_123456',
   *   modify_type: 'add_recipient',
   *   number: '+19998887777',
   * });
   * ```
   */
  modify(body: GroupModifyParams, options?: RequestOptions): APIPromise<GroupModifyResponse> {
    return this._client.post('/api/modify-group', { body, ...options });
  }

  /**
   * Send a text, single-media, or carousel (`media_urls`) message to a group of
   * recipients. Provide at least one of `content`, `media_url`, or `media_urls`.
   *
   * @example
   * ```ts
   * const messageResponse = await client.groups.sendMessage({
   *   from_number: '+19998887777',
   * });
   * ```
   */
  sendMessage(
    params: GroupSendMessageParams,
    options?: RequestOptions,
  ): APIPromise<MessagesAPI.MessageResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/api/send-group-message', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }
}

export interface GroupPhoto {
  /**
   * Device-verified identifier of the current Apple group photo
   */
  photo_guid: string;

  /**
   * Direct URL for downloading the current photo; anyone with the exact URL can
   * download it while the image exists
   */
  url: string;
}

export interface GroupModifyResponse {
  error?: string | null;

  error_message?: string | null;

  group_id?: string;

  modify_type?: string;

  number?: string;

  status?: string;
}

export interface GroupModifyParams {
  /**
   * Group identifier
   */
  group_id: string;

  /**
   * Type of modification to perform
   */
  modify_type: 'add_recipient' | 'remove_recipient';

  /**
   * External participant to add or remove, in E.164 format (or an iMessage email
   * address). An account may also add a different active dedicated Sendblue line
   * currently assigned to that same account, with explicit from_number.
   * Company-owned line removal, shared lines, and adding the acting line itself are
   * not supported.
   */
  number: string;

  /**
   * The Sendblue line to act from. It must belong to the account and already be a
   * participant of the group. Free API accounts must provide it. It is also required
   * for every account-owned line addition. For external-participant changes, other
   * accounts may omit it only when exactly one account line participates in the
   * group. With no participating account line the request fails with
   * `line_not_registered`; with multiple lines it fails with
   * `ambiguous_sending_line`. No change is attempted in either case.
   */
  from_number?: string;
}

export interface GroupSendMessageParams {
  /**
   * Body param: **REQUIRED** - The phone number to send from. Must be one of your
   * registered Sendblue phone numbers in E.164 format. Without this parameter, the
   * message will fail to send.
   */
  from_number: string;

  /**
   * Body param: Message text content
   */
  content?: string;

  /**
   * Body param: Unique identifier for an existing group
   */
  group_id?: string;

  /**
   * Body param: URL of a single media file to send (mutually exclusive with
   * `media_urls`)
   */
  media_url?: string;

  /**
   * Body param: Array of 2–20 HTTPS media URLs to send as a single swipeable
   * iMessage group carousel (requires a V3 Mac line; mutually exclusive with
   * `media_url`)
   */
  media_urls?: Array<string>;

  /**
   * Body param: Array of recipient phone numbers in E.164 format
   */
  numbers?: Array<string>;

  /**
   * Body param: Immediate parent of an iMessage inline reply. The target must belong
   * to the same account, conversation, and sending line. In a group, any of your
   * lines that is a member can also reply to a message another of your lines
   * received or sent. Wait until a message you sent has status `SENT` or `DELIVERED`
   * before you reply to it.
   */
  reply_to?: GroupSendMessageParams.ReplyTo;

  /**
   * Body param: Optional. Identifies the seat (user) sending the group message so it
   * is attributed to a specific rep. Accepts either the seat UUID or the Firebase
   * Auth subject. When provided, `sender_email` is auto-populated on the message
   * record and webhook payloads. Returns 400 if the seat is not found.
   */
  seat_id?: string;

  /**
   * Body param: Optional additive native text styles indexed in UTF-16 code units of
   * the exact submitted content. Empty array retains the ordinary plain-text path.
   * Ranges cannot split surrogate pairs. Requires an updated V2 Mac worker/native
   * helper, macOS 15+ and an existing native iMessage path. Other transports, older
   * workers/hosts and AppleScript paths remain plain text; routing and fallback
   * policy do not change. Cannot be combined with app_card. Recipient rendering
   * requires compatible Apple Messages.
   */
  text_formatting?: Array<GroupSendMessageParams.TextFormatting>;

  /**
   * Header param: Account-scoped key for one intentional send. Repeat the same key
   * and JSON request to recover its original handle. Conflicting reuse returns 409.
   * Keys remain reserved, including after errors, uncertainty or message deletion.
   * Do not combine with sb_msg_uuid. A different key admits a distinct message even
   * with identical content.
   */
  'Idempotency-Key'?: string;
}

export namespace GroupSendMessageParams {
  /**
   * Immediate parent of an iMessage inline reply. The target must belong to the same
   * account, conversation, and sending line. In a group, any of your lines that is a
   * member can also reply to a message another of your lines received or sent. Wait
   * until a message you sent has status `SENT` or `DELIVERED` before you reply to
   * it.
   */
  export interface ReplyTo {
    /**
     * Public handle of the immediate parent message
     */
    message_handle: string;

    /**
     * Advanced override for a known part of a multipart target. Omit this in normal
     * reply requests and never guess it; requests default to 0. When replying to an
     * attachment represented by its own webhook, use that webhook's `message_handle`
     * and omit `part_index` so Sendblue can use the stored authoritative part.
     * Responses omit it when no authoritative immediate-parent part is available.
     */
    part_index?: number;
  }

  export interface TextFormatting {
    length: number;

    start: number;

    styles: Array<'bold' | 'italic' | 'underline' | 'strikethrough'>;
  }
}

export declare namespace Groups {
  export {
    type GroupPhoto as GroupPhoto,
    type GroupModifyResponse as GroupModifyResponse,
    type GroupModifyParams as GroupModifyParams,
    type GroupSendMessageParams as GroupSendMessageParams,
  };
}
