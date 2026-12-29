// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';

/**
 * Operations for sending and managing messages
 */
export class SendCarousel extends APIResource {
  /**
   * Send a swipeable carousel of 2 to 20 HTTPS media URLs to either a single
   * recipient (`number`) or an iMessage group (`group_id` or `numbers`). 1:1
   * carousels require a V2/V3 Mac line. Group carousels require a V3 Mac line
   * (`v3-*`). For sending a single image, use `/api/send-message` or
   * `/api/send-group-message` with `media_url` instead.
   *
   * @example
   * ```ts
   * const response = await client.sendCarousel.send({
   *   from_number: '+19998887777',
   *   media_urls: [
   *     'https://example.com/image1.jpg',
   *     'https://example.com/image2.jpg',
   *     'https://example.com/image3.jpg',
   *   ],
   * });
   * ```
   */
  send(params: SendCarouselSendParams, options?: RequestOptions): APIPromise<SendCarouselSendResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/api/send-carousel', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }
}

export interface SendCarouselSendResponse {
  /**
   * Email of the account that sent the message
   */
  accountEmail?: string;

  /**
   * Sending phone number
   */
  from_number?: string;

  is_outbound?: boolean;

  /**
   * First media URL from the carousel
   */
  media_url?: string;

  /**
   * Unique identifier for tracking the message
   */
  message_handle?: string;

  message_type?: string;

  /**
   * Recipient phone number
   */
  number?: string;

  /**
   * Immediate parent of an iMessage inline reply. The target must belong to the same
   * account, conversation, and sending line. In a group, any of your lines that is a
   * member can also reply to a message another of your lines received or sent. Wait
   * until a message you sent has status `SENT` or `DELIVERED` before you reply to
   * it.
   */
  reply_to?: SendCarouselSendResponse.ReplyTo;

  status?: string;

  /**
   * Message that originated an iMessage inline-reply thread.
   */
  thread_originator?: SendCarouselSendResponse.ThreadOriginator;
}

export namespace SendCarouselSendResponse {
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

  /**
   * Message that originated an iMessage inline-reply thread.
   */
  export interface ThreadOriginator {
    /**
     * Public handle of the thread's root message
     */
    message_handle: string;

    /**
     * Opaque Apple thread-originator part descriptor
     */
    part?: string;
  }
}

export interface SendCarouselSendParams {
  /**
   * Body param: Your Sendblue phone number in E.164 format (Mac line for 1:1; V3 Mac
   * line for group carousels)
   */
  from_number: string;

  /**
   * Body param: Array of HTTPS image URLs to send as a carousel (2-20 items)
   */
  media_urls: Array<string>;

  /**
   * Body param: Optional caption; formatting ranges index this exact text.
   */
  content?: string;

  /**
   * Body param: Existing group ID for a group carousel (requires a V3 Mac line;
   * mutually exclusive with `number`)
   */
  group_id?: string;

  /**
   * Body param: Additional metadata to attach to the message
   */
  metadata?: unknown;

  /**
   * Body param: Recipient phone number in E.164 format for a 1:1 carousel (mutually
   * exclusive with `group_id`/`numbers`)
   */
  number?: string;

  /**
   * Body param: Array of recipient phone numbers in E.164 format for a group
   * carousel (requires a V3 Mac line; mutually exclusive with `number`)
   */
  numbers?: Array<string>;

  /**
   * Body param: Immediate parent of an iMessage inline reply. The target must belong
   * to the same account, conversation, and sending line. In a group, any of your
   * lines that is a member can also reply to a message another of your lines
   * received or sent. Wait until a message you sent has status `SENT` or `DELIVERED`
   * before you reply to it.
   */
  reply_to?: SendCarouselSendParams.ReplyTo;

  /**
   * Body param: Optional. Identifies the seat (user) sending the carousel so it is
   * attributed to a specific rep. Accepts either the seat UUID or the Firebase Auth
   * subject. When provided, `sender_email` is auto-populated on the message record
   * and webhook payloads. Returns 400 if the seat is not found.
   */
  seat_id?: string;

  /**
   * Body param: The iMessage expressive message style
   */
  send_style?:
    | 'celebration'
    | 'shooting_star'
    | 'fireworks'
    | 'lasers'
    | 'love'
    | 'confetti'
    | 'balloons'
    | 'spotlight'
    | 'echo'
    | 'invisible'
    | 'gentle'
    | 'loud'
    | 'slam';

  /**
   * Body param: Webhook URL that receives message status updates
   */
  status_callback?: string;

  /**
   * Body param: Optional additive native text styles indexed in UTF-16 code units of
   * the exact submitted content. Empty array retains the ordinary plain-text path.
   * Ranges cannot split surrogate pairs. Requires an updated V2 Mac worker/native
   * helper, macOS 15+ and an existing native iMessage path. Other transports, older
   * workers/hosts and AppleScript paths remain plain text; routing and fallback
   * policy do not change. Cannot be combined with app_card. Recipient rendering
   * requires compatible Apple Messages.
   */
  text_formatting?: Array<SendCarouselSendParams.TextFormatting>;

  /**
   * Header param: Account-scoped key for one intentional send. Repeat the same key
   * and JSON request to recover its original handle. Conflicting reuse returns 409.
   * Keys remain reserved, including after errors, uncertainty or message deletion.
   * Do not combine with sb_msg_uuid. A different key admits a distinct message even
   * with identical content.
   */
  'Idempotency-Key'?: string;
}

export namespace SendCarouselSendParams {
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

export declare namespace SendCarousel {
  export {
    type SendCarouselSendResponse as SendCarouselSendResponse,
    type SendCarouselSendParams as SendCarouselSendParams,
  };
}
