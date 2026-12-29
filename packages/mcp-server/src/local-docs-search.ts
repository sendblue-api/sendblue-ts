// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import MiniSearch from 'minisearch';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { getLogger } from './logger';

type PerLanguageData = {
  method?: string;
  example?: string;
};

type MethodEntry = {
  name: string;
  endpoint: string;
  httpMethod: string;
  summary: string;
  description: string;
  stainlessPath: string;
  qualified: string;
  params?: string[];
  response?: string;
  markdown?: string;
  perLanguage?: Record<string, PerLanguageData>;
};

type ProseChunk = {
  content: string;
  tag: string;
  sectionContext?: string;
  source?: string;
};

type MiniSearchDocument = {
  id: string;
  kind: 'http_method' | 'prose';
  name?: string;
  endpoint?: string;
  summary?: string;
  description?: string;
  qualified?: string;
  stainlessPath?: string;
  content?: string;
  sectionContext?: string;
  _original: Record<string, unknown>;
};

type SearchResult = {
  results: (string | Record<string, unknown>)[];
};

const EMBEDDED_METHODS: MethodEntry[] = [
  {
    name: 'list',
    endpoint: '/api/v2/messages',
    httpMethod: 'get',
    summary: 'Get messages',
    description:
      'Retrieve a list of messages for the authenticated account with comprehensive filtering capabilities.\nRate limited to 100 requests per 10 seconds per account.\n\n## Common Use Cases\n\n**Polling for inbound messages (no webhooks):**\n```\nGET /api/v2/messages?is_outbound=false&sendblue_number=+16292925296&order_by=createdAt&order_direction=desc&limit=50\n```\nTrack processed message IDs to avoid duplicates.\n\n**Get conversation with a specific contact:**\n```\nGET /api/v2/messages?number=+15551234567&order_by=createdAt&order_direction=desc\n```\n',
    stainlessPath: '(resource) messages > (method) list',
    qualified: 'client.messages.list',
    params: [
      'account_email?: string;',
      'created_at_gte?: string;',
      'created_at_lte?: string;',
      'from_number?: string;',
      'group_id?: string;',
      "is_outbound?: 'true' | 'false';",
      'limit?: number;',
      "message_type?: 'message' | 'group';",
      'number?: string;',
      'offset?: number;',
      "order_by?: 'createdAt' | 'updatedAt' | 'sentAt';",
      "order_direction?: 'asc' | 'desc';",
      'sendblue_number?: string;',
      'sent_at_gte?: string;',
      'sent_at_lte?: string;',
      "service?: 'iMessage' | 'SMS' | 'RCS';",
      'status?: string;',
      'to_number?: string;',
      'updated_at_gte?: string;',
      'updated_at_lte?: string;',
      'worker_id?: string;',
    ],
    response:
      "{ data?: { accountEmail?: string; content?: string; date_sent?: string; date_updated?: string; error_code?: number; error_detail?: string; error_key?: string; error_message?: string; error_reason?: string; from_number?: string; group_display_name?: string; group_id?: string; is_outbound?: boolean; is_reaction?: boolean; location?: object; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; opted_out?: boolean; participants?: string[]; plan?: string; processing?: object; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: object; seat_id?: string; send_style?: string; sendblue_number?: string; sender_email?: string; service?: 'iMessage' | 'SMS' | 'RCS'; status?: string; thread_originator?: object; to_number?: string; voice_memo_transcription?: object; was_downgraded?: boolean; }[]; pagination?: { hasMore?: boolean; limit?: number; offset?: number; total?: number; }; status?: string; }",
    markdown:
      "## list\n\n`client.messages.list(account_email?: string, created_at_gte?: string, created_at_lte?: string, from_number?: string, group_id?: string, is_outbound?: 'true' | 'false', limit?: number, message_type?: 'message' | 'group', number?: string, offset?: number, order_by?: 'createdAt' | 'updatedAt' | 'sentAt', order_direction?: 'asc' | 'desc', sendblue_number?: string, sent_at_gte?: string, sent_at_lte?: string, service?: 'iMessage' | 'SMS' | 'RCS', status?: string, to_number?: string, updated_at_gte?: string, updated_at_lte?: string, worker_id?: string): { data?: object[]; pagination?: object; status?: string; }`\n\n**get** `/api/v2/messages`\n\nRetrieve a list of messages for the authenticated account with comprehensive filtering capabilities.\nRate limited to 100 requests per 10 seconds per account.\n\n## Common Use Cases\n\n**Polling for inbound messages (no webhooks):**\n```\nGET /api/v2/messages?is_outbound=false&sendblue_number=+16292925296&order_by=createdAt&order_direction=desc&limit=50\n```\nTrack processed message IDs to avoid duplicates.\n\n**Get conversation with a specific contact:**\n```\nGET /api/v2/messages?number=+15551234567&order_by=createdAt&order_direction=desc\n```\n\n\n### Parameters\n\n- `account_email?: string`\n  Filter by account email\n\n- `created_at_gte?: string`\n  Filter messages created after this date (ISO 8601 format)\n\n- `created_at_lte?: string`\n  Filter messages created before this date (ISO 8601 format)\n\n- `from_number?: string`\n  Filter by sender phone number\n\n- `group_id?: string`\n  Filter by group ID\n\n- `is_outbound?: 'true' | 'false'`\n  Filter by message direction. Use `false` to get inbound messages (messages sent TO your Sendblue number).\n\n**To get inbound messages for polling:** Use `is_outbound=false` combined with `sendblue_number` or `to_number` set to your Sendblue phone number.\n\nNote: Do NOT use `message_type=inbound` - that parameter only accepts `message` or `group` values.\n\n\n- `limit?: number`\n  Maximum number of messages to return\n\n- `message_type?: 'message' | 'group'`\n  Filter by message type (1:1 vs group chat). Only accepts `message` or `group`.\n\n**Common mistake:** This is NOT for filtering inbound vs outbound messages. Use `is_outbound` parameter instead.\n\n\n- `number?: string`\n  Filter by any phone number (from or to)\n\n- `offset?: number`\n  Number of messages to skip, at most 1,000,000; a larger value is rejected with 400. To read deep history, narrow the range with `created_at_gte` / `created_at_lte` instead of paging deeper.\n\n- `order_by?: 'createdAt' | 'updatedAt' | 'sentAt'`\n  Field to order messages by\n\n- `order_direction?: 'asc' | 'desc'`\n  Sort order\n\n- `sendblue_number?: string`\n  Filter by Sendblue phone number\n\n- `sent_at_gte?: string`\n  Filter messages sent after this date (ISO 8601 format)\n\n- `sent_at_lte?: string`\n  Filter messages sent before this date (ISO 8601 format)\n\n- `service?: 'iMessage' | 'SMS' | 'RCS'`\n  Filter by service type\n\n- `status?: string`\n  Filter by message status\n\n- `to_number?: string`\n  Filter by recipient phone number\n\n- `updated_at_gte?: string`\n  Filter messages updated after this date (ISO 8601 format)\n\n- `updated_at_lte?: string`\n  Filter messages updated before this date (ISO 8601 format)\n\n- `worker_id?: string`\n  Filter by worker ID (Admin only)\n\n### Returns\n\n- `{ data?: { accountEmail?: string; content?: string; date_sent?: string; date_updated?: string; error_code?: number; error_detail?: string; error_key?: string; error_message?: string; error_reason?: string; from_number?: string; group_display_name?: string; group_id?: string; is_outbound?: boolean; is_reaction?: boolean; location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; opted_out?: boolean; participants?: string[]; plan?: string; processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: { message_handle: string; part_index?: number; }; seat_id?: string; send_style?: string; sendblue_number?: string; sender_email?: string; service?: 'iMessage' | 'SMS' | 'RCS'; status?: string; thread_originator?: { message_handle: string; part?: string; }; to_number?: string; voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }; was_downgraded?: boolean; }[]; pagination?: { hasMore?: boolean; limit?: number; offset?: number; total?: number; }; status?: string; }`\n\n  - `data?: { accountEmail?: string; content?: string; date_sent?: string; date_updated?: string; error_code?: number; error_detail?: string; error_key?: string; error_message?: string; error_reason?: string; from_number?: string; group_display_name?: string; group_id?: string; is_outbound?: boolean; is_reaction?: boolean; location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; opted_out?: boolean; participants?: string[]; plan?: string; processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: { message_handle: string; part_index?: number; }; seat_id?: string; send_style?: string; sendblue_number?: string; sender_email?: string; service?: 'iMessage' | 'SMS' | 'RCS'; status?: string; thread_originator?: { message_handle: string; part?: string; }; to_number?: string; voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }; was_downgraded?: boolean; }[]`\n  - `pagination?: { hasMore?: boolean; limit?: number; offset?: number; total?: number; }`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst messages = await client.messages.list();\n\nconsole.log(messages);\n```",
    perLanguage: {
      typescript: {
        method: 'client.messages.list',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst messages = await client.messages.list();\n\nconsole.log(messages.data);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/messages \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'messages.list',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nmessages = client.messages.list()\nprint(messages.data)',
      },
    },
  },
  {
    name: 'retrieve',
    endpoint: '/api/v2/messages/{message_id}',
    httpMethod: 'get',
    summary: 'Get a specific message',
    description: 'Retrieve details of a specific message by its ID',
    stainlessPath: '(resource) messages > (method) retrieve',
    qualified: 'client.messages.retrieve',
    params: ['message_id: string;'],
    response:
      "{ data?: { accountEmail?: string; content?: string; date_sent?: string; date_updated?: string; error_code?: number; error_detail?: string; error_key?: string; error_message?: string; error_reason?: string; from_number?: string; group_display_name?: string; group_id?: string; is_outbound?: boolean; is_reaction?: boolean; location?: object; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; opted_out?: boolean; participants?: string[]; plan?: string; processing?: object; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: object; seat_id?: string; send_style?: string; sendblue_number?: string; sender_email?: string; service?: 'iMessage' | 'SMS' | 'RCS'; status?: string; thread_originator?: object; to_number?: string; voice_memo_transcription?: object; was_downgraded?: boolean; }; status?: string; }",
    markdown:
      "## retrieve\n\n`client.messages.retrieve(message_id: string): { data?: object; status?: string; }`\n\n**get** `/api/v2/messages/{message_id}`\n\nRetrieve details of a specific message by its ID\n\n### Parameters\n\n- `message_id: string`\n\n### Returns\n\n- `{ data?: { accountEmail?: string; content?: string; date_sent?: string; date_updated?: string; error_code?: number; error_detail?: string; error_key?: string; error_message?: string; error_reason?: string; from_number?: string; group_display_name?: string; group_id?: string; is_outbound?: boolean; is_reaction?: boolean; location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; opted_out?: boolean; participants?: string[]; plan?: string; processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: { message_handle: string; part_index?: number; }; seat_id?: string; send_style?: string; sendblue_number?: string; sender_email?: string; service?: 'iMessage' | 'SMS' | 'RCS'; status?: string; thread_originator?: { message_handle: string; part?: string; }; to_number?: string; voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }; was_downgraded?: boolean; }; status?: string; }`\n\n  - `data?: { accountEmail?: string; content?: string; date_sent?: string; date_updated?: string; error_code?: number; error_detail?: string; error_key?: string; error_message?: string; error_reason?: string; from_number?: string; group_display_name?: string; group_id?: string; is_outbound?: boolean; is_reaction?: boolean; location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; opted_out?: boolean; participants?: string[]; plan?: string; processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: { message_handle: string; part_index?: number; }; seat_id?: string; send_style?: string; sendblue_number?: string; sender_email?: string; service?: 'iMessage' | 'SMS' | 'RCS'; status?: string; thread_originator?: { message_handle: string; part?: string; }; to_number?: string; voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }; was_downgraded?: boolean; }`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst message = await client.messages.retrieve('msg_abc123def456');\n\nconsole.log(message);\n```",
    perLanguage: {
      typescript: {
        method: 'client.messages.retrieve',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst message = await client.messages.retrieve('msg_abc123def456');\n\nconsole.log(message.data);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/messages/$MESSAGE_ID \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'messages.retrieve',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nmessage = client.messages.retrieve(\n    "msg_abc123def456",\n)\nprint(message.data)',
      },
    },
  },
  {
    name: 'send',
    endpoint: '/api/send-message',
    httpMethod: 'post',
    summary: 'Send a message',
    description:
      'Send an iMessage, SMS, MMS, or Sendblue App Card to a single recipient.\nFor enabled dedicated and enterprise accounts, omit from_number on ordinary direct sends\nto preserve an eligible known-contact line or choose an account-owned online\nline with effective hourly and daily new-contact capacity. An account admin\nenables Automatic API line selection in the dashboard API settings (Settings > API keys\nin the Beta Dashboard, or Settings > API Settings in the legacy dashboard).\nBoth dashboards control the same account-wide setting, which defaults off; other accounts\nkeep their existing omitted-sender routing.\nAn eligible saved conversation line stays selected during temporary outages\nwhile the contact is still known on that line. Expired offline routes are excluded.\nRetained replacement lines can only continue contacts known on that same line.\nExplicit senders\nremain authoritative. Other sending rules still apply. The accepted response\nidentifies the selected line in from_number and sendblue_number. If all\neligible lines reach a new-contact cap, the response is HTTP 400 with\nstatus ERROR, body error_code 429, and error_key LINE_HOURLY_LIMIT_REACHED\nor LINE_DAILY_LIMIT_REACHED. HTTP 429 is reserved for request-rate limiting.\n',
    stainlessPath: '(resource) messages > (method) send',
    qualified: 'client.messages.send',
    params: [
      'number: string;',
      'app_card?: { appName: string; extensionBundleId: string; layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }; teamId: string; url: string; appStoreId?: number; fallbackText?: string; interactive?: boolean; sessionIdentifier?: string; updateMessageHandle?: string; };',
      'content?: string;',
      'from_number?: string;',
      'media_url?: string;',
      'pre_reply_override?: boolean;',
      'reply_to?: { message_handle: string; part_index?: number; };',
      'seat_id?: string;',
      'send_style?: string;',
      'status_callback?: string;',
      "text_formatting?: { length: number; start: number; styles: 'bold' | 'italic' | 'underline' | 'strikethrough'[]; }[];",
      'Idempotency-Key?: string;',
    ],
    response:
      "{ account_email?: string; app_card?: object | object; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: object; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: object; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: object; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: object; voice_memo_transcription?: object; }",
    markdown:
      "## send\n\n`client.messages.send(number: string, app_card?: { appName: string; extensionBundleId: string; layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }; teamId: string; url: string; appStoreId?: number; fallbackText?: string; interactive?: boolean; sessionIdentifier?: string; updateMessageHandle?: string; }, content?: string, from_number?: string, media_url?: string, pre_reply_override?: boolean, reply_to?: { message_handle: string; part_index?: number; }, seat_id?: string, send_style?: string, status_callback?: string, text_formatting?: { length: number; start: number; styles: 'bold' | 'italic' | 'underline' | 'strikethrough'[]; }[], Idempotency-Key?: string): { account_email?: string; app_card?: object | object; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: object; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: object; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: object; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: object; voice_memo_transcription?: object; }`\n\n**post** `/api/send-message`\n\nSend an iMessage, SMS, MMS, or Sendblue App Card to a single recipient.\nFor enabled dedicated and enterprise accounts, omit from_number on ordinary direct sends\nto preserve an eligible known-contact line or choose an account-owned online\nline with effective hourly and daily new-contact capacity. An account admin\nenables Automatic API line selection in the dashboard API settings (Settings > API keys\nin the Beta Dashboard, or Settings > API Settings in the legacy dashboard).\nBoth dashboards control the same account-wide setting, which defaults off; other accounts\nkeep their existing omitted-sender routing.\nAn eligible saved conversation line stays selected during temporary outages\nwhile the contact is still known on that line. Expired offline routes are excluded.\nRetained replacement lines can only continue contacts known on that same line.\nExplicit senders\nremain authoritative. Other sending rules still apply. The accepted response\nidentifies the selected line in from_number and sendblue_number. If all\neligible lines reach a new-contact cap, the response is HTTP 400 with\nstatus ERROR, body error_code 429, and error_key LINE_HOURLY_LIMIT_REACHED\nor LINE_DAILY_LIMIT_REACHED. HTTP 429 is reserved for request-rate limiting.\n\n\n### Parameters\n\n- `number: string`\n  Recipient phone number in E.164 format\n\n- `app_card?: { appName: string; extensionBundleId: string; layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }; teamId: string; url: string; appStoreId?: number; fallbackText?: string; interactive?: boolean; sessionIdentifier?: string; updateMessageHandle?: string; }`\n  A Sendblue App Card rendered with Apple's Messages framework. App Cards require a V2 Mac line and an\niMessage-capable recipient; they never fall back to SMS. The URL is delivered to the\nidentified Messages extension when the recipient taps the card. An initial App Card may include\n`reply_to` to create an inline reply. Later state changes use the update endpoint, which sends a new\nApple message in the same App Card session. The feature is unavailable on the free plan.\n\n  - `appName: string`\n  - `extensionBundleId: string`\n  - `layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }`\n    Visible card fields mirroring Apple's MSMessageTemplateLayout.\n  - `teamId: string`\n  - `url: string`\n    URL delivered to the iMessage extension on tap. HTTPS URLs are limited to\n2048 characters; data URLs carrying inline app state are limited to 16384.\n\n  - `appStoreId?: number`\n    Optional numeric App Store ID for recipients without the extension.\n  - `fallbackText?: string`\n    Fallback text for notifications and surfaces that cannot render the card.\n  - `interactive?: boolean`\n    Use Apple's live layout when the extension is installed; false always sends the static template layout.\n  - `sessionIdentifier?: string`\n    Optional caller-supplied App Card session UUID. Generated automatically when omitted.\n  - `updateMessageHandle?: string`\n    Original message handle for an App Card continuation returned by the update endpoint.\n\n- `content?: string`\n  Message text content. Optional when `media_url` or `app_card` is provided.\n\n- `from_number?: string`\n  Your registered Sendblue phone number in E.164 format.\nOptional on dedicated and enterprise ordinary direct sends; automatic\ncapacity-aware selection requires account enablement.\nRequired on free shared-line plans. Provide a sender for App Cards and inline replies;\nthose requests do not use automatic capacity-aware selection.\n\n\n- `media_url?: string`\n  URL of media file to send (images, videos, etc.)\n\n- `pre_reply_override?: boolean`\n  Let one otherwise-blocked message through to a contact who has not replied yet,\nonce per contact per line per day. Must be the boolean `true`.\n\n\n- `reply_to?: { message_handle: string; part_index?: number; }`\n  Optional inline-reply target. This may be combined with `app_card`;\nthe resulting App Card is sent as an inline reply to the target.\n\n  - `message_handle: string`\n    Public handle of the immediate parent message\n  - `part_index?: number`\n    Advanced override for a known part of a multipart target. Omit this in normal\nreply requests and never guess it; requests default to 0. When replying to an\nattachment represented by its own webhook, use that webhook's `message_handle`\nand omit `part_index` so Sendblue can use the stored authoritative part.\nResponses omit it when no authoritative immediate-parent part is available.\n\n\n- `seat_id?: string`\n  Optional. Identifies the seat (user) sending the message so the message\nis attributed to a specific rep. Accepts either the seat UUID or the\nFirebase Auth subject. When provided, `sender_email` is auto-populated\non the message record and webhook payloads. Returns 400 if the seat is\nnot found.\n\n\n- `send_style?: string`\n  The iMessage expressive message style\n\n- `status_callback?: string`\n  Webhook URL that receives message status updates\n\n- `text_formatting?: { length: number; start: number; styles: 'bold' | 'italic' | 'underline' | 'strikethrough'[]; }[]`\n  Optional additive native text styles indexed in UTF-16 code units of the exact submitted content.\nEmpty array retains the ordinary plain-text path. Ranges cannot split surrogate pairs.\nRequires an updated V2 Mac worker/native helper, macOS 15+ and an existing native iMessage path.\nOther transports, older workers/hosts and AppleScript paths remain plain text; routing and fallback policy do not change.\nCannot be combined with app_card. Recipient rendering requires compatible Apple Messages.\n\n\n- `Idempotency-Key?: string`\n\n### Returns\n\n- `{ account_email?: string; app_card?: { appName: string; extensionBundleId: string; layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }; teamId: string; url: string; appStoreId?: number; fallbackText?: string; interactive?: boolean; sessionIdentifier?: string; updateMessageHandle?: string; } | { balloonBundleId: string; extensionBundleId: string; revision: number; sessionIdentifier: string; teamId: string; url: string; }; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: { message_handle: string; part_index?: number; }; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: { message_handle: string; part?: string; }; voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }; }`\n\n  - `account_email?: string`\n  - `app_card?: { appName: string; extensionBundleId: string; layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }; teamId: string; url: string; appStoreId?: number; fallbackText?: string; interactive?: boolean; sessionIdentifier?: string; updateMessageHandle?: string; } | { balloonBundleId: string; extensionBundleId: string; revision: number; sessionIdentifier: string; teamId: string; url: string; }`\n  - `content?: string`\n  - `date_created?: string`\n  - `date_updated?: string`\n  - `error_code?: number`\n  - `error_key?: string`\n  - `error_message?: string`\n  - `from_number?: string`\n  - `is_outbound?: boolean`\n  - `is_reaction?: boolean`\n  - `location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }`\n  - `media_url?: string`\n  - `message_handle?: string`\n  - `message_type?: 'message' | 'group' | 'location'`\n  - `number?: string`\n  - `processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }`\n  - `reaction_removed?: boolean`\n  - `reaction_target_guid?: string`\n  - `reaction_target_message_handle?: string`\n  - `reaction_target_part?: number`\n  - `reaction_type?: string`\n  - `reply_to?: { message_handle: string; part_index?: number; }`\n  - `seat_id?: string`\n  - `send_style?: string`\n  - `sender_email?: string`\n  - `status?: string`\n  - `thread_originator?: { message_handle: string; part?: string; }`\n  - `voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst messageResponse = await client.messages.send({ number: '+19998887777' });\n\nconsole.log(messageResponse);\n```",
    perLanguage: {
      typescript: {
        method: 'client.messages.send',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst messageResponse = await client.messages.send({ number: '+19998887777' });\n\nconsole.log(messageResponse.reaction_target_guid);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/send-message \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "number": "+19998887777",\n          "content": "Hello, World!",\n          "from_number": "+19998887777",\n          "media_url": "https://example.com/image.jpg",\n          "pre_reply_override": true,\n          "seat_id": "550e8400-e29b-41d4-a716-446655440000",\n          "send_style": "celebration",\n          "status_callback": "https://example.com/webhook"\n        }\'',
      },
      python: {
        method: 'messages.send',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nmessage_response = client.messages.send(\n    number="+19998887777",\n)\nprint(message_response.reaction_target_guid)',
      },
    },
  },
  {
    name: 'get_status',
    endpoint: '/api/status',
    httpMethod: 'get',
    summary: 'Get message status',
    description:
      'Retrieve the current status of a message using its message handle. Useful for resolving pending message statuses and avoiding duplicate messages.\n',
    stainlessPath: '(resource) messages > (method) get_status',
    qualified: 'client.messages.getStatus',
    params: ['handle: string;'],
    response:
      "{ account_email?: string; app_card?: object | object; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: object; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: object; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: object; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: object; voice_memo_transcription?: object; }",
    markdown:
      "## get_status\n\n`client.messages.getStatus(handle: string): { account_email?: string; app_card?: object | object; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: object; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: object; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: object; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: object; voice_memo_transcription?: object; }`\n\n**get** `/api/status`\n\nRetrieve the current status of a message using its message handle. Useful for resolving pending message statuses and avoiding duplicate messages.\n\n\n### Parameters\n\n- `handle: string`\n  The message handle of the message you want to check status for\n\n### Returns\n\n- `{ account_email?: string; app_card?: { appName: string; extensionBundleId: string; layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }; teamId: string; url: string; appStoreId?: number; fallbackText?: string; interactive?: boolean; sessionIdentifier?: string; updateMessageHandle?: string; } | { balloonBundleId: string; extensionBundleId: string; revision: number; sessionIdentifier: string; teamId: string; url: string; }; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: { message_handle: string; part_index?: number; }; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: { message_handle: string; part?: string; }; voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }; }`\n\n  - `account_email?: string`\n  - `app_card?: { appName: string; extensionBundleId: string; layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }; teamId: string; url: string; appStoreId?: number; fallbackText?: string; interactive?: boolean; sessionIdentifier?: string; updateMessageHandle?: string; } | { balloonBundleId: string; extensionBundleId: string; revision: number; sessionIdentifier: string; teamId: string; url: string; }`\n  - `content?: string`\n  - `date_created?: string`\n  - `date_updated?: string`\n  - `error_code?: number`\n  - `error_key?: string`\n  - `error_message?: string`\n  - `from_number?: string`\n  - `is_outbound?: boolean`\n  - `is_reaction?: boolean`\n  - `location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }`\n  - `media_url?: string`\n  - `message_handle?: string`\n  - `message_type?: 'message' | 'group' | 'location'`\n  - `number?: string`\n  - `processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }`\n  - `reaction_removed?: boolean`\n  - `reaction_target_guid?: string`\n  - `reaction_target_message_handle?: string`\n  - `reaction_target_part?: number`\n  - `reaction_type?: string`\n  - `reply_to?: { message_handle: string; part_index?: number; }`\n  - `seat_id?: string`\n  - `send_style?: string`\n  - `sender_email?: string`\n  - `status?: string`\n  - `thread_originator?: { message_handle: string; part?: string; }`\n  - `voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst messageResponse = await client.messages.getStatus({ handle: 'msg_abc123def456' });\n\nconsole.log(messageResponse);\n```",
    perLanguage: {
      typescript: {
        method: 'client.messages.getStatus',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst messageResponse = await client.messages.getStatus({ handle: 'msg_abc123def456' });\n\nconsole.log(messageResponse.reaction_target_guid);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/status \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'messages.get_status',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nmessage_response = client.messages.get_status(\n    handle="msg_abc123def456",\n)\nprint(message_response.reaction_target_guid)',
      },
    },
  },
  {
    name: 'update_app_card',
    endpoint: '/api/messages/{message_handle}/update-app-card',
    httpMethod: 'post',
    summary: 'Update an App Card',
    description:
      'Continues an existing App Card by sending a new Apple message in the same\niMessage session, from the same sender line and inline-reply context. The\ncontinuation receives its own message handle and delivery/read status updates.\n',
    stainlessPath: '(resource) messages > (method) update_app_card',
    qualified: 'client.messages.updateAppCard',
    params: [
      'message_handle: string;',
      'fallback_text?: string;',
      'idempotency_key?: string;',
      'interactive?: boolean;',
      'layout?: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; };',
      'send_style?: string;',
      'url?: string;',
    ],
    response:
      "{ account_email?: string; app_card?: object | object; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: object; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: object; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: object; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: object; voice_memo_transcription?: object; }",
    markdown:
      "## update_app_card\n\n`client.messages.updateAppCard(message_handle: string, fallback_text?: string, idempotency_key?: string, interactive?: boolean, layout?: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }, send_style?: string, url?: string): { account_email?: string; app_card?: object | object; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: object; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: object; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: object; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: object; voice_memo_transcription?: object; }`\n\n**post** `/api/messages/{message_handle}/update-app-card`\n\nContinues an existing App Card by sending a new Apple message in the same\niMessage session, from the same sender line and inline-reply context. The\ncontinuation receives its own message handle and delivery/read status updates.\n\n\n### Parameters\n\n- `message_handle: string`\n\n- `fallback_text?: string`\n  Replacement fallback text for notifications and non-rendering surfaces.\n\n- `idempotency_key?: string`\n  Reusing this key for the same App Card target returns the original update instead of sending again.\n\n- `interactive?: boolean`\n\n- `layout?: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }`\n  Visible card fields mirroring Apple's MSMessageTemplateLayout.\n  - `caption?: string`\n  - `imageSubtitle?: string`\n    Secondary text overlaid on the preview image. Requires imageUrl.\n  - `imageTitle?: string`\n    Text overlaid on the preview image. Requires imageUrl.\n  - `imageUrl?: string`\n    HTTPS preview image fetched by the worker and sent as a hidden card attachment.\nJPEG, PNG, HEIC, HEIF, and WebP are supported up to 10 MB.\n\n  - `subcaption?: string`\n  - `summary?: string`\n    Fallback text used in notifications and non-rendering surfaces.\n  - `trailingCaption?: string`\n  - `trailingSubcaption?: string`\n\n- `send_style?: string`\n  The iMessage expressive message style for this update.\n\n- `url?: string`\n\n### Returns\n\n- `{ account_email?: string; app_card?: { appName: string; extensionBundleId: string; layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }; teamId: string; url: string; appStoreId?: number; fallbackText?: string; interactive?: boolean; sessionIdentifier?: string; updateMessageHandle?: string; } | { balloonBundleId: string; extensionBundleId: string; revision: number; sessionIdentifier: string; teamId: string; url: string; }; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: { message_handle: string; part_index?: number; }; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: { message_handle: string; part?: string; }; voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }; }`\n\n  - `account_email?: string`\n  - `app_card?: { appName: string; extensionBundleId: string; layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }; teamId: string; url: string; appStoreId?: number; fallbackText?: string; interactive?: boolean; sessionIdentifier?: string; updateMessageHandle?: string; } | { balloonBundleId: string; extensionBundleId: string; revision: number; sessionIdentifier: string; teamId: string; url: string; }`\n  - `content?: string`\n  - `date_created?: string`\n  - `date_updated?: string`\n  - `error_code?: number`\n  - `error_key?: string`\n  - `error_message?: string`\n  - `from_number?: string`\n  - `is_outbound?: boolean`\n  - `is_reaction?: boolean`\n  - `location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }`\n  - `media_url?: string`\n  - `message_handle?: string`\n  - `message_type?: 'message' | 'group' | 'location'`\n  - `number?: string`\n  - `processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }`\n  - `reaction_removed?: boolean`\n  - `reaction_target_guid?: string`\n  - `reaction_target_message_handle?: string`\n  - `reaction_target_part?: number`\n  - `reaction_type?: string`\n  - `reply_to?: { message_handle: string; part_index?: number; }`\n  - `seat_id?: string`\n  - `send_style?: string`\n  - `sender_email?: string`\n  - `status?: string`\n  - `thread_originator?: { message_handle: string; part?: string; }`\n  - `voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst messageResponse = await client.messages.updateAppCard('message_handle');\n\nconsole.log(messageResponse);\n```",
    perLanguage: {
      typescript: {
        method: 'client.messages.updateAppCard',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst messageResponse = await client.messages.updateAppCard('message_handle');\n\nconsole.log(messageResponse.reaction_target_guid);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/messages/$MESSAGE_HANDLE/update-app-card \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{}\'',
      },
      python: {
        method: 'messages.update_app_card',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nmessage_response = client.messages.update_app_card(\n    message_handle="message_handle",\n)\nprint(message_response.reaction_target_guid)',
      },
    },
  },
  {
    name: 'create',
    endpoint: '/api/v2/verify/services/{service_sid}/verifications',
    httpMethod: 'post',
    summary: 'Create a verification',
    description:
      "Creates an inverted-OTP verification for the supplied E.164 phone number. The user must send the\nreturned code from that exact phone number to the returned Sendblue destination number.\n\nInclude `hosted` to create an origin-bound Hosted Verify widget session. Sendblue API credentials\nmust remain on the customer's backend; only the returned `hosted` values may be sent to the browser.\nTwilio-compatible clients may alternatively send the API Key ID and API Secret Key with HTTP Basic\nauthentication. Temporary bearer authentication is supported for account-scoped tokens; line-scoped\ntemporary tokens cannot create account-wide Verifications.\n",
    stainlessPath: '(resource) messages.v2.verify.services.verifications > (method) create',
    qualified: 'client.messages.v2.verify.services.verifications.create',
    params: [
      'service_sid: string;',
      'to: string;',
      "hosted?: { parent_origin: string; accent_color?: string; brand_name?: string; theme?: 'light' | 'dark' | 'auto'; };",
    ],
    response:
      "{ account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }; hosted?: { component_script: string; expires_at: string; session_id: string; url: string; }; }",
    markdown:
      "## create\n\n`client.messages.v2.verify.services.verifications.create(service_sid: string, to: string, hosted?: { parent_origin: string; accent_color?: string; brand_name?: string; theme?: 'light' | 'dark' | 'auto'; }): { account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: delivery_target; hosted?: hosted_verification; }`\n\n**post** `/api/v2/verify/services/{service_sid}/verifications`\n\nCreates an inverted-OTP verification for the supplied E.164 phone number. The user must send the\nreturned code from that exact phone number to the returned Sendblue destination number.\n\nInclude `hosted` to create an origin-bound Hosted Verify widget session. Sendblue API credentials\nmust remain on the customer's backend; only the returned `hosted` values may be sent to the browser.\nTwilio-compatible clients may alternatively send the API Key ID and API Secret Key with HTTP Basic\nauthentication. Temporary bearer authentication is supported for account-scoped tokens; line-scoped\ntemporary tokens cannot create account-wide Verifications.\n\n\n### Parameters\n\n- `service_sid: string`\n\n- `to: string`\n  E.164 phone number that must send the verification message.\n\n- `hosted?: { parent_origin: string; accent_color?: string; brand_name?: string; theme?: 'light' | 'dark' | 'auto'; }`\n  Options for an origin-bound Hosted Verify widget session. Nested keys are strict snake_case.\n`parent_origin` must be an exact HTTPS origin with a DNS hostname. `127.0.0.1` is also accepted,\nand HTTP is allowed only for `localhost` or `127.0.0.1` development origins. Wildcards and other\nIP literals are rejected because browsers cannot enforce them as exact CSP `frame-ancestors` sources.\n\n  - `parent_origin: string`\n    Exact website origin allowed to embed the widget, with no path, query, or fragment.\n  - `accent_color?: string`\n    Six-digit hexadecimal accent color.\n  - `brand_name?: string`\n    Brand name displayed by the widget. Defaults to Sendblue.\n  - `theme?: 'light' | 'dark' | 'auto'`\n\n### Returns\n\n- `{ account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }; hosted?: { component_script: string; expires_at: string; session_id: string; url: string; }; }`\n\n  - `account_sid: string`\n  - `channel: 'imessage'`\n  - `date_created: string`\n  - `date_updated: string`\n  - `expires_at: string`\n  - `service_sid: string`\n  - `sid: string`\n  - `status: 'pending' | 'approved' | 'expired' | 'canceled'`\n  - `to: string`\n  - `url: string`\n  - `delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }`\n  - `hosted?: { component_script: string; expires_at: string; session_id: string; url: string; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst verification = await client.messages.v2.verify.services.verifications.create('SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD', { to: '+14155551212' });\n\nconsole.log(verification);\n```",
    perLanguage: {
      typescript: {
        method: 'client.messages.v2.verify.services.verifications.create',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst verification = await client.messages.v2.verify.services.verifications.create(\n  'SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD',\n  { to: '+14155551212' },\n);\n\nconsole.log(verification.account_sid);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/verify/services/$SERVICE_SID/verifications \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "to": "+14155551212"\n        }\'',
      },
      python: {
        method: 'messages.v2.verify.services.verifications.create',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nverification = client.messages.v2.verify.services.verifications.create(\n    service_sid="SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD",\n    to="+14155551212",\n)\nprint(verification.account_sid)',
      },
    },
  },
  {
    name: 'retrieve',
    endpoint: '/api/v2/verify/services/{service_sid}/verifications/{verification_sid}',
    httpMethod: 'get',
    summary: 'Retrieve a verification',
    description:
      'Returns the authoritative status for one Verification owned by the authenticated account.\nTwilio-compatible clients may send the API Key ID and API Secret Key with HTTP Basic authentication.\nTemporary bearer authentication is supported for account-scoped tokens; line-scoped temporary tokens\ncannot retrieve account-wide Verification state.\n',
    stainlessPath: '(resource) messages.v2.verify.services.verifications > (method) retrieve',
    qualified: 'client.messages.v2.verify.services.verifications.retrieve',
    params: ['service_sid: string;', 'verification_sid: string;'],
    response:
      "{ account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }; }",
    markdown:
      "## retrieve\n\n`client.messages.v2.verify.services.verifications.retrieve(service_sid: string, verification_sid: string): { account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: delivery_target; }`\n\n**get** `/api/v2/verify/services/{service_sid}/verifications/{verification_sid}`\n\nReturns the authoritative status for one Verification owned by the authenticated account.\nTwilio-compatible clients may send the API Key ID and API Secret Key with HTTP Basic authentication.\nTemporary bearer authentication is supported for account-scoped tokens; line-scoped temporary tokens\ncannot retrieve account-wide Verification state.\n\n\n### Parameters\n\n- `service_sid: string`\n\n- `verification_sid: string`\n\n### Returns\n\n- `{ account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }; }`\n\n  - `account_sid: string`\n  - `channel: 'imessage'`\n  - `date_created: string`\n  - `date_updated: string`\n  - `expires_at: string`\n  - `service_sid: string`\n  - `sid: string`\n  - `status: 'pending' | 'approved' | 'expired' | 'canceled'`\n  - `to: string`\n  - `url: string`\n  - `delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst verification = await client.messages.v2.verify.services.verifications.retrieve('VRE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD', { service_sid: 'SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD' });\n\nconsole.log(verification);\n```",
    perLanguage: {
      typescript: {
        method: 'client.messages.v2.verify.services.verifications.retrieve',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst verification = await client.messages.v2.verify.services.verifications.retrieve(\n  'VRE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD',\n  { service_sid: 'SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD' },\n);\n\nconsole.log(verification.account_sid);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/verify/services/$SERVICE_SID/verifications/$VERIFICATION_SID \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'messages.v2.verify.services.verifications.retrieve',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nverification = client.messages.v2.verify.services.verifications.retrieve(\n    verification_sid="VRE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD",\n    service_sid="SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD",\n)\nprint(verification.account_sid)',
      },
    },
  },
  {
    name: 'send_message',
    endpoint: '/api/send-group-message',
    httpMethod: 'post',
    summary: 'Send a group message',
    description:
      'Send a text, single-media, or carousel (`media_urls`) message to a group of recipients. Provide at least one of `content`, `media_url`, or `media_urls`.',
    stainlessPath: '(resource) groups > (method) send_message',
    qualified: 'client.groups.sendMessage',
    params: [
      'from_number: string;',
      'content?: string;',
      'group_id?: string;',
      'media_url?: string;',
      'media_urls?: string[];',
      'numbers?: string[];',
      'reply_to?: { message_handle: string; part_index?: number; };',
      'seat_id?: string;',
      "text_formatting?: { length: number; start: number; styles: 'bold' | 'italic' | 'underline' | 'strikethrough'[]; }[];",
      'Idempotency-Key?: string;',
    ],
    response:
      "{ account_email?: string; app_card?: object | object; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: object; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: object; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: object; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: object; voice_memo_transcription?: object; }",
    markdown:
      "## send_message\n\n`client.groups.sendMessage(from_number: string, content?: string, group_id?: string, media_url?: string, media_urls?: string[], numbers?: string[], reply_to?: { message_handle: string; part_index?: number; }, seat_id?: string, text_formatting?: { length: number; start: number; styles: 'bold' | 'italic' | 'underline' | 'strikethrough'[]; }[], Idempotency-Key?: string): { account_email?: string; app_card?: object | object; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: object; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: object; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: object; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: object; voice_memo_transcription?: object; }`\n\n**post** `/api/send-group-message`\n\nSend a text, single-media, or carousel (`media_urls`) message to a group of recipients. Provide at least one of `content`, `media_url`, or `media_urls`.\n\n### Parameters\n\n- `from_number: string`\n  **REQUIRED** - The phone number to send from. Must be one of your registered Sendblue phone numbers in E.164 format.\nWithout this parameter, the message will fail to send.\n\n\n- `content?: string`\n  Message text content\n\n- `group_id?: string`\n  Unique identifier for an existing group\n\n- `media_url?: string`\n  URL of a single media file to send (mutually exclusive with `media_urls`)\n\n- `media_urls?: string[]`\n  Array of 2–20 HTTPS media URLs to send as a single swipeable iMessage group carousel (requires a V3 Mac line; mutually exclusive with `media_url`)\n\n- `numbers?: string[]`\n  Array of recipient phone numbers in E.164 format\n\n- `reply_to?: { message_handle: string; part_index?: number; }`\n  Immediate parent of an iMessage inline reply. The target must belong to the same\naccount, conversation, and sending line. In a group, any of your lines that is a member\ncan also reply to a message another of your lines received or sent. Wait until a\nmessage you sent has status `SENT` or `DELIVERED` before you reply to it.\n\n  - `message_handle: string`\n    Public handle of the immediate parent message\n  - `part_index?: number`\n    Advanced override for a known part of a multipart target. Omit this in normal\nreply requests and never guess it; requests default to 0. When replying to an\nattachment represented by its own webhook, use that webhook's `message_handle`\nand omit `part_index` so Sendblue can use the stored authoritative part.\nResponses omit it when no authoritative immediate-parent part is available.\n\n\n- `seat_id?: string`\n  Optional. Identifies the seat (user) sending the group message so it\nis attributed to a specific rep. Accepts either the seat UUID or the\nFirebase Auth subject. When provided, `sender_email` is auto-populated\non the message record and webhook payloads. Returns 400 if the seat is\nnot found.\n\n\n- `text_formatting?: { length: number; start: number; styles: 'bold' | 'italic' | 'underline' | 'strikethrough'[]; }[]`\n  Optional additive native text styles indexed in UTF-16 code units of the exact submitted content.\nEmpty array retains the ordinary plain-text path. Ranges cannot split surrogate pairs.\nRequires an updated V2 Mac worker/native helper, macOS 15+ and an existing native iMessage path.\nOther transports, older workers/hosts and AppleScript paths remain plain text; routing and fallback policy do not change.\nCannot be combined with app_card. Recipient rendering requires compatible Apple Messages.\n\n\n- `Idempotency-Key?: string`\n\n### Returns\n\n- `{ account_email?: string; app_card?: { appName: string; extensionBundleId: string; layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }; teamId: string; url: string; appStoreId?: number; fallbackText?: string; interactive?: boolean; sessionIdentifier?: string; updateMessageHandle?: string; } | { balloonBundleId: string; extensionBundleId: string; revision: number; sessionIdentifier: string; teamId: string; url: string; }; content?: string; date_created?: string; date_updated?: string; error_code?: number; error_key?: string; error_message?: string; from_number?: string; is_outbound?: boolean; is_reaction?: boolean; location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }; media_url?: string; message_handle?: string; message_type?: 'message' | 'group' | 'location'; number?: string; processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }; reaction_removed?: boolean; reaction_target_guid?: string; reaction_target_message_handle?: string; reaction_target_part?: number; reaction_type?: string; reply_to?: { message_handle: string; part_index?: number; }; seat_id?: string; send_style?: string; sender_email?: string; status?: string; thread_originator?: { message_handle: string; part?: string; }; voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }; }`\n\n  - `account_email?: string`\n  - `app_card?: { appName: string; extensionBundleId: string; layout: { caption?: string; imageSubtitle?: string; imageTitle?: string; imageUrl?: string; subcaption?: string; summary?: string; trailingCaption?: string; trailingSubcaption?: string; }; teamId: string; url: string; appStoreId?: number; fallbackText?: string; interactive?: boolean; sessionIdentifier?: string; updateMessageHandle?: string; } | { balloonBundleId: string; extensionBundleId: string; revision: number; sessionIdentifier: string; teamId: string; url: string; }`\n  - `content?: string`\n  - `date_created?: string`\n  - `date_updated?: string`\n  - `error_code?: number`\n  - `error_key?: string`\n  - `error_message?: string`\n  - `from_number?: string`\n  - `is_outbound?: boolean`\n  - `is_reaction?: boolean`\n  - `location?: { latitude: number; longitude: number; accuracy?: number; altitude?: number; duration?: string; timestamp?: string; }`\n  - `media_url?: string`\n  - `message_handle?: string`\n  - `message_type?: 'message' | 'group' | 'location'`\n  - `number?: string`\n  - `processing?: { state: 'processing' | 'succeeded' | 'failed' | 'uncertain' | 'unknown'; retry_pending?: boolean; revision?: number; }`\n  - `reaction_removed?: boolean`\n  - `reaction_target_guid?: string`\n  - `reaction_target_message_handle?: string`\n  - `reaction_target_part?: number`\n  - `reaction_type?: string`\n  - `reply_to?: { message_handle: string; part_index?: number; }`\n  - `seat_id?: string`\n  - `send_style?: string`\n  - `sender_email?: string`\n  - `status?: string`\n  - `thread_originator?: { message_handle: string; part?: string; }`\n  - `voice_memo_transcription?: { status: 'pending' | 'completed' | 'unavailable'; text: string; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst messageResponse = await client.groups.sendMessage({ from_number: '+19998887777' });\n\nconsole.log(messageResponse);\n```",
    perLanguage: {
      typescript: {
        method: 'client.groups.sendMessage',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst messageResponse = await client.groups.sendMessage({ from_number: '+19998887777' });\n\nconsole.log(messageResponse.reaction_target_guid);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/send-group-message \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "from_number": "+19998887777",\n          "content": "Hello, everyone!",\n          "group_id": "group_123456",\n          "media_url": "https://example.com/image.jpg",\n          "media_urls": [\n            "https://example.com/image1.jpg",\n            "https://example.com/image2.jpg"\n          ],\n          "numbers": [\n            "+19998887777",\n            "+18887776666"\n          ],\n          "seat_id": "550e8400-e29b-41d4-a716-446655440000"\n        }\'',
      },
      python: {
        method: 'groups.send_message',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nmessage_response = client.groups.send_message(\n    from_number="+19998887777",\n)\nprint(message_response.reaction_target_guid)',
      },
    },
  },
  {
    name: 'modify',
    endpoint: '/api/modify-group',
    httpMethod: 'post',
    summary: 'Modify a group',
    description:
      "Add an external participant to, or remove one from, an existing iMessage group chat (beta feature). Success is reported only after the change is verified on the device: the group's persisted membership changed and Sendblue's participant state matches it. Removal requires the group to have at least four total members before the operation and does not require the group's creator. Only iMessage groups are supported. An account may also add a different active dedicated Sendblue line assigned to that same account. That addition requires an explicit from_number; company-owned line removal and self-target operations remain unsupported.",
    stainlessPath: '(resource) groups > (method) modify',
    qualified: 'client.groups.modify',
    params: [
      'group_id: string;',
      "modify_type: 'add_recipient' | 'remove_recipient';",
      'number: string;',
      'from_number?: string;',
    ],
    response:
      '{ error?: string; error_message?: string; group_id?: string; modify_type?: string; number?: string; status?: string; }',
    markdown:
      "## modify\n\n`client.groups.modify(group_id: string, modify_type: 'add_recipient' | 'remove_recipient', number: string, from_number?: string): { error?: string; error_message?: string; group_id?: string; modify_type?: string; number?: string; status?: string; }`\n\n**post** `/api/modify-group`\n\nAdd an external participant to, or remove one from, an existing iMessage group chat (beta feature). Success is reported only after the change is verified on the device: the group's persisted membership changed and Sendblue's participant state matches it. Removal requires the group to have at least four total members before the operation and does not require the group's creator. Only iMessage groups are supported. An account may also add a different active dedicated Sendblue line assigned to that same account. That addition requires an explicit from_number; company-owned line removal and self-target operations remain unsupported.\n\n### Parameters\n\n- `group_id: string`\n  Group identifier\n\n- `modify_type: 'add_recipient' | 'remove_recipient'`\n  Type of modification to perform\n\n- `number: string`\n  External participant to add or remove, in E.164 format (or an iMessage email address). An account may also add a different active dedicated Sendblue line currently assigned to that same account, with explicit from_number. Company-owned line removal, shared lines, and adding the acting line itself are not supported.\n\n- `from_number?: string`\n  The Sendblue line to act from. It must belong to the account and already be a participant of the group. Free API accounts must provide it. It is also required for every account-owned line addition. For external-participant changes, other accounts may omit it only when exactly one account line participates in the group. With no participating account line the request fails with `line_not_registered`; with multiple lines it fails with `ambiguous_sending_line`. No change is attempted in either case.\n\n### Returns\n\n- `{ error?: string; error_message?: string; group_id?: string; modify_type?: string; number?: string; status?: string; }`\n\n  - `error?: string`\n  - `error_message?: string`\n  - `group_id?: string`\n  - `modify_type?: string`\n  - `number?: string`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.groups.modify({\n  group_id: 'group_123456',\n  modify_type: 'add_recipient',\n  number: '+19998887777',\n});\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.groups.modify',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.groups.modify({\n  group_id: 'group_123456',\n  modify_type: 'add_recipient',\n  number: '+19998887777',\n});\n\nconsole.log(response.group_id);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/modify-group \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "group_id": "group_123456",\n          "modify_type": "add_recipient",\n          "number": "+19998887777",\n          "from_number": "+15550001111"\n        }\'',
      },
      python: {
        method: 'groups.modify',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.groups.modify(\n    group_id="group_123456",\n    modify_type="add_recipient",\n    number="+19998887777",\n)\nprint(response.group_id)',
      },
    },
  },
  {
    name: 'upload',
    endpoint: '/api/upload-media-object',
    httpMethod: 'post',
    summary: 'Upload a media object',
    description: "Upload a media file to Sendblue's CDN for use in messages",
    stainlessPath: '(resource) media_objects > (method) upload',
    qualified: 'client.mediaObjects.upload',
    params: ['media_url: string;'],
    response: '{ mediaObjectId?: string; message?: string; status?: string; }',
    markdown:
      "## upload\n\n`client.mediaObjects.upload(media_url: string): { mediaObjectId?: string; message?: string; status?: string; }`\n\n**post** `/api/upload-media-object`\n\nUpload a media file to Sendblue's CDN for use in messages\n\n### Parameters\n\n- `media_url: string`\n  URL of the media file to upload\n\n### Returns\n\n- `{ mediaObjectId?: string; message?: string; status?: string; }`\n\n  - `mediaObjectId?: string`\n  - `message?: string`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.mediaObjects.upload({ media_url: 'https://example.com/image.jpg' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.mediaObjects.upload',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.mediaObjects.upload({ media_url: 'https://example.com/image.jpg' });\n\nconsole.log(response.mediaObjectId);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/upload-media-object \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "media_url": "https://example.com/image.jpg"\n        }\'',
      },
      python: {
        method: 'media_objects.upload',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.media_objects.upload(\n    media_url="https://example.com/image.jpg",\n)\nprint(response.media_object_id)',
      },
    },
  },
  {
    name: 'lookup_number',
    endpoint: '/api/evaluate-service',
    httpMethod: 'get',
    summary: 'Lookup iMessage support',
    description:
      'Check iMessage support for a phone number or email address. A successful result does not guarantee delivery.\nFor email addresses, SMS means iMessage was not detected; it does not mean the address can receive SMS.\nThe from_number query parameter does not select a sending line for this endpoint.\nEmail results indicating no iMessage support are not cached. An inconclusive lookup returns a retryable error.\nLimit retries and use backoff after an inconclusive response. A lookup does not guarantee that upstream availability data was freshly refreshed.\n',
    stainlessPath: '(resource) lookups > (method) lookup_number',
    qualified: 'client.lookups.lookupNumber',
    params: ['number: string;'],
    response: "{ number?: string; service?: 'iMessage' | 'SMS'; }",
    markdown:
      "## lookup_number\n\n`client.lookups.lookupNumber(number: string): { number?: string; service?: 'iMessage' | 'SMS'; }`\n\n**get** `/api/evaluate-service`\n\nCheck iMessage support for a phone number or email address. A successful result does not guarantee delivery.\nFor email addresses, SMS means iMessage was not detected; it does not mean the address can receive SMS.\nThe from_number query parameter does not select a sending line for this endpoint.\nEmail results indicating no iMessage support are not cached. An inconclusive lookup returns a retryable error.\nLimit retries and use backoff after an inconclusive response. A lookup does not guarantee that upstream availability data was freshly refreshed.\n\n\n### Parameters\n\n- `number: string`\n  The phone number in E.164 format or email address to evaluate\n\n### Returns\n\n- `{ number?: string; service?: 'iMessage' | 'SMS'; }`\n\n  - `number?: string`\n  - `service?: 'iMessage' | 'SMS'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.lookups.lookupNumber({ number: '+19999999999' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.lookups.lookupNumber',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.lookups.lookupNumber({ number: '+19999999999' });\n\nconsole.log(response.number);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/evaluate-service \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'lookups.lookup_number',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.lookups.lookup_number(\n    number="+19999999999",\n)\nprint(response.number)',
      },
    },
  },
  {
    name: 'check_capabilities',
    endpoint: '/api/check-capabilities',
    httpMethod: 'get',
    summary: 'Check iMessage and RCS reachability together',
    description:
      'Check both services on one eligible sending line without sending a message.\nSupply from_number to use your dedicated line. A line-scoped temporary token must specify a permitted line.\nWithout from_number, the check uses your sole dedicated line. For accounts with zero or multiple\ndedicated lines, Sendblue samples an eligible fleet line and returns null for from_number.\nA selected line is never replaced on failure. Each admitted request consumes one lookup.\nA null service result means unknown. Neither a positive result nor the timestamp guarantees delivery.\n',
    stainlessPath: '(resource) lookups > (method) check_capabilities',
    qualified: 'client.lookups.checkCapabilities',
    params: ['number: string;', 'from_number?: string;'],
    response: '{ checked_at: string; from_number: string; imessage: boolean; number: string; rcs: boolean; }',
    markdown:
      "## check_capabilities\n\n`client.lookups.checkCapabilities(number: string, from_number?: string): { checked_at: string; from_number: string; imessage: boolean; number: string; rcs: boolean; }`\n\n**get** `/api/check-capabilities`\n\nCheck both services on one eligible sending line without sending a message.\nSupply from_number to use your dedicated line. A line-scoped temporary token must specify a permitted line.\nWithout from_number, the check uses your sole dedicated line. For accounts with zero or multiple\ndedicated lines, Sendblue samples an eligible fleet line and returns null for from_number.\nA selected line is never replaced on failure. Each admitted request consumes one lookup.\nA null service result means unknown. Neither a positive result nor the timestamp guarantees delivery.\n\n\n### Parameters\n\n- `number: string`\n  Recipient phone number in E.164 format.\n\n- `from_number?: string`\n  Dedicated Sendblue number in E.164 format.\n\n### Returns\n\n- `{ checked_at: string; from_number: string; imessage: boolean; number: string; rcs: boolean; }`\n\n  - `checked_at: string`\n  - `from_number: string`\n  - `imessage: boolean`\n  - `number: string`\n  - `rcs: boolean`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.lookups.checkCapabilities({ number: '+14155550100' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.lookups.checkCapabilities',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.lookups.checkCapabilities({ number: '+14155550100' });\n\nconsole.log(response.checked_at);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/check-capabilities \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'lookups.check_capabilities',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.lookups.check_capabilities(\n    number="+14155550100",\n)\nprint(response.checked_at)',
      },
    },
  },
  {
    name: 'check_rcs_availability',
    endpoint: '/api/check-rcs-availability',
    httpMethod: 'get',
    summary: 'Check RCS reachability from a dedicated line',
    description:
      'Ask the specified line whether the recipient is reachable over RCS. A negative result\nreturns false. A failed lookup leaves reachability unknown. Each admitted request consumes\none lookup. This check does not send a message or set the service for a future send.\n',
    stainlessPath: '(resource) lookups > (method) check_rcs_availability',
    qualified: 'client.lookups.checkRcsAvailability',
    params: ['from_number: string;', 'number: string;'],
    response: '{ available: boolean; from_number: string; number: string; }',
    markdown:
      "## check_rcs_availability\n\n`client.lookups.checkRcsAvailability(from_number: string, number: string): { available: boolean; from_number: string; number: string; }`\n\n**get** `/api/check-rcs-availability`\n\nAsk the specified line whether the recipient is reachable over RCS. A negative result\nreturns false. A failed lookup leaves reachability unknown. Each admitted request consumes\none lookup. This check does not send a message or set the service for a future send.\n\n\n### Parameters\n\n- `from_number: string`\n  Dedicated Sendblue number in E.164 format.\n\n- `number: string`\n  Recipient phone number in E.164 format.\n\n### Returns\n\n- `{ available: boolean; from_number: string; number: string; }`\n\n  - `available: boolean`\n  - `from_number: string`\n  - `number: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.lookups.checkRcsAvailability({ from_number: '+14155550101', number: '+14155550100' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.lookups.checkRcsAvailability',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.lookups.checkRcsAvailability({\n  from_number: '+14155550101',\n  number: '+14155550100',\n});\n\nconsole.log(response.available);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/check-rcs-availability \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'lookups.check_rcs_availability',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.lookups.check_rcs_availability(\n    from_number="+14155550101",\n    number="+14155550100",\n)\nprint(response.available)',
      },
    },
  },
  {
    name: 'send',
    endpoint: '/api/send-typing-indicator',
    httpMethod: 'post',
    summary: 'Send a typing indicator',
    description:
      "Send an indication that you are typing to a user. This shows up as the animated three dots on the recipient's device. Not supported in group chats.\n",
    stainlessPath: '(resource) typing_indicators > (method) send',
    qualified: 'client.typingIndicators.send',
    params: [
      'from_number: string;',
      'number: string;',
      'max_duration_ms?: number;',
      "state?: 'start' | 'stop';",
    ],
    response: "{ error_message?: string; number?: string; status?: 'SENT' | 'ERROR'; }",
    markdown:
      "## send\n\n`client.typingIndicators.send(from_number: string, number: string, max_duration_ms?: number, state?: 'start' | 'stop'): { error_message?: string; number?: string; status?: 'SENT' | 'ERROR'; }`\n\n**post** `/api/send-typing-indicator`\n\nSend an indication that you are typing to a user. This shows up as the animated three dots on the recipient's device. Not supported in group chats.\n\n\n### Parameters\n\n- `from_number: string`\n  The Sendblue phone number you want to send the typing indicator from (E.164 format). This should be the number you use to send messages.\n\n- `number: string`\n  The number you want to send a typing indicator to (E.164 format)\n\n- `max_duration_ms?: number`\n  Optional maximum duration for a start indicator, in milliseconds.\n\n- `state?: 'start' | 'stop'`\n  Optional typing state. Defaults to a start indicator when omitted.\n\n### Returns\n\n- `{ error_message?: string; number?: string; status?: 'SENT' | 'ERROR'; }`\n\n  - `error_message?: string`\n  - `number?: string`\n  - `status?: 'SENT' | 'ERROR'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.typingIndicators.send({ from_number: '+16292925296', number: '+19998887777' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.typingIndicators.send',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.typingIndicators.send({\n  from_number: '+16292925296',\n  number: '+19998887777',\n});\n\nconsole.log(response.error_message);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/send-typing-indicator \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "from_number": "+16292925296",\n          "number": "+19998887777",\n          "max_duration_ms": 120000,\n          "state": "start"\n        }\'',
      },
      python: {
        method: 'typing_indicators.send',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.typing_indicators.send(\n    from_number="+16292925296",\n    number="+19998887777",\n)\nprint(response.error_message)',
      },
    },
  },
  {
    name: 'list',
    endpoint: '/api/v2/contacts',
    httpMethod: 'get',
    summary: 'Get contacts',
    description:
      'Retrieve contacts with tags for the authenticated account. Legacy offset requests\nreturn an array. Use pagination=cursor to retrieve the complete list beyond the\noffset ceiling, then follow next_cursor until null. Cursor mode sorts by\ncreated_at DESC, contact_id ASC and requires the same account and filters on every page.\nIt is a live walk, not a snapshot or a tag-update feed. Cursor pages and phone-batch\nlookup share a limit of 20 requests per 10 seconds per account. Cursor pages larger\nthan 100 contacts (up to 1000) are additionally limited to 10 requests per 10 seconds\nper account; use limit=1000 for a fast complete retrieval.\n',
    stainlessPath: '(resource) contacts > (method) list',
    qualified: 'client.contacts.list',
    params: [
      'cid?: string;',
      'created_at_gte?: string;',
      'cursor?: string;',
      'limit?: number;',
      'offset?: number;',
      "order_by?: 'created_at' | 'firstName' | 'lastName' | 'phone';",
      "order_direction?: 'asc' | 'desc';",
      "pagination?: 'cursor';",
      'phone_number?: string;',
    ],
    response:
      "{ assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }[] | { contacts: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }[]; next_cursor: string; status: 'OK'; }",
    markdown:
      "## list\n\n`client.contacts.list(cid?: string, created_at_gte?: string, cursor?: string, limit?: number, offset?: number, order_by?: 'created_at' | 'firstName' | 'lastName' | 'phone', order_direction?: 'asc' | 'desc', pagination?: 'cursor', phone_number?: string): object[] | { contacts: contact[]; next_cursor: string; status: 'OK'; }`\n\n**get** `/api/v2/contacts`\n\nRetrieve contacts with tags for the authenticated account. Legacy offset requests\nreturn an array. Use pagination=cursor to retrieve the complete list beyond the\noffset ceiling, then follow next_cursor until null. Cursor mode sorts by\ncreated_at DESC, contact_id ASC and requires the same account and filters on every page.\nIt is a live walk, not a snapshot or a tag-update feed. Cursor pages and phone-batch\nlookup share a limit of 20 requests per 10 seconds per account. Cursor pages larger\nthan 100 contacts (up to 1000) are additionally limited to 10 requests per 10 seconds\nper account; use limit=1000 for a fast complete retrieval.\n\n\n### Parameters\n\n- `cid?: string`\n  Filter by contact ID\n\n- `created_at_gte?: string`\n  Filter contacts created at or after this ISO 8601 timestamp (event recovery)\n\n- `cursor?: string`\n  Opaque next_cursor from the previous page. Also selects cursor pagination.\n\n- `limit?: number`\n  Maximum contacts to return. Default 100; capped at 1000 in both legacy and cursor mode.\n\n- `offset?: number`\n  Number of contacts to skip. Above 10000 returns 400. Cannot be combined with cursor mode.\n\n- `order_by?: 'created_at' | 'firstName' | 'lastName' | 'phone'`\n  Field to sort by; cursor mode permits only created_at.\n\n- `order_direction?: 'asc' | 'desc'`\n  Sort direction; cursor mode permits only desc.\n\n- `pagination?: 'cursor'`\n  Select cursor pagination and its response envelope.\n\n- `phone_number?: string`\n  Filter by phone number\n\n### Returns\n\n- `{ assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }[] | { contacts: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }[]; next_cursor: string; status: 'OK'; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst contacts = await client.contacts.list();\n\nconsole.log(contacts);\n```",
    perLanguage: {
      typescript: {
        method: 'client.contacts.list',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst contacts = await client.contacts.list();\n\nconsole.log(contacts);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/contacts \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'contacts.list',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\ncontacts = client.contacts.list()\nprint(contacts)',
      },
    },
  },
  {
    name: 'lookup',
    endpoint: '/api/v2/contacts/lookup',
    httpMethod: 'post',
    summary: 'Look up contacts and tags by phone batch',
    description:
      'Send 1–100 phone numbers, bounded before normalization and deduplication. Contacts\nfollow normalized input order; tags=[] means an existing untagged contact, while\nnot_found lists normalized phones with no matching contact. A failed tag read fails\nthe request. Company scope comes from authentication. Shares the cursor-page budget\nof 20 requests per 10 seconds per account.\n',
    stainlessPath: '(resource) contacts > (method) lookup',
    qualified: 'client.contacts.lookup',
    params: ['phone_numbers: string[];'],
    response:
      "{ contacts: { contact_id: string; phone: string; tags: string[]; }[]; not_found: string[]; status: 'OK'; }",
    markdown:
      "## lookup\n\n`client.contacts.lookup(phone_numbers: string[]): { contacts: object[]; not_found: string[]; status: 'OK'; }`\n\n**post** `/api/v2/contacts/lookup`\n\nSend 1–100 phone numbers, bounded before normalization and deduplication. Contacts\nfollow normalized input order; tags=[] means an existing untagged contact, while\nnot_found lists normalized phones with no matching contact. A failed tag read fails\nthe request. Company scope comes from authentication. Shares the cursor-page budget\nof 20 requests per 10 seconds per account.\n\n\n### Parameters\n\n- `phone_numbers: string[]`\n\n### Returns\n\n- `{ contacts: { contact_id: string; phone: string; tags: string[]; }[]; not_found: string[]; status: 'OK'; }`\n\n  - `contacts: { contact_id: string; phone: string; tags: string[]; }[]`\n  - `not_found: string[]`\n  - `status: 'OK'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.contacts.lookup({ phone_numbers: ['x'] });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.contacts.lookup',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.contacts.lookup({ phone_numbers: ['x'] });\n\nconsole.log(response.contacts);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/contacts/lookup \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "phone_numbers": [\n            "x"\n          ]\n        }\'',
      },
      python: {
        method: 'contacts.lookup',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.contacts.lookup(\n    phone_numbers=["x"],\n)\nprint(response.contacts)',
      },
    },
  },
  {
    name: 'create',
    endpoint: '/api/v2/contacts',
    httpMethod: 'post',
    summary: 'Create a contact',
    description:
      'Create a new contact or update existing if update_if_exists is true. For enabled accounts, an explicitly supplied email requires an acknowledgment of the saved value. Creation or earlier updates may commit before an acknowledgment failure returns 503. Check the contact before retrying; a 503 does not guarantee that nothing was saved.',
    stainlessPath: '(resource) contacts > (method) create',
    qualified: 'client.contacts.create',
    params: [
      'number: string;',
      'assigned_to_email?: string;',
      'assignedToEmail?: string;',
      'custom_variables?: object;',
      'email?: string;',
      'first_name?: string;',
      'firstName?: string;',
      'last_name?: string;',
      'lastName?: string;',
      'phone_number?: string;',
      'phoneNumber?: string;',
      'sendblue_number?: string;',
      'sendblueNumber?: string;',
      'tags?: string[];',
      'update_if_exists?: boolean;',
    ],
    response:
      '{ contact?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }; status?: string; }',
    markdown:
      "## create\n\n`client.contacts.create(number: string, assigned_to_email?: string, assignedToEmail?: string, custom_variables?: object, email?: string, first_name?: string, firstName?: string, last_name?: string, lastName?: string, phone_number?: string, phoneNumber?: string, sendblue_number?: string, sendblueNumber?: string, tags?: string[], update_if_exists?: boolean): { contact?: contact; status?: string; }`\n\n**post** `/api/v2/contacts`\n\nCreate a new contact or update existing if update_if_exists is true. For enabled accounts, an explicitly supplied email requires an acknowledgment of the saved value. Creation or earlier updates may commit before an acknowledgment failure returns 503. Check the contact before retrying; a 503 does not guarantee that nothing was saved.\n\n### Parameters\n\n- `number: string`\n  Contact's phone number in E.164 format (preferred)\n\n- `assigned_to_email?: string`\n  Email of assigned user (preferred)\n\n- `assignedToEmail?: string`\n  Email of assigned user (deprecated, use assigned_to_email)\n\n- `custom_variables?: object`\n  Custom key-value pairs. Keys are human-readable labels; new labels are auto-created.\n\n- `email?: string`\n  Contact's own email address. Enabled accounts may send a valid address or null. Surrounding whitespace is trimmed. With update_if_exists, null clears the saved email and omission preserves it. Blank strings and unknown.com addresses are invalid. Disabled accounts and unavailable feature checks ignore this field.\n\n- `first_name?: string`\n  Contact's first name (preferred)\n\n- `firstName?: string`\n  Contact's first name (deprecated, use first_name)\n\n- `last_name?: string`\n  Contact's last name (preferred)\n\n- `lastName?: string`\n  Contact's last name (deprecated, use last_name)\n\n- `phone_number?: string`\n  Contact's phone number (deprecated, use number)\n\n- `phoneNumber?: string`\n  Contact's phone number (deprecated, use number)\n\n- `sendblue_number?: string`\n  Associated Sendblue phone number to send with (preferred)\n\n- `sendblueNumber?: string`\n  Associated Sendblue phone number (deprecated, use sendblue_number)\n\n- `tags?: string[]`\n  Tags for the contact\n\n- `update_if_exists?: boolean`\n  If true, updates the contact if it already exists\n\n### Returns\n\n- `{ contact?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }; status?: string; }`\n\n  - `contact?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst contact = await client.contacts.create({ number: 'number' });\n\nconsole.log(contact);\n```",
    perLanguage: {
      typescript: {
        method: 'client.contacts.create',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst contact = await client.contacts.create({ number: 'number' });\n\nconsole.log(contact.contact);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/contacts \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "number": "number",\n          "custom_variables": {\n            "Lead Source": "Website"\n          },\n          "email": "jane@example.com"\n        }\'',
      },
      python: {
        method: 'contacts.create',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\ncontact = client.contacts.create(\n    number="number",\n)\nprint(contact.contact)',
      },
    },
  },
  {
    name: 'count',
    endpoint: '/api/v2/contacts/count',
    httpMethod: 'get',
    summary: 'Get contact count',
    description: 'Get the total number of contacts',
    stainlessPath: '(resource) contacts > (method) count',
    qualified: 'client.contacts.count',
    response: '{ count?: number; }',
    markdown:
      "## count\n\n`client.contacts.count(): { count?: number; }`\n\n**get** `/api/v2/contacts/count`\n\nGet the total number of contacts\n\n### Returns\n\n- `{ count?: number; }`\n\n  - `count?: number`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.contacts.count();\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.contacts.count',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.contacts.count();\n\nconsole.log(response.count);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/contacts/count \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'contacts.count',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.contacts.count()\nprint(response.count)',
      },
    },
  },
  {
    name: 'verify',
    endpoint: '/api/v2/contacts/verify',
    httpMethod: 'post',
    summary: 'Verify a contact',
    description: 'Send a verification message to a contact',
    stainlessPath: '(resource) contacts > (method) verify',
    qualified: 'client.contacts.verify',
    params: ['number: string;'],
    response: '{ status?: string; }',
    markdown:
      "## verify\n\n`client.contacts.verify(number: string): { status?: string; }`\n\n**post** `/api/v2/contacts/verify`\n\nSend a verification message to a contact\n\n### Parameters\n\n- `number: string`\n  Phone number to verify\n\n### Returns\n\n- `{ status?: string; }`\n\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.contacts.verify({ number: 'number' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.contacts.verify',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.contacts.verify({ number: 'number' });\n\nconsole.log(response.status);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/contacts/verify \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "number": "number"\n        }\'',
      },
      python: {
        method: 'contacts.verify',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.contacts.verify(\n    number="number",\n)\nprint(response.status)',
      },
    },
  },
  {
    name: 'retrieve',
    endpoint: '/api/v2/contacts/{phone_number}',
    httpMethod: 'get',
    summary: 'Get a contact',
    description: 'Retrieve a specific contact by phone number',
    stainlessPath: '(resource) contacts > (method) retrieve',
    qualified: 'client.contacts.retrieve',
    params: ['phone_number: string;'],
    response:
      '{ contact?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }; status?: string; }',
    markdown:
      "## retrieve\n\n`client.contacts.retrieve(phone_number: string): { contact?: contact; status?: string; }`\n\n**get** `/api/v2/contacts/{phone_number}`\n\nRetrieve a specific contact by phone number\n\n### Parameters\n\n- `phone_number: string`\n\n### Returns\n\n- `{ contact?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }; status?: string; }`\n\n  - `contact?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst contact = await client.contacts.retrieve('+1234567890');\n\nconsole.log(contact);\n```",
    perLanguage: {
      typescript: {
        method: 'client.contacts.retrieve',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst contact = await client.contacts.retrieve('+1234567890');\n\nconsole.log(contact.contact);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/contacts/$PHONE_NUMBER \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'contacts.retrieve',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\ncontact = client.contacts.retrieve(\n    "+1234567890",\n)\nprint(contact.contact)',
      },
    },
  },
  {
    name: 'update',
    endpoint: '/api/v2/contacts/{phone_number}',
    httpMethod: 'put',
    summary: 'Update a contact',
    description:
      'Update an existing contact. You may set SMS opt-out with `opt_out` (boolean); it updates the same recipient record used for inbound keyword opt-outs.',
    stainlessPath: '(resource) contacts > (method) update',
    qualified: 'client.contacts.update',
    params: [
      'phone_number: string;',
      'assigned_to_email?: string;',
      'assignedToEmail?: string;',
      'company_name?: string;',
      'companyName?: string;',
      'custom_variables?: object;',
      'email?: string;',
      'first_name?: string;',
      'firstName?: string;',
      'last_name?: string;',
      'lastName?: string;',
      'opt_out?: boolean;',
      'optOut?: boolean;',
      'sendblue_number?: string;',
      'sendblueNumber?: string;',
      'tags?: string[];',
    ],
    response:
      '{ contact?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }; status?: string; }',
    markdown:
      "## update\n\n`client.contacts.update(phone_number: string, assigned_to_email?: string, assignedToEmail?: string, company_name?: string, companyName?: string, custom_variables?: object, email?: string, first_name?: string, firstName?: string, last_name?: string, lastName?: string, opt_out?: boolean, optOut?: boolean, sendblue_number?: string, sendblueNumber?: string, tags?: string[]): { contact?: contact; status?: string; }`\n\n**put** `/api/v2/contacts/{phone_number}`\n\nUpdate an existing contact. You may set SMS opt-out with `opt_out` (boolean); it updates the same recipient record used for inbound keyword opt-outs.\n\n### Parameters\n\n- `phone_number: string`\n\n- `assigned_to_email?: string`\n  Email of assigned user (preferred)\n\n- `assignedToEmail?: string`\n  Deprecated, use assigned_to_email\n\n- `company_name?: string`\n  Company name (preferred)\n\n- `companyName?: string`\n  Deprecated, use company_name\n\n- `custom_variables?: object`\n  Custom key-value pairs. Merged with existing variables (not replaced).\n\n- `email?: string`\n  Contact's own email address. For enabled accounts, send a valid address to set it or null to clear it. Omit the field to preserve its value. Blank strings and unknown.com addresses are invalid. If the feature is disabled or its availability cannot be checked, the API ignores email and processes other fields as usual.\n\n- `first_name?: string`\n  Contact's first name (preferred)\n\n- `firstName?: string`\n  Deprecated, use first_name\n\n- `last_name?: string`\n  Contact's last name (preferred)\n\n- `lastName?: string`\n  Deprecated, use last_name\n\n- `opt_out?: boolean`\n  Whether the contact has opted out of SMS (updates the same recipient record used for inbound keyword opt-outs)\n\n- `optOut?: boolean`\n  Deprecated, use opt_out\n\n- `sendblue_number?: string`\n  Associated Sendblue phone number (preferred)\n\n- `sendblueNumber?: string`\n  Deprecated, use sendblue_number\n\n- `tags?: string[]`\n\n### Returns\n\n- `{ contact?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }; status?: string; }`\n\n  - `contact?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst contact = await client.contacts.update('+1234567890');\n\nconsole.log(contact);\n```",
    perLanguage: {
      typescript: {
        method: 'client.contacts.update',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst contact = await client.contacts.update('+1234567890');\n\nconsole.log(contact.contact);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/contacts/$PHONE_NUMBER \\\n    -X PUT \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "custom_variables": {\n            "Plan": "Premium"\n          },\n          "email": "jane@example.com"\n        }\'',
      },
      python: {
        method: 'contacts.update',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\ncontact = client.contacts.update(\n    phone_number="+1234567890",\n)\nprint(contact.contact)',
      },
    },
  },
  {
    name: 'delete',
    endpoint: '/api/v2/contacts/{phone_number}',
    httpMethod: 'delete',
    summary: 'Delete a contact',
    description:
      'Delete a specific contact. If an earlier delete of the same contact did not finish, repeating the request removes what is left and returns 200.',
    stainlessPath: '(resource) contacts > (method) delete',
    qualified: 'client.contacts.delete',
    params: ['phone_number: string;'],
    response: '{ status?: string; }',
    markdown:
      "## delete\n\n`client.contacts.delete(phone_number: string): { status?: string; }`\n\n**delete** `/api/v2/contacts/{phone_number}`\n\nDelete a specific contact. If an earlier delete of the same contact did not finish, repeating the request removes what is left and returns 200.\n\n### Parameters\n\n- `phone_number: string`\n\n### Returns\n\n- `{ status?: string; }`\n\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst contact = await client.contacts.delete('+1234567890');\n\nconsole.log(contact);\n```",
    perLanguage: {
      typescript: {
        method: 'client.contacts.delete',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst contact = await client.contacts.delete('+1234567890');\n\nconsole.log(contact.status);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/contacts/$PHONE_NUMBER \\\n    -X DELETE \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'contacts.delete',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\ncontact = client.contacts.delete(\n    "+1234567890",\n)\nprint(contact.status)',
      },
    },
  },
  {
    name: 'opt_out',
    endpoint: '/api/v2/contacts/opt-out',
    httpMethod: 'post',
    summary: 'Opt out a contact',
    description:
      'Opt a contact out (or back in) from receiving messages. When a recipient is opted out,\noutbound messages to that number will be blocked.\n\nPass `opted_out: false` to opt a contact back in.\n',
    stainlessPath: '(resource) contacts > (method) opt_out',
    qualified: 'client.contacts.optOut',
    params: ['number: string;', 'opted_out?: boolean;'],
    response: '{ number?: string; opted_out?: boolean; status?: string; }',
    markdown:
      "## opt_out\n\n`client.contacts.optOut(number: string, opted_out?: boolean): { number?: string; opted_out?: boolean; status?: string; }`\n\n**post** `/api/v2/contacts/opt-out`\n\nOpt a contact out (or back in) from receiving messages. When a recipient is opted out,\noutbound messages to that number will be blocked.\n\nPass `opted_out: false` to opt a contact back in.\n\n\n### Parameters\n\n- `number: string`\n  Phone number in E.164 format\n\n- `opted_out?: boolean`\n  Set to false to opt the contact back in (defaults to true)\n\n### Returns\n\n- `{ number?: string; opted_out?: boolean; status?: string; }`\n\n  - `number?: string`\n  - `opted_out?: boolean`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.contacts.optOut({ number: '+14155551234' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.contacts.optOut',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.contacts.optOut({ number: '+14155551234' });\n\nconsole.log(response.number);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/contacts/opt-out \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "number": "+14155551234"\n        }\'',
      },
      python: {
        method: 'contacts.opt_out',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.contacts.opt_out(\n    number="+14155551234",\n)\nprint(response.number)',
      },
    },
  },
  {
    name: 'delete',
    endpoint: '/api/v2/contacts',
    httpMethod: 'delete',
    summary: 'Delete multiple contacts',
    description: 'Delete multiple contacts by their IDs',
    stainlessPath: '(resource) contacts.bulk > (method) delete',
    qualified: 'client.contacts.bulk.delete',
    params: ['contact_ids: string[];'],
    response: '{ amount?: number; status?: string; }',
    markdown:
      "## delete\n\n`client.contacts.bulk.delete(contact_ids: string[]): { amount?: number; status?: string; }`\n\n**delete** `/api/v2/contacts`\n\nDelete multiple contacts by their IDs\n\n### Parameters\n\n- `contact_ids: string[]`\n  Array of phone numbers in E.164 format to delete\n\n### Returns\n\n- `{ amount?: number; status?: string; }`\n\n  - `amount?: number`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst bulk = await client.contacts.bulk.delete({ contact_ids: ['+1234567890', '+0987654321'] });\n\nconsole.log(bulk);\n```",
    perLanguage: {
      typescript: {
        method: 'client.contacts.bulk.delete',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst bulk = await client.contacts.bulk.delete({ contact_ids: ['+1234567890', '+0987654321'] });\n\nconsole.log(bulk.amount);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/contacts \\\n    -X DELETE \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'contacts.bulk.delete',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nbulk = client.contacts.bulk.delete(\n    contact_ids=["+1234567890", "+0987654321"],\n)\nprint(bulk.amount)',
      },
    },
  },
  {
    name: 'create',
    endpoint: '/api/v2/contacts/bulk',
    httpMethod: 'post',
    summary: 'Create multiple contacts',
    description:
      "Create multiple contacts in bulk. HTTP 200 can contain both successful contacts and per-item failures. An enabled item's explicitly supplied email requires a saved-value acknowledgment. A failed item may already have been created or updated before acknowledgment failed; check its saved state before retrying.",
    stainlessPath: '(resource) contacts.bulk > (method) create',
    qualified: 'client.contacts.bulk.create',
    params: [
      'contacts: { phone: string; company_name?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; tags?: string[]; }[];',
    ],
    response:
      "{ contacts?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }[]; failures?: { contact: object; error: string; code?: 'INVALID_PHONE_NUMBER' | 'NO_SENDING_LINE'; error_code?: 'INVALID_PHONE_NUMBER' | 'NO_SENDING_LINE'; }[]; numberOfContactsCreated?: number; status?: string; }",
    markdown:
      "## create\n\n`client.contacts.bulk.create(contacts: { phone: string; company_name?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; tags?: string[]; }[]): { contacts?: contact[]; failures?: object[]; numberOfContactsCreated?: number; status?: string; }`\n\n**post** `/api/v2/contacts/bulk`\n\nCreate multiple contacts in bulk. HTTP 200 can contain both successful contacts and per-item failures. An enabled item's explicitly supplied email requires a saved-value acknowledgment. A failed item may already have been created or updated before acknowledgment failed; check its saved state before retrying.\n\n### Parameters\n\n- `contacts: { phone: string; company_name?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; tags?: string[]; }[]`\n\n### Returns\n\n- `{ contacts?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }[]; failures?: { contact: object; error: string; code?: 'INVALID_PHONE_NUMBER' | 'NO_SENDING_LINE'; error_code?: 'INVALID_PHONE_NUMBER' | 'NO_SENDING_LINE'; }[]; numberOfContactsCreated?: number; status?: string; }`\n\n  - `contacts?: { assigned_to_email?: string; company_name?: string; contact_id?: string; created_at?: string; custom_variables?: object; email?: string; first_name?: string; last_name?: string; opt_out?: boolean; phone?: string; sendblue_number?: string; tags?: string[]; verified?: boolean; }[]`\n  - `failures?: { contact: object; error: string; code?: 'INVALID_PHONE_NUMBER' | 'NO_SENDING_LINE'; error_code?: 'INVALID_PHONE_NUMBER' | 'NO_SENDING_LINE'; }[]`\n  - `numberOfContactsCreated?: number`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst bulk = await client.contacts.bulk.create({ contacts: [{ phone: 'phone' }] });\n\nconsole.log(bulk);\n```",
    perLanguage: {
      typescript: {
        method: 'client.contacts.bulk.create',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst bulk = await client.contacts.bulk.create({ contacts: [{ phone: 'phone' }] });\n\nconsole.log(bulk.contacts);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/contacts/bulk \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "contacts": [\n            {\n              "phone": "phone"\n            }\n          ]\n        }\'',
      },
      python: {
        method: 'contacts.bulk.create',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nbulk = client.contacts.bulk.create(\n    contacts=[{\n        "phone": "phone"\n    }],\n)\nprint(bulk.contacts)',
      },
    },
  },
  {
    name: 'list',
    endpoint: '/api/account/webhooks',
    httpMethod: 'get',
    summary: 'Get webhooks',
    description:
      "Get webhooks configured for the authenticated account.\n\nWith a line-scoped temporary bearer token, this returns receive webhooks for the token's phone numbers.\n",
    stainlessPath: '(resource) webhooks > (method) list',
    qualified: 'client.webhooks.list',
    response:
      "{ rawBodySigningAvailable?: boolean; rawBodySigningSelfService?: boolean; revision?: string; status?: string; supportedTypes?: string[]; webhooks?: { call_completed?: string | object[]; call_log?: string | object[]; contact_created?: string | object[]; contact_profile?: string | object[]; data_deletion_completed?: string | object[]; globalSecret?: string; inbound_call?: string | object[]; line_assigned?: string | object[]; line_blocked?: string | object[]; outbound?: string | object[]; receive?: string | object[]; seat_created?: string | object[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | object[]; verify?: string | object[]; voice_memo_transcription?: string | object[]; }; }",
    markdown:
      "## list\n\n`client.webhooks.list(): { rawBodySigningAvailable?: boolean; rawBodySigningSelfService?: boolean; revision?: string; status?: string; supportedTypes?: string[]; webhooks?: object; }`\n\n**get** `/api/account/webhooks`\n\nGet webhooks configured for the authenticated account.\n\nWith a line-scoped temporary bearer token, this returns receive webhooks for the token's phone numbers.\n\n\n### Returns\n\n- `{ rawBodySigningAvailable?: boolean; rawBodySigningSelfService?: boolean; revision?: string; status?: string; supportedTypes?: string[]; webhooks?: { call_completed?: string | object[]; call_log?: string | object[]; contact_created?: string | object[]; contact_profile?: string | object[]; data_deletion_completed?: string | object[]; globalSecret?: string; inbound_call?: string | object[]; line_assigned?: string | object[]; line_blocked?: string | object[]; outbound?: string | object[]; receive?: string | object[]; seat_created?: string | object[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | object[]; verify?: string | object[]; voice_memo_transcription?: string | object[]; }; }`\n\n  - `rawBodySigningAvailable?: boolean`\n  - `rawBodySigningSelfService?: boolean`\n  - `revision?: string`\n  - `status?: string`\n  - `supportedTypes?: string[]`\n  - `webhooks?: { call_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; call_log?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; contact_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; contact_profile?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; data_deletion_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; globalSecret?: string; inbound_call?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; line_assigned?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; line_blocked?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; outbound?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; receive?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; seat_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; verify?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; voice_memo_transcription?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst webhooks = await client.webhooks.list();\n\nconsole.log(webhooks);\n```",
    perLanguage: {
      typescript: {
        method: 'client.webhooks.list',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst webhooks = await client.webhooks.list();\n\nconsole.log(webhooks.rawBodySigningAvailable);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/account/webhooks \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'webhooks.list',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nwebhooks = client.webhooks.list()\nprint(webhooks.raw_body_signing_available)',
      },
    },
  },
  {
    name: 'create',
    endpoint: '/api/account/webhooks',
    httpMethod: 'post',
    summary: 'Add webhooks',
    description:
      "Add new webhooks to the account. Webhooks are appended to existing ones.\n\nWith a line-scoped temporary bearer token, only receive webhooks can be added. String webhook URLs are\nautomatically scoped to the token's phone numbers; webhook objects must use `sendblue_numbers` within\nthe token's allowed phone numbers.\n",
    stainlessPath: '(resource) webhooks > (method) create',
    qualified: 'client.webhooks.create',
    params: [
      'webhooks: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[];',
      'globalSecret?: string;',
      'type?: string;',
    ],
    response:
      "{ message?: string; rawBodySigningAvailable?: boolean; rawBodySigningSelfService?: boolean; status?: string; webhooks?: { call_completed?: string | object[]; call_log?: string | object[]; contact_created?: string | object[]; contact_profile?: string | object[]; data_deletion_completed?: string | object[]; globalSecret?: string; inbound_call?: string | object[]; line_assigned?: string | object[]; line_blocked?: string | object[]; outbound?: string | object[]; receive?: string | object[]; seat_created?: string | object[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | object[]; verify?: string | object[]; voice_memo_transcription?: string | object[]; }; }",
    markdown:
      "## create\n\n`client.webhooks.create(webhooks: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[], globalSecret?: string, type?: string): { message?: string; rawBodySigningAvailable?: boolean; rawBodySigningSelfService?: boolean; status?: string; webhooks?: object; }`\n\n**post** `/api/account/webhooks`\n\nAdd new webhooks to the account. Webhooks are appended to existing ones.\n\nWith a line-scoped temporary bearer token, only receive webhooks can be added. String webhook URLs are\nautomatically scoped to the token's phone numbers; webhook objects must use `sendblue_numbers` within\nthe token's allowed phone numbers.\n\n\n### Parameters\n\n- `webhooks: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n  Array of webhook URLs or webhook objects\n\n- `globalSecret?: string`\n  Global secret for webhook signature verification\n\n- `type?: string`\n  Type of webhook to add\n\n### Returns\n\n- `{ message?: string; rawBodySigningAvailable?: boolean; rawBodySigningSelfService?: boolean; status?: string; webhooks?: { call_completed?: string | object[]; call_log?: string | object[]; contact_created?: string | object[]; contact_profile?: string | object[]; data_deletion_completed?: string | object[]; globalSecret?: string; inbound_call?: string | object[]; line_assigned?: string | object[]; line_blocked?: string | object[]; outbound?: string | object[]; receive?: string | object[]; seat_created?: string | object[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | object[]; verify?: string | object[]; voice_memo_transcription?: string | object[]; }; }`\n\n  - `message?: string`\n  - `rawBodySigningAvailable?: boolean`\n  - `rawBodySigningSelfService?: boolean`\n  - `status?: string`\n  - `webhooks?: { call_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; call_log?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; contact_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; contact_profile?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; data_deletion_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; globalSecret?: string; inbound_call?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; line_assigned?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; line_blocked?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; outbound?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; receive?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; seat_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; verify?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; voice_memo_transcription?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst webhook = await client.webhooks.create({ webhooks: ['https://example.com'] });\n\nconsole.log(webhook);\n```",
    perLanguage: {
      typescript: {
        method: 'client.webhooks.create',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst webhook = await client.webhooks.create({ webhooks: ['https://example.com'] });\n\nconsole.log(webhook.message);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/account/webhooks \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "webhooks": [\n            "https://example.com"\n          ]\n        }\'',
      },
      python: {
        method: 'webhooks.create',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nwebhook = client.webhooks.create(\n    webhooks=["https://example.com"],\n)\nprint(webhook.message)',
      },
    },
  },
  {
    name: 'update',
    endpoint: '/api/account/webhooks',
    httpMethod: 'put',
    summary: 'Replace webhooks',
    description:
      'Without expectedRevision, replace all subscriptions including omitted types.\nSelf-service mode changes require an unrestricted live credential, the revision\nfrom GET and a matching confirmedSigningMode. Leave the mode unchanged on edits.\nKeep all intended subscriptions and signing keys, including any legacy account\nsecret returned by GET. Omitting a fallback key can leave destinations unsigned.\nWith expectedRevision, reject stale edits and retain unrecognized stored fields.\nA Verify-only update preserves other subscriptions.\n',
    stainlessPath: '(resource) webhooks > (method) update',
    qualified: 'client.webhooks.update',
    params: [
      "webhooks: { call_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; call_log?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; contact_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; contact_profile?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; data_deletion_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; globalSecret?: string; inbound_call?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; line_assigned?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; line_blocked?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; outbound?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; receive?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; seat_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; verify?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; voice_memo_transcription?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; };",
      "confirmedSigningMode?: 'legacy' | 'raw_body_sha256';",
      'expectedRevision?: string;',
    ],
    response:
      "{ message?: string; rawBodySigningAvailable?: boolean; rawBodySigningSelfService?: boolean; revision?: string; status?: string; webhooks?: { call_completed?: string | object[]; call_log?: string | object[]; contact_created?: string | object[]; contact_profile?: string | object[]; data_deletion_completed?: string | object[]; globalSecret?: string; inbound_call?: string | object[]; line_assigned?: string | object[]; line_blocked?: string | object[]; outbound?: string | object[]; receive?: string | object[]; seat_created?: string | object[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | object[]; verify?: string | object[]; voice_memo_transcription?: string | object[]; }; }",
    markdown:
      "## update\n\n`client.webhooks.update(webhooks: { call_completed?: string | object[]; call_log?: string | object[]; contact_created?: string | object[]; contact_profile?: string | object[]; data_deletion_completed?: string | object[]; globalSecret?: string; inbound_call?: string | object[]; line_assigned?: string | object[]; line_blocked?: string | object[]; outbound?: string | object[]; receive?: string | object[]; seat_created?: string | object[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | object[]; verify?: string | object[]; voice_memo_transcription?: string | object[]; }, confirmedSigningMode?: 'legacy' | 'raw_body_sha256', expectedRevision?: string): { message?: string; rawBodySigningAvailable?: boolean; rawBodySigningSelfService?: boolean; revision?: string; status?: string; webhooks?: object; }`\n\n**put** `/api/account/webhooks`\n\nWithout expectedRevision, replace all subscriptions including omitted types.\nSelf-service mode changes require an unrestricted live credential, the revision\nfrom GET and a matching confirmedSigningMode. Leave the mode unchanged on edits.\nKeep all intended subscriptions and signing keys, including any legacy account\nsecret returned by GET. Omitting a fallback key can leave destinations unsigned.\nWith expectedRevision, reject stale edits and retain unrecognized stored fields.\nA Verify-only update preserves other subscriptions.\n\n\n### Parameters\n\n- `webhooks: { call_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; call_log?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; contact_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; contact_profile?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; data_deletion_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; globalSecret?: string; inbound_call?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; line_assigned?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; line_blocked?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; outbound?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; receive?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; seat_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; verify?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; voice_memo_transcription?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; }`\n  - `call_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Webhooks fired once per call when its recording and transcript are final (deduplicate on call_id)\n  - `call_log?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Webhooks for call log events\n  - `contact_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Webhooks for contact created events\n  - `contact_profile?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Webhooks for durable contact-profile publication completion and failure events\n  - `data_deletion_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Signed confirmation that a deletion request's in-scope data was deleted and verified. Every destination must be signed by a per-URL secret, globalSecret or secret; a save that drops the account secret a destination relied on keeps that destination signed with it. Deduplicate by event_id.\n  - `globalSecret?: string`\n    Signing fallback when a destination has no secret\n  - `inbound_call?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Webhooks for inbound call events\n  - `line_assigned?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Webhooks for line assigned events\n  - `line_blocked?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Webhooks for line blocked events\n  - `outbound?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Webhooks for outbound message status updates\n  - `receive?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Webhooks for inbound message events\n  - `seat_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Webhooks for seat created events\n  - `secret?: string`\n    Legacy account signing key used when neither the destination nor globalSecret supplies a key. Preserve this value exactly on replacement.\n  - `signingMode?: 'legacy' | 'raw_body_sha256'`\n    Account-wide signing format. Omission preserves the existing mode.\n  - `typing_indicator?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Webhooks for typing indicator events\n  - `verify?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    One public HTTPS URL for Sendblue Verify events. The server issues the signing secret for\na new URL, keeps it for the same URL and ignores any caller-supplied secret.\n\n  - `voice_memo_transcription?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]`\n    Opt in to voice_memo_transcription.completed and voice_memo_transcription.unavailable. Deduplicate by event_id. Each notification includes message_handle and voice_memo_transcription.\n\n- `confirmedSigningMode?: 'legacy' | 'raw_body_sha256'`\n  For a deliberate self-service switch only. Requires expectedRevision and the same webhooks.signingMode. New self-service raw activations require a global signing key.\n\n- `expectedRevision?: string`\n  Optional webhook revision from GET. Omit for unconditional replacement.\n\n### Returns\n\n- `{ message?: string; rawBodySigningAvailable?: boolean; rawBodySigningSelfService?: boolean; revision?: string; status?: string; webhooks?: { call_completed?: string | object[]; call_log?: string | object[]; contact_created?: string | object[]; contact_profile?: string | object[]; data_deletion_completed?: string | object[]; globalSecret?: string; inbound_call?: string | object[]; line_assigned?: string | object[]; line_blocked?: string | object[]; outbound?: string | object[]; receive?: string | object[]; seat_created?: string | object[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | object[]; verify?: string | object[]; voice_memo_transcription?: string | object[]; }; }`\n\n  - `message?: string`\n  - `rawBodySigningAvailable?: boolean`\n  - `rawBodySigningSelfService?: boolean`\n  - `revision?: string`\n  - `status?: string`\n  - `webhooks?: { call_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; call_log?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; contact_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; contact_profile?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; data_deletion_completed?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; globalSecret?: string; inbound_call?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; line_assigned?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; line_blocked?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; outbound?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; receive?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; seat_created?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; secret?: string; signingMode?: 'legacy' | 'raw_body_sha256'; typing_indicator?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; verify?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; voice_memo_transcription?: string | { url: string; secret?: string; sendblue_numbers?: string[]; }[]; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst webhook = await client.webhooks.update({ webhooks: {} });\n\nconsole.log(webhook);\n```",
    perLanguage: {
      typescript: {
        method: 'client.webhooks.update',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst webhook = await client.webhooks.update({ webhooks: {} });\n\nconsole.log(webhook.message);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/account/webhooks \\\n    -X PUT \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "webhooks": {}\n        }\'',
      },
      python: {
        method: 'webhooks.update',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nwebhook = client.webhooks.update(\n    webhooks={},\n)\nprint(webhook.message)',
      },
    },
  },
  {
    name: 'delete',
    endpoint: '/api/account/webhooks',
    httpMethod: 'delete',
    summary: 'Delete webhooks',
    description:
      "Delete specific webhooks from the account.\n\nWith a line-scoped temporary bearer token, this can only remove receive webhooks for the token's phone\nnumbers.\n",
    stainlessPath: '(resource) webhooks > (method) delete',
    qualified: 'client.webhooks.delete',
    params: ['webhooks: string[];', 'type?: string;'],
    response: '{ message?: string; status?: string; }',
    markdown:
      "## delete\n\n`client.webhooks.delete(webhooks: string[], type?: string): { message?: string; status?: string; }`\n\n**delete** `/api/account/webhooks`\n\nDelete specific webhooks from the account.\n\nWith a line-scoped temporary bearer token, this can only remove receive webhooks for the token's phone\nnumbers.\n\n\n### Parameters\n\n- `webhooks: string[]`\n  Array of webhook URLs to delete\n\n- `type?: string`\n  Type of webhook to delete from\n\n### Returns\n\n- `{ message?: string; status?: string; }`\n\n  - `message?: string`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst webhook = await client.webhooks.delete({ webhooks: ['https://example.com'] });\n\nconsole.log(webhook);\n```",
    perLanguage: {
      typescript: {
        method: 'client.webhooks.delete',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst webhook = await client.webhooks.delete({ webhooks: ['https://example.com'] });\n\nconsole.log(webhook.message);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/account/webhooks \\\n    -X DELETE \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'webhooks.delete',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nwebhook = client.webhooks.delete(\n    webhooks=["https://example.com"],\n)\nprint(webhook.message)',
      },
    },
  },
  {
    name: 'send',
    endpoint: '/api/send-carousel',
    httpMethod: 'post',
    summary: 'Send a carousel message',
    description:
      'Send a swipeable carousel of 2 to 20 HTTPS media URLs to either a single recipient (`number`) or an iMessage group (`group_id` or `numbers`).\n1:1 carousels require a V2/V3 Mac line. Group carousels require a V3 Mac line (`v3-*`). For sending a single image, use `/api/send-message` or `/api/send-group-message` with `media_url` instead.\n',
    stainlessPath: '(resource) send_carousel > (method) send',
    qualified: 'client.sendCarousel.send',
    params: [
      'from_number: string;',
      'media_urls: string[];',
      'content?: string;',
      'group_id?: string;',
      'metadata?: object;',
      'number?: string;',
      'numbers?: string[];',
      'reply_to?: { message_handle: string; part_index?: number; };',
      'seat_id?: string;',
      'send_style?: string;',
      'status_callback?: string;',
      "text_formatting?: { length: number; start: number; styles: 'bold' | 'italic' | 'underline' | 'strikethrough'[]; }[];",
      'Idempotency-Key?: string;',
    ],
    response:
      '{ accountEmail?: string; from_number?: string; is_outbound?: boolean; media_url?: string; message_handle?: string; message_type?: string; number?: string; reply_to?: { message_handle: string; part_index?: number; }; status?: string; thread_originator?: { message_handle: string; part?: string; }; }',
    markdown:
      "## send\n\n`client.sendCarousel.send(from_number: string, media_urls: string[], content?: string, group_id?: string, metadata?: object, number?: string, numbers?: string[], reply_to?: { message_handle: string; part_index?: number; }, seat_id?: string, send_style?: string, status_callback?: string, text_formatting?: { length: number; start: number; styles: 'bold' | 'italic' | 'underline' | 'strikethrough'[]; }[], Idempotency-Key?: string): { accountEmail?: string; from_number?: string; is_outbound?: boolean; media_url?: string; message_handle?: string; message_type?: string; number?: string; reply_to?: object; status?: string; thread_originator?: object; }`\n\n**post** `/api/send-carousel`\n\nSend a swipeable carousel of 2 to 20 HTTPS media URLs to either a single recipient (`number`) or an iMessage group (`group_id` or `numbers`).\n1:1 carousels require a V2/V3 Mac line. Group carousels require a V3 Mac line (`v3-*`). For sending a single image, use `/api/send-message` or `/api/send-group-message` with `media_url` instead.\n\n\n### Parameters\n\n- `from_number: string`\n  Your Sendblue phone number in E.164 format (Mac line for 1:1; V3 Mac line for group carousels)\n\n- `media_urls: string[]`\n  Array of HTTPS image URLs to send as a carousel (2-20 items)\n\n- `content?: string`\n  Optional caption; formatting ranges index this exact text.\n\n- `group_id?: string`\n  Existing group ID for a group carousel (requires a V3 Mac line; mutually exclusive with `number`)\n\n- `metadata?: object`\n  Additional metadata to attach to the message\n\n- `number?: string`\n  Recipient phone number in E.164 format for a 1:1 carousel (mutually exclusive with `group_id`/`numbers`)\n\n- `numbers?: string[]`\n  Array of recipient phone numbers in E.164 format for a group carousel (requires a V3 Mac line; mutually exclusive with `number`)\n\n- `reply_to?: { message_handle: string; part_index?: number; }`\n  Immediate parent of an iMessage inline reply. The target must belong to the same\naccount, conversation, and sending line. In a group, any of your lines that is a member\ncan also reply to a message another of your lines received or sent. Wait until a\nmessage you sent has status `SENT` or `DELIVERED` before you reply to it.\n\n  - `message_handle: string`\n    Public handle of the immediate parent message\n  - `part_index?: number`\n    Advanced override for a known part of a multipart target. Omit this in normal\nreply requests and never guess it; requests default to 0. When replying to an\nattachment represented by its own webhook, use that webhook's `message_handle`\nand omit `part_index` so Sendblue can use the stored authoritative part.\nResponses omit it when no authoritative immediate-parent part is available.\n\n\n- `seat_id?: string`\n  Optional. Identifies the seat (user) sending the carousel so it is\nattributed to a specific rep. Accepts either the seat UUID or the\nFirebase Auth subject. When provided, `sender_email` is auto-populated\non the message record and webhook payloads. Returns 400 if the seat is\nnot found.\n\n\n- `send_style?: string`\n  The iMessage expressive message style\n\n- `status_callback?: string`\n  Webhook URL that receives message status updates\n\n- `text_formatting?: { length: number; start: number; styles: 'bold' | 'italic' | 'underline' | 'strikethrough'[]; }[]`\n  Optional additive native text styles indexed in UTF-16 code units of the exact submitted content.\nEmpty array retains the ordinary plain-text path. Ranges cannot split surrogate pairs.\nRequires an updated V2 Mac worker/native helper, macOS 15+ and an existing native iMessage path.\nOther transports, older workers/hosts and AppleScript paths remain plain text; routing and fallback policy do not change.\nCannot be combined with app_card. Recipient rendering requires compatible Apple Messages.\n\n\n- `Idempotency-Key?: string`\n\n### Returns\n\n- `{ accountEmail?: string; from_number?: string; is_outbound?: boolean; media_url?: string; message_handle?: string; message_type?: string; number?: string; reply_to?: { message_handle: string; part_index?: number; }; status?: string; thread_originator?: { message_handle: string; part?: string; }; }`\n\n  - `accountEmail?: string`\n  - `from_number?: string`\n  - `is_outbound?: boolean`\n  - `media_url?: string`\n  - `message_handle?: string`\n  - `message_type?: string`\n  - `number?: string`\n  - `reply_to?: { message_handle: string; part_index?: number; }`\n  - `status?: string`\n  - `thread_originator?: { message_handle: string; part?: string; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.sendCarousel.send({ from_number: '+19998887777', media_urls: ['https://example.com/image1.jpg', 'https://example.com/image2.jpg', 'https://example.com/image3.jpg'] });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.sendCarousel.send',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.sendCarousel.send({\n  from_number: '+19998887777',\n  media_urls: [\n    'https://example.com/image1.jpg',\n    'https://example.com/image2.jpg',\n    'https://example.com/image3.jpg',\n  ],\n});\n\nconsole.log(response.accountEmail);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/send-carousel \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "from_number": "+19998887777",\n          "media_urls": [\n            "https://example.com/image1.jpg",\n            "https://example.com/image2.jpg",\n            "https://example.com/image3.jpg"\n          ],\n          "group_id": "group_123456",\n          "number": "+19998887777",\n          "numbers": [\n            "+19998887777",\n            "+18887776666"\n          ],\n          "seat_id": "550e8400-e29b-41d4-a716-446655440000",\n          "send_style": "celebration",\n          "status_callback": "https://example.com/webhook"\n        }\'',
      },
      python: {
        method: 'send_carousel.send',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.send_carousel.send(\n    from_number="+19998887777",\n    media_urls=["https://example.com/image1.jpg", "https://example.com/image2.jpg", "https://example.com/image3.jpg"],\n)\nprint(response.account_email)',
      },
    },
  },
  {
    name: 'get_code',
    endpoint: '/api/v2/totp/code/{secret_id}',
    httpMethod: 'get',
    summary: 'Get current TOTP code',
    description:
      'Generate the current 6- or 8-digit TOTP code for a stored secret, along with how many seconds remain until it rotates.',
    stainlessPath: '(resource) v2.totp > (method) get_code',
    qualified: 'client.v2.totp.getCode',
    params: ['secret_id: string;'],
    response: '{ code?: string; expires_in?: number; status?: string; }',
    markdown:
      "## get_code\n\n`client.v2.totp.getCode(secret_id: string): { code?: string; expires_in?: number; status?: string; }`\n\n**get** `/api/v2/totp/code/{secret_id}`\n\nGenerate the current 6- or 8-digit TOTP code for a stored secret, along with how many seconds remain until it rotates.\n\n### Parameters\n\n- `secret_id: string`\n\n### Returns\n\n- `{ code?: string; expires_in?: number; status?: string; }`\n\n  - `code?: string`\n  - `expires_in?: number`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.v2.totp.getCode('550e8400-e29b-41d4-a716-446655440000');\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.totp.getCode',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.v2.totp.getCode('550e8400-e29b-41d4-a716-446655440000');\n\nconsole.log(response.code);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/totp/code/$SECRET_ID \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'v2.totp.get_code',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.v2.totp.get_code(\n    "550e8400-e29b-41d4-a716-446655440000",\n)\nprint(response.code)',
      },
    },
  },
  {
    name: 'create',
    endpoint: '/api/v2/totp/secrets',
    httpMethod: 'post',
    summary: 'Register a TOTP secret',
    description:
      'Store an encrypted TOTP secret for your account. Agents can use this instead of a phone-based authenticator app.\n\nProvide either:\n- A `uri` (the `otpauth://` URI from a QR code scan), which auto-populates all fields\n- A base32 `secret` with optional `label`, `issuer`, `algorithm`, `digits`, and `period`\n',
    stainlessPath: '(resource) v2.totp.secrets > (method) create',
    qualified: 'client.v2.totp.secrets.create',
    params: [
      "algorithm?: 'SHA1' | 'SHA256' | 'SHA512';",
      'digits?: 6 | 8;',
      'issuer?: string;',
      'label?: string;',
      'period?: number;',
      'secret?: string;',
      'uri?: string;',
    ],
    response:
      "{ status?: string; totp_secret?: { id?: string; algorithm?: 'SHA1' | 'SHA256' | 'SHA512'; created_at?: string; digits?: number; issuer?: string; label?: string; period?: number; secret?: string; }; }",
    markdown:
      "## create\n\n`client.v2.totp.secrets.create(algorithm?: 'SHA1' | 'SHA256' | 'SHA512', digits?: 6 | 8, issuer?: string, label?: string, period?: number, secret?: string, uri?: string): { status?: string; totp_secret?: object; }`\n\n**post** `/api/v2/totp/secrets`\n\nStore an encrypted TOTP secret for your account. Agents can use this instead of a phone-based authenticator app.\n\nProvide either:\n- A `uri` (the `otpauth://` URI from a QR code scan), which auto-populates all fields\n- A base32 `secret` with optional `label`, `issuer`, `algorithm`, `digits`, and `period`\n\n\n### Parameters\n\n- `algorithm?: 'SHA1' | 'SHA256' | 'SHA512'`\n  Hash algorithm\n\n- `digits?: 6 | 8`\n  Code length\n\n- `issuer?: string`\n  Service name (e.g. \"GitHub\", \"Google\")\n\n- `label?: string`\n  Human-readable label for this secret (e.g. \"GitHub - agent@example.com\"). Required unless `uri` is provided.\n\n- `period?: number`\n  Rotation period in seconds\n\n- `secret?: string`\n  Base32-encoded TOTP secret. Omit to auto-generate one.\n\n- `uri?: string`\n  Full `otpauth://totp/...` URI from a QR code. Overrides all other fields if provided.\n\n### Returns\n\n- `{ status?: string; totp_secret?: { id?: string; algorithm?: 'SHA1' | 'SHA256' | 'SHA512'; created_at?: string; digits?: number; issuer?: string; label?: string; period?: number; secret?: string; }; }`\n\n  - `status?: string`\n  - `totp_secret?: { id?: string; algorithm?: 'SHA1' | 'SHA256' | 'SHA512'; created_at?: string; digits?: number; issuer?: string; label?: string; period?: number; secret?: string; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst secret = await client.v2.totp.secrets.create();\n\nconsole.log(secret);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.totp.secrets.create',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst secret = await client.v2.totp.secrets.create();\n\nconsole.log(secret.status);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/totp/secrets \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "issuer": "GitHub",\n          "label": "GitHub - agent@example.com",\n          "secret": "JBSWY3DPEHPK3PXP",\n          "uri": "otpauth://totp/GitHub:agent%40example.com?secret=JBSWY3DPEHPK3PXP&issuer=GitHub"\n        }\'',
      },
      python: {
        method: 'v2.totp.secrets.create',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nsecret = client.v2.totp.secrets.create()\nprint(secret.status)',
      },
    },
  },
  {
    name: 'list',
    endpoint: '/api/v2/totp/secrets',
    httpMethod: 'get',
    summary: 'List TOTP secrets',
    description:
      'List all stored TOTP secrets for the account. The encrypted secret values are never returned.',
    stainlessPath: '(resource) v2.totp.secrets > (method) list',
    qualified: 'client.v2.totp.secrets.list',
    response:
      "{ status?: string; totp_secrets?: { id?: string; algorithm?: 'SHA1' | 'SHA256' | 'SHA512'; created_at?: string; digits?: number; issuer?: string; label?: string; period?: number; secret?: string; }[]; }",
    markdown:
      "## list\n\n`client.v2.totp.secrets.list(): { status?: string; totp_secrets?: object[]; }`\n\n**get** `/api/v2/totp/secrets`\n\nList all stored TOTP secrets for the account. The encrypted secret values are never returned.\n\n### Returns\n\n- `{ status?: string; totp_secrets?: { id?: string; algorithm?: 'SHA1' | 'SHA256' | 'SHA512'; created_at?: string; digits?: number; issuer?: string; label?: string; period?: number; secret?: string; }[]; }`\n\n  - `status?: string`\n  - `totp_secrets?: { id?: string; algorithm?: 'SHA1' | 'SHA256' | 'SHA512'; created_at?: string; digits?: number; issuer?: string; label?: string; period?: number; secret?: string; }[]`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst secrets = await client.v2.totp.secrets.list();\n\nconsole.log(secrets);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.totp.secrets.list',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst secrets = await client.v2.totp.secrets.list();\n\nconsole.log(secrets.status);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/totp/secrets \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'v2.totp.secrets.list',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nsecrets = client.v2.totp.secrets.list()\nprint(secrets.status)',
      },
    },
  },
  {
    name: 'delete',
    endpoint: '/api/v2/totp/secrets/{secret_id}',
    httpMethod: 'delete',
    summary: 'Delete a TOTP secret',
    description: 'Permanently delete a stored TOTP secret.',
    stainlessPath: '(resource) v2.totp.secrets > (method) delete',
    qualified: 'client.v2.totp.secrets.delete',
    params: ['secret_id: string;'],
    response: '{ status?: string; }',
    markdown:
      "## delete\n\n`client.v2.totp.secrets.delete(secret_id: string): { status?: string; }`\n\n**delete** `/api/v2/totp/secrets/{secret_id}`\n\nPermanently delete a stored TOTP secret.\n\n### Parameters\n\n- `secret_id: string`\n\n### Returns\n\n- `{ status?: string; }`\n\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst secret = await client.v2.totp.secrets.delete('550e8400-e29b-41d4-a716-446655440000');\n\nconsole.log(secret);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.totp.secrets.delete',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst secret = await client.v2.totp.secrets.delete('550e8400-e29b-41d4-a716-446655440000');\n\nconsole.log(secret.status);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/totp/secrets/$SECRET_ID \\\n    -X DELETE \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'v2.totp.secrets.delete',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nsecret = client.v2.totp.secrets.delete(\n    "550e8400-e29b-41d4-a716-446655440000",\n)\nprint(secret.status)',
      },
    },
  },
  {
    name: 'create',
    endpoint: '/api/v2/seats',
    httpMethod: 'post',
    summary: 'Create a teammate',
    description:
      'Seat writes are disabled by default. Use the current live API keys for an enabled company.\nSend an `Idempotency-Key` UUID. Save it with the request and reuse it for retries.\nCreate one member, optionally set their call forwarding number, and choose whether\nto send an invitation email. The seat can exist even if email delivery fails.\nUse the returned `seat_id` for later changes.\n',
    stainlessPath: '(resource) v2.seats > (method) create',
    qualified: 'client.v2.seats.create',
    params: [
      'email: string;',
      'Idempotency-Key: string;',
      'forwarding_number?: string;',
      "role?: 'member';",
      'send_invitation?: boolean;',
    ],
    response:
      "{ seat: { email: string; forwarding_number: string; invitation_email_delivery: 'sent' | 'queued' | 'skipped' | 'failed' | 'unknown'; seat_id: string; }; status: 'OK'; }",
    markdown:
      "## create\n\n`client.v2.seats.create(email: string, Idempotency-Key: string, forwarding_number?: string, role?: 'member', send_invitation?: boolean): { seat: object; status: 'OK'; }`\n\n**post** `/api/v2/seats`\n\nSeat writes are disabled by default. Use the current live API keys for an enabled company.\nSend an `Idempotency-Key` UUID. Save it with the request and reuse it for retries.\nCreate one member, optionally set their call forwarding number, and choose whether\nto send an invitation email. The seat can exist even if email delivery fails.\nUse the returned `seat_id` for later changes.\n\n\n### Parameters\n\n- `email: string`\n\n- `Idempotency-Key: string`\n\n- `forwarding_number?: string`\n  Individual forwarding destination in E.164 format. Omit to leave it unset.\n\n- `role?: 'member'`\n\n- `send_invitation?: boolean`\n  Set to false to create the seat without sending an invitation email.\n\n### Returns\n\n- `{ seat: { email: string; forwarding_number: string; invitation_email_delivery: 'sent' | 'queued' | 'skipped' | 'failed' | 'unknown'; seat_id: string; }; status: 'OK'; }`\n\n  - `seat: { email: string; forwarding_number: string; invitation_email_delivery: 'sent' | 'queued' | 'skipped' | 'failed' | 'unknown'; seat_id: string; }`\n  - `status: 'OK'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst seat = await client.v2.seats.create({ email: 'rep@example.com', 'Idempotency-Key': '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' });\n\nconsole.log(seat);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.seats.create',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst seat = await client.v2.seats.create({\n  email: 'rep@example.com',\n  'Idempotency-Key': '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',\n});\n\nconsole.log(seat.seat);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/seats \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "email": "rep@example.com",\n          "forwarding_number": "+12125550123"\n        }\'',
      },
      python: {
        method: 'v2.seats.create',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nseat = client.v2.seats.create(\n    email="rep@example.com",\n    idempotency_key="182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e",\n)\nprint(seat.seat)',
      },
    },
  },
  {
    name: 'list',
    endpoint: '/api/v2/seats',
    httpMethod: 'get',
    summary: 'List seats',
    description:
      'Retrieve a list of seats (users) for the authenticated company. Use the returned `seat_id`\nvalues when sending messages with the `seat_id` parameter to attribute activity to a specific rep.\n',
    stainlessPath: '(resource) v2.seats > (method) list',
    qualified: 'client.v2.seats.list',
    params: ['email?: string;', 'limit?: number;', 'offset?: number;'],
    response:
      '{ account?: string; created_at?: string; email?: string; first_name?: string; forwarding_number?: string; last_name?: string; seat_id?: string; }[]',
    markdown:
      "## list\n\n`client.v2.seats.list(email?: string, limit?: number, offset?: number): { account?: string; created_at?: string; email?: string; first_name?: string; forwarding_number?: string; last_name?: string; seat_id?: string; }[]`\n\n**get** `/api/v2/seats`\n\nRetrieve a list of seats (users) for the authenticated company. Use the returned `seat_id`\nvalues when sending messages with the `seat_id` parameter to attribute activity to a specific rep.\n\n\n### Parameters\n\n- `email?: string`\n  Optional exact-match filter on seat email\n\n- `limit?: number`\n  Maximum number of seats to return\n\n- `offset?: number`\n  Number of seats to skip\n\n### Returns\n\n- `{ account?: string; created_at?: string; email?: string; first_name?: string; forwarding_number?: string; last_name?: string; seat_id?: string; }[]`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst seats = await client.v2.seats.list();\n\nconsole.log(seats);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.seats.list',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst seats = await client.v2.seats.list();\n\nconsole.log(seats);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/seats \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'v2.seats.list',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nseats = client.v2.seats.list()\nprint(seats)',
      },
    },
  },
  {
    name: 'count',
    endpoint: '/api/v2/seats/count',
    httpMethod: 'get',
    summary: 'Get seat count',
    description: 'Returns the number of seats for the authenticated company.',
    stainlessPath: '(resource) v2.seats > (method) count',
    qualified: 'client.v2.seats.count',
    params: ['email?: string;'],
    response: '{ count?: number; }',
    markdown:
      "## count\n\n`client.v2.seats.count(email?: string): { count?: number; }`\n\n**get** `/api/v2/seats/count`\n\nReturns the number of seats for the authenticated company.\n\n### Parameters\n\n- `email?: string`\n  Optional exact-match filter on seat email\n\n### Returns\n\n- `{ count?: number; }`\n\n  - `count?: number`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.v2.seats.count();\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.seats.count',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.v2.seats.count();\n\nconsole.log(response.count);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/seats/count \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'v2.seats.count',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.v2.seats.count()\nprint(response.count)',
      },
    },
  },
  {
    name: 'retrieve',
    endpoint: '/api/v2/seats/{seat_id}',
    httpMethod: 'get',
    summary: 'Get a seat',
    description:
      'Retrieve a single seat by either its UUID or its Firebase Auth subject.\nBoth identifiers resolve to the same seat.\n',
    stainlessPath: '(resource) v2.seats > (method) retrieve',
    qualified: 'client.v2.seats.retrieve',
    params: ['seat_id: string;'],
    response:
      '{ seat?: { account?: string; created_at?: string; email?: string; first_name?: string; forwarding_number?: string; last_name?: string; seat_id?: string; }; status?: string; }',
    markdown:
      "## retrieve\n\n`client.v2.seats.retrieve(seat_id: string): { seat?: object; status?: string; }`\n\n**get** `/api/v2/seats/{seat_id}`\n\nRetrieve a single seat by either its UUID or its Firebase Auth subject.\nBoth identifiers resolve to the same seat.\n\n\n### Parameters\n\n- `seat_id: string`\n\n### Returns\n\n- `{ seat?: { account?: string; created_at?: string; email?: string; first_name?: string; forwarding_number?: string; last_name?: string; seat_id?: string; }; status?: string; }`\n\n  - `seat?: { account?: string; created_at?: string; email?: string; first_name?: string; forwarding_number?: string; last_name?: string; seat_id?: string; }`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst seat = await client.v2.seats.retrieve('seat_id');\n\nconsole.log(seat);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.seats.retrieve',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst seat = await client.v2.seats.retrieve('seat_id');\n\nconsole.log(seat.seat);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/seats/$SEAT_ID \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'v2.seats.retrieve',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nseat = client.v2.seats.retrieve(\n    "seat_id",\n)\nprint(seat.seat)',
      },
    },
  },
  {
    name: 'update',
    endpoint: '/api/v2/seats/{seat_id}',
    httpMethod: 'patch',
    summary: "Set or clear a teammate's forwarding number",
    description:
      "Seat writes are disabled by default. Use the current live API keys for an enabled company.\nSend an `Idempotency-Key` UUID. Save it with the request and reuse it for retries.\nThis changes the destination for calls routed to the assigned teammate.\nIt leaves the Sendblue line's fallback number and the company's forwarding settings unchanged.\n",
    stainlessPath: '(resource) v2.seats > (method) update',
    qualified: 'client.v2.seats.update',
    params: ['seat_id: string;', 'forwarding_number: string;', 'Idempotency-Key: string;'],
    response: "{ seat: { email: string; forwarding_number: string; seat_id: string; }; status: 'OK'; }",
    markdown:
      "## update\n\n`client.v2.seats.update(seat_id: string, forwarding_number: string, Idempotency-Key: string): { seat: object; status: 'OK'; }`\n\n**patch** `/api/v2/seats/{seat_id}`\n\nSeat writes are disabled by default. Use the current live API keys for an enabled company.\nSend an `Idempotency-Key` UUID. Save it with the request and reuse it for retries.\nThis changes the destination for calls routed to the assigned teammate.\nIt leaves the Sendblue line's fallback number and the company's forwarding settings unchanged.\n\n\n### Parameters\n\n- `seat_id: string`\n\n- `forwarding_number: string`\n  Use E.164 format to set the destination or JSON null to clear it.\n\n- `Idempotency-Key: string`\n\n### Returns\n\n- `{ seat: { email: string; forwarding_number: string; seat_id: string; }; status: 'OK'; }`\n\n  - `seat: { email: string; forwarding_number: string; seat_id: string; }`\n  - `status: 'OK'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst seat = await client.v2.seats.update('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', { forwarding_number: '+12125550124', 'Idempotency-Key': '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' });\n\nconsole.log(seat);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.seats.update',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst seat = await client.v2.seats.update('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {\n  forwarding_number: '+12125550124',\n  'Idempotency-Key': '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',\n});\n\nconsole.log(seat.seat);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/seats/$SEAT_ID \\\n    -X PATCH \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "forwarding_number": "+12125550124"\n        }\'',
      },
      python: {
        method: 'v2.seats.update',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nseat = client.v2.seats.update(\n    seat_id="182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e",\n    forwarding_number="+12125550124",\n    idempotency_key="182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e",\n)\nprint(seat.seat)',
      },
    },
  },
  {
    name: 'retrieve',
    endpoint: '/api/v2/groups/{group_id}',
    httpMethod: 'get',
    summary: 'Get group membership',
    description: 'Retrieve the current complete membership for a group owned by the authenticated account.',
    stainlessPath: '(resource) v2.groups > (method) retrieve',
    qualified: 'client.v2.groups.retrieve',
    params: ['group_id: string;'],
    response:
      "{ data?: { created_at?: string; group_id?: string; group_name?: string; group_photo?: object; latest_comm_at?: string; latest_message_id?: string; participant_numbers?: string[]; participants?: { contact_id?: string; handle?: string; name?: string; participant_id?: string; phone?: string; seat_id?: string; type?: 'contact' | 'seat'; }[]; updated_at?: string; worker_group_id?: string; }; status?: string; }",
    markdown:
      "## retrieve\n\n`client.v2.groups.retrieve(group_id: string): { data?: object; status?: string; }`\n\n**get** `/api/v2/groups/{group_id}`\n\nRetrieve the current complete membership for a group owned by the authenticated account.\n\n### Parameters\n\n- `group_id: string`\n  Modern sb_group_* identifiers and legacy *_group_id_* identifiers are supported.\n\n### Returns\n\n- `{ data?: { created_at?: string; group_id?: string; group_name?: string; group_photo?: object; latest_comm_at?: string; latest_message_id?: string; participant_numbers?: string[]; participants?: { contact_id?: string; handle?: string; name?: string; participant_id?: string; phone?: string; seat_id?: string; type?: 'contact' | 'seat'; }[]; updated_at?: string; worker_group_id?: string; }; status?: string; }`\n\n  - `data?: { created_at?: string; group_id?: string; group_name?: string; group_photo?: { photo_guid: string; url: string; }; latest_comm_at?: string; latest_message_id?: string; participant_numbers?: string[]; participants?: { contact_id?: string; handle?: string; name?: string; participant_id?: string; phone?: string; seat_id?: string; type?: 'contact' | 'seat'; }[]; updated_at?: string; worker_group_id?: string; }`\n  - `status?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst group = await client.v2.groups.retrieve('sb_group_608acc54-d0d7-4b41-8092-9ff6e1e70455');\n\nconsole.log(group);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.groups.retrieve',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst group = await client.v2.groups.retrieve('sb_group_608acc54-d0d7-4b41-8092-9ff6e1e70455');\n\nconsole.log(group.data);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/groups/$GROUP_ID \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'v2.groups.retrieve',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\ngroup = client.v2.groups.retrieve(\n    "sb_group_608acc54-d0d7-4b41-8092-9ff6e1e70455",\n)\nprint(group.data)',
      },
    },
  },
  {
    name: 'rename',
    endpoint: '/api/v2/groups/{group_id}/name',
    httpMethod: 'post',
    summary: 'Rename or clear an iMessage group',
    description:
      "Changes the Apple-visible name of an existing iMessage group and waits for the\nSendblue line to verify the resulting state. Pass `null` or an empty string to\nclear the name. The verified value is persisted as the group's `group_name`.\n\nThe group must already have an iMessage chat, and the Sendblue line serving it\nmust be online and support group name changes. Failed requests are not replayed\nautomatically; retrying the same desired state is safe.\n\nBy default an eligible Sendblue line in the group is selected automatically.\nPass `from_number` to require a specific Sendblue line: it must have an\niMessage mapping for this group, and if that line cannot act the request\nfails without falling back to another line. The success response reports the\nline that performed the change as `from_number`.\n",
    stainlessPath: '(resource) v2.groups > (method) rename',
    qualified: 'client.v2.groups.rename',
    params: ['group_id: string;', 'group_name: string;', 'from_number?: string;'],
    response: "{ data: { from_number: string; group_id: string; group_name: string; }; status: 'OK'; }",
    markdown:
      "## rename\n\n`client.v2.groups.rename(group_id: string, group_name: string, from_number?: string): { data: object; status: 'OK'; }`\n\n**post** `/api/v2/groups/{group_id}/name`\n\nChanges the Apple-visible name of an existing iMessage group and waits for the\nSendblue line to verify the resulting state. Pass `null` or an empty string to\nclear the name. The verified value is persisted as the group's `group_name`.\n\nThe group must already have an iMessage chat, and the Sendblue line serving it\nmust be online and support group name changes. Failed requests are not replayed\nautomatically; retrying the same desired state is safe.\n\nBy default an eligible Sendblue line in the group is selected automatically.\nPass `from_number` to require a specific Sendblue line: it must have an\niMessage mapping for this group, and if that line cannot act the request\nfails without falling back to another line. The success response reports the\nline that performed the change as `from_number`.\n\n\n### Parameters\n\n- `group_id: string`\n\n- `group_name: string`\n  New group name; whitespace-only values are rejected, while null or an empty string clears it\n\n- `from_number?: string`\n  Sendblue line that must perform the change; it must have an iMessage mapping for this group, and no other line is used if it cannot act. Omit or pass null for automatic selection\n\n### Returns\n\n- `{ data: { from_number: string; group_id: string; group_name: string; }; status: 'OK'; }`\n\n  - `data: { from_number: string; group_id: string; group_name: string; }`\n  - `status: 'OK'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.v2.groups.rename('sb_group_608acc54-d0d7-4b41-8092-9ff6e1e70455', { group_name: 'Project Falcon' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.groups.rename',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.v2.groups.rename('sb_group_608acc54-d0d7-4b41-8092-9ff6e1e70455', {\n  group_name: 'Project Falcon',\n});\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/groups/$GROUP_ID/name \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "group_name": "Project Falcon",\n          "from_number": "+15551234567"\n        }\'',
      },
      python: {
        method: 'v2.groups.rename',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.v2.groups.rename(\n    group_id="sb_group_608acc54-d0d7-4b41-8092-9ff6e1e70455",\n    group_name="Project Falcon",\n)\nprint(response.data)',
      },
    },
  },
  {
    name: 'set_photo',
    endpoint: '/api/v2/groups/{group_id}/photo',
    httpMethod: 'post',
    summary: 'Set or clear an iMessage group photo',
    description:
      "Sets the Apple-visible photo of an existing iMessage group and waits for the\nSendblue line to verify the resulting device state. Pass `null` to clear the\nphoto. A set is verified only when the device-created photo transfer becomes\nthe chat's current photo; the verified photo is then persisted with\nthe group and returned on group retrieval with an image URL.\n\nSet the photo with either a JSON `photo_url` or raw image bytes in the `file`\nfield of a multipart form. Images must be JPEG, PNG, or GIF, at most\n5 MB, and no more than 25 million aggregate decoded pixels. URL images\nmust use a direct, publicly resolvable https URL; redirects\nare not followed. Replacing or clearing the photo replaces the current stored\nreference and attempts to delete the superseded object; no history is\nexposed through the API. Supported line types are checked automatically;\nineligible lines return `unsupported_line`. Failed requests are not replayed\nautomatically; retrying the same desired state is safe.\n\nBy default an eligible Sendblue line in the group is selected automatically.\nPass `from_number` to require a specific Sendblue line: it must have an\niMessage mapping for this group, and if that line cannot act the request\nfails without falling back to another line. The success response reports the\nline that performed the change as `from_number`.\n",
    stainlessPath: '(resource) v2.groups > (method) set_photo',
    qualified: 'client.v2.groups.setPhoto',
    params: ['group_id: string;', 'photo_url: string;', 'from_number?: string;'],
    response: "{ data: { from_number: string; group_id: string; group_photo: object; }; status: 'OK'; }",
    markdown:
      "## set_photo\n\n`client.v2.groups.setPhoto(group_id: string, photo_url: string, from_number?: string): { data: object; status: 'OK'; }`\n\n**post** `/api/v2/groups/{group_id}/photo`\n\nSets the Apple-visible photo of an existing iMessage group and waits for the\nSendblue line to verify the resulting device state. Pass `null` to clear the\nphoto. A set is verified only when the device-created photo transfer becomes\nthe chat's current photo; the verified photo is then persisted with\nthe group and returned on group retrieval with an image URL.\n\nSet the photo with either a JSON `photo_url` or raw image bytes in the `file`\nfield of a multipart form. Images must be JPEG, PNG, or GIF, at most\n5 MB, and no more than 25 million aggregate decoded pixels. URL images\nmust use a direct, publicly resolvable https URL; redirects\nare not followed. Replacing or clearing the photo replaces the current stored\nreference and attempts to delete the superseded object; no history is\nexposed through the API. Supported line types are checked automatically;\nineligible lines return `unsupported_line`. Failed requests are not replayed\nautomatically; retrying the same desired state is safe.\n\nBy default an eligible Sendblue line in the group is selected automatically.\nPass `from_number` to require a specific Sendblue line: it must have an\niMessage mapping for this group, and if that line cannot act the request\nfails without falling back to another line. The success response reports the\nline that performed the change as `from_number`.\n\n\n### Parameters\n\n- `group_id: string`\n\n- `photo_url: string`\n  Direct, publicly resolvable https URL of the image to set (JPEG, PNG, or GIF, at most 5 MB and 25 million aggregate decoded pixels; redirects are not followed); null clears the group photo\n\n- `from_number?: string`\n  Sendblue line that must perform the change; it must have an iMessage mapping for this group, and no other line is used if it cannot act. Omit or pass null for automatic selection\n\n### Returns\n\n- `{ data: { from_number: string; group_id: string; group_photo: object; }; status: 'OK'; }`\n\n  - `data: { from_number: string; group_id: string; group_photo: { photo_guid: string; url: string; }; }`\n  - `status: 'OK'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.v2.groups.setPhoto('sb_group_608acc54-d0d7-4b41-8092-9ff6e1e70455', { photo_url: 'https://example.com/team-photo.png' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.v2.groups.setPhoto',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.v2.groups.setPhoto('sb_group_608acc54-d0d7-4b41-8092-9ff6e1e70455', {\n  photo_url: 'https://example.com/team-photo.png',\n});\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/groups/$GROUP_ID/photo \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "photo_url": "https://example.com/team-photo.png",\n          "from_number": "+15551234567"\n        }\'',
      },
      python: {
        method: 'v2.groups.set_photo',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.v2.groups.set_photo(\n    group_id="sb_group_608acc54-d0d7-4b41-8092-9ff6e1e70455",\n    photo_url="https://example.com/team-photo.png",\n)\nprint(response.data)',
      },
    },
  },
  {
    name: 'get_state',
    endpoint: '/api/v2/lines/state',
    httpMethod: 'get',
    summary: 'Get line state snapshot',
    description:
      "Returns the authenticated account's current line membership and latest persisted health transition.",
    stainlessPath: '(resource) lines > (method) get_state',
    qualified: 'client.lines.getState',
    response:
      "{ data: { assignment: 'assigned' | 'shared' | 'grace_period'; sendblue_number: string; status: 'ONLINE' | 'OFFLINE' | 'DEGRADED' | 'UNKNOWN'; worker_id: string; degraded_since?: string; effective_until?: string; status_changed_at?: string; }[]; snapshot_at: string; status: 'OK'; }",
    markdown:
      "## get_state\n\n`client.lines.getState(): { data: line_state[]; snapshot_at: string; status: 'OK'; }`\n\n**get** `/api/v2/lines/state`\n\nReturns the authenticated account's current line membership and latest persisted health transition.\n\n### Returns\n\n- `{ data: { assignment: 'assigned' | 'shared' | 'grace_period'; sendblue_number: string; status: 'ONLINE' | 'OFFLINE' | 'DEGRADED' | 'UNKNOWN'; worker_id: string; degraded_since?: string; effective_until?: string; status_changed_at?: string; }[]; snapshot_at: string; status: 'OK'; }`\n\n  - `data: { assignment: 'assigned' | 'shared' | 'grace_period'; sendblue_number: string; status: 'ONLINE' | 'OFFLINE' | 'DEGRADED' | 'UNKNOWN'; worker_id: string; degraded_since?: string; effective_until?: string; status_changed_at?: string; }[]`\n  - `snapshot_at: string`\n  - `status: 'OK'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst response = await client.lines.getState();\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.lines.getState',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.lines.getState();\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/lines/state \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'lines.get_state',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nresponse = client.lines.get_state()\nprint(response.data)',
      },
    },
  },
  {
    name: 'get_contact_status',
    endpoint: '/api/v2/lines/contact-status',
    httpMethod: 'get',
    summary: 'Check whether a contact is known on a line',
    description:
      'Check whether a contact is known or new on one of your Sendblue lines.\nThe result uses the same message history and inactivity window as new-contact limits.\nIncoming messages and outgoing messages accepted for sending count as activity; rejected requests do not.\nA saved contact is not required, and activity on another line or account does not count.\n\nThe lookup does not reserve capacity. Other sending rules still apply.\nLine-scoped temporary tokens can query only the lines they allow.\nOnly number and sendblue_number query parameters are accepted.\n',
    stainlessPath: '(resource) lines > (method) get_contact_status',
    qualified: 'client.lines.getContactStatus',
    params: ['number: string;', 'sendblue_number: string;'],
    response:
      "{ classification: 'known' | 'new' | 'not_applicable' | 'unavailable'; known_contact: boolean; new_contact_lookback_days: number; number: string; sampled_at: string; sendblue_number: string; status: 'OK'; pacing?: { activity: 'active' | 'warm' | 'cold' | 'unknown'; service: 'iMessage'; version: 1; warning?: { expires_at: string; reasons: 'warm_hourly' | 'cold_hourly' | 'line_hourly' | 'line_burst' | 'new_contacts_daily'[]; version: 1; new_contacts_remaining?: 0; new_contacts_reset_at?: string; suggested_delay_ms?: number; }; }; }",
    markdown:
      "## get_contact_status\n\n`client.lines.getContactStatus(number: string, sendblue_number: string): { classification: 'known' | 'new' | 'not_applicable' | 'unavailable'; known_contact: boolean; new_contact_lookback_days: number; number: string; sampled_at: string; sendblue_number: string; status: 'OK'; pacing?: object; }`\n\n**get** `/api/v2/lines/contact-status`\n\nCheck whether a contact is known or new on one of your Sendblue lines.\nThe result uses the same message history and inactivity window as new-contact limits.\nIncoming messages and outgoing messages accepted for sending count as activity; rejected requests do not.\nA saved contact is not required, and activity on another line or account does not count.\n\nThe lookup does not reserve capacity. Other sending rules still apply.\nLine-scoped temporary tokens can query only the lines they allow.\nOnly number and sendblue_number query parameters are accepted.\n\n\n### Parameters\n\n- `number: string`\n  Contact phone number (E.164 format). Formatted phone numbers are converted to E.164; email addresses are not supported.\n\n- `sendblue_number: string`\n  Your Sendblue phone number (E.164 format). Old lines still available during a replacement grace period are also supported.\n\n### Returns\n\n- `{ classification: 'known' | 'new' | 'not_applicable' | 'unavailable'; known_contact: boolean; new_contact_lookback_days: number; number: string; sampled_at: string; sendblue_number: string; status: 'OK'; pacing?: { activity: 'active' | 'warm' | 'cold' | 'unknown'; service: 'iMessage'; version: 1; warning?: { expires_at: string; reasons: 'warm_hourly' | 'cold_hourly' | 'line_hourly' | 'line_burst' | 'new_contacts_daily'[]; version: 1; new_contacts_remaining?: 0; new_contacts_reset_at?: string; suggested_delay_ms?: number; }; }; }`\n\n  - `classification: 'known' | 'new' | 'not_applicable' | 'unavailable'`\n  - `known_contact: boolean`\n  - `new_contact_lookback_days: number`\n  - `number: string`\n  - `sampled_at: string`\n  - `sendblue_number: string`\n  - `status: 'OK'`\n  - `pacing?: { activity: 'active' | 'warm' | 'cold' | 'unknown'; service: 'iMessage'; version: 1; warning?: { expires_at: string; reasons: 'warm_hourly' | 'cold_hourly' | 'line_hourly' | 'line_burst' | 'new_contacts_daily'[]; version: 1; new_contacts_remaining?: 0; new_contacts_reset_at?: string; suggested_delay_ms?: number; }; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst lineContactStatusResponse = await client.lines.getContactStatus({ number: 'number', sendblue_number: 'sendblue_number' });\n\nconsole.log(lineContactStatusResponse);\n```",
    perLanguage: {
      typescript: {
        method: 'client.lines.getContactStatus',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst lineContactStatusResponse = await client.lines.getContactStatus({\n  number: 'number',\n  sendblue_number: 'sendblue_number',\n});\n\nconsole.log(lineContactStatusResponse.classification);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/lines/contact-status \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'lines.get_contact_status',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nline_contact_status_response = client.lines.get_contact_status(\n    number="number",\n    sendblue_number="sendblue_number",\n)\nprint(line_contact_status_response.classification)',
      },
    },
  },
  {
    name: 'get_usage',
    endpoint: '/api/v2/lines/usage',
    httpMethod: 'get',
    summary: 'Get live line usage and capacity',
    description:
      "Get each line's hourly and daily new-contact usage, limits, remaining capacity,\nand when capacity becomes available again. Includes your account's phone lines\nand old lines still available during a replacement grace period.\nThe hourly window is a rolling 60 minutes; daily usage resets at 3 AM ET (America/New_York).\nCounts apply to new contacts you message, rather than contacts you add to your account.\nDashboard messages and automations use the same limits.\n\nRequests do not reserve capacity. Recovery times assume no further sends.\nThis endpoint accepts no query parameters. Use API credentials or an account-scoped temporary token.\n",
    stainlessPath: '(resource) lines > (method) get_usage',
    qualified: 'client.lines.getUsage',
    response:
      "{ enabled: boolean; lines: { availableAt: string; daily: line_usage_daily_window; hourly: line_usage_window; phone: string; sampledAt: string; state: 'available' | 'limited' | 'paused' | 'not_applicable' | 'unavailable'; newContactLookbackDays?: number; }[]; status: 'OK'; pacing?: { enabled: boolean; lines: { burst: object; cold: object; expiresAt: string; newContacts: object; phone: string; sampledAt: string; state: 'ready' | 'unknown' | 'stale' | 'unavailable'; total: object; warm: object; }[]; unavailable: boolean; version: 1; }; }",
    markdown:
      "## get_usage\n\n`client.lines.getUsage(): { enabled: boolean; lines: line_usage_snapshot[]; status: 'OK'; pacing?: object; }`\n\n**get** `/api/v2/lines/usage`\n\nGet each line's hourly and daily new-contact usage, limits, remaining capacity,\nand when capacity becomes available again. Includes your account's phone lines\nand old lines still available during a replacement grace period.\nThe hourly window is a rolling 60 minutes; daily usage resets at 3 AM ET (America/New_York).\nCounts apply to new contacts you message, rather than contacts you add to your account.\nDashboard messages and automations use the same limits.\n\nRequests do not reserve capacity. Recovery times assume no further sends.\nThis endpoint accepts no query parameters. Use API credentials or an account-scoped temporary token.\n\n\n### Returns\n\n- `{ enabled: boolean; lines: { availableAt: string; daily: line_usage_daily_window; hourly: line_usage_window; phone: string; sampledAt: string; state: 'available' | 'limited' | 'paused' | 'not_applicable' | 'unavailable'; newContactLookbackDays?: number; }[]; status: 'OK'; pacing?: { enabled: boolean; lines: { burst: object; cold: object; expiresAt: string; newContacts: object; phone: string; sampledAt: string; state: 'ready' | 'unknown' | 'stale' | 'unavailable'; total: object; warm: object; }[]; unavailable: boolean; version: 1; }; }`\n\n  - `enabled: boolean`\n  - `lines: { availableAt: string; daily: object; hourly: { limit: number; nextSlotAt: string; remaining: number; used: number; }; phone: string; sampledAt: string; state: 'available' | 'limited' | 'paused' | 'not_applicable' | 'unavailable'; newContactLookbackDays?: number; }[]`\n  - `status: 'OK'`\n  - `pacing?: { enabled: boolean; lines: { burst: { limit: number; remaining: number; suggestedDelayMs: number; }; cold: { limit: number; remaining: number; suggestedDelayMs: number; }; expiresAt: string; newContacts: { remaining: number; resetsAt: string; }; phone: string; sampledAt: string; state: 'ready' | 'unknown' | 'stale' | 'unavailable'; total: { limit: number; remaining: number; suggestedDelayMs: number; }; warm: { limit: number; remaining: number; suggestedDelayMs: number; }; }[]; unavailable: boolean; version: 1; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst lineUsageResponse = await client.lines.getUsage();\n\nconsole.log(lineUsageResponse);\n```",
    perLanguage: {
      typescript: {
        method: 'client.lines.getUsage',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst lineUsageResponse = await client.lines.getUsage();\n\nconsole.log(lineUsageResponse.enabled);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/lines/usage \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'lines.get_usage',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nline_usage_response = client.lines.get_usage()\nprint(line_usage_response.enabled)',
      },
    },
  },
  {
    name: 'retrieve',
    endpoint: '/api/lines/{sendblue_number}/call-forwarding',
    httpMethod: 'get',
    summary: 'Get call forwarding for a line',
    description:
      'Returns the current call forwarding number for a dedicated phone line.\n\nPer-line forwarding takes priority over the company default forwarding number\nbut is overridden by seat-level forwarding when a seat has a forwarding number set.\n\n**Priority order:** seat forwarding → per-line forwarding → company default forwarding\n',
    stainlessPath: '(resource) lines.call_forwarding > (method) retrieve',
    qualified: 'client.lines.callForwarding.retrieve',
    params: ['sendblue_number: string;'],
    response: '{ forwarding_number: string; sendblue_number: string; }',
    markdown:
      "## retrieve\n\n`client.lines.callForwarding.retrieve(sendblue_number: string): { forwarding_number: string; sendblue_number: string; }`\n\n**get** `/api/lines/{sendblue_number}/call-forwarding`\n\nReturns the current call forwarding number for a dedicated phone line.\n\nPer-line forwarding takes priority over the company default forwarding number\nbut is overridden by seat-level forwarding when a seat has a forwarding number set.\n\n**Priority order:** seat forwarding → per-line forwarding → company default forwarding\n\n\n### Parameters\n\n- `sendblue_number: string`\n\n### Returns\n\n- `{ forwarding_number: string; sendblue_number: string; }`\n\n  - `forwarding_number: string`\n  - `sendblue_number: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst callForwarding = await client.lines.callForwarding.retrieve('+12125550101');\n\nconsole.log(callForwarding);\n```",
    perLanguage: {
      typescript: {
        method: 'client.lines.callForwarding.retrieve',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst callForwarding = await client.lines.callForwarding.retrieve('+12125550101');\n\nconsole.log(callForwarding.forwarding_number);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/lines/$SENDBLUE_NUMBER/call-forwarding \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'lines.call_forwarding.retrieve',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\ncall_forwarding = client.lines.call_forwarding.retrieve(\n    "+12125550101",\n)\nprint(call_forwarding.forwarding_number)',
      },
    },
  },
  {
    name: 'update',
    endpoint: '/api/lines/{sendblue_number}/call-forwarding',
    httpMethod: 'put',
    summary: 'Set call forwarding for a line',
    description:
      'Sets a call forwarding number for a specific dedicated phone line.\nSaving a number does not enable forwarding. If the line belongs to a company,\nthe company must enable **Forward inbound calls** in Calling settings before\nthis number can be used. Dashboard routing and eligible lead-owner forwarding\ncan take priority. Standalone API accounts can use a saved line number without\na company setting.\n\nThe `forwarding_number` is normalized to E.164 format before storage.\nUS numbers can be supplied in local format (e.g. `2125550199`).\n',
    stainlessPath: '(resource) lines.call_forwarding > (method) update',
    qualified: 'client.lines.callForwarding.update',
    params: ['sendblue_number: string;', 'forwarding_number: string;'],
    response: '{ forwarding_number: string; sendblue_number: string; }',
    markdown:
      "## update\n\n`client.lines.callForwarding.update(sendblue_number: string, forwarding_number: string): { forwarding_number: string; sendblue_number: string; }`\n\n**put** `/api/lines/{sendblue_number}/call-forwarding`\n\nSets a call forwarding number for a specific dedicated phone line.\nSaving a number does not enable forwarding. If the line belongs to a company,\nthe company must enable **Forward inbound calls** in Calling settings before\nthis number can be used. Dashboard routing and eligible lead-owner forwarding\ncan take priority. Standalone API accounts can use a saved line number without\na company setting.\n\nThe `forwarding_number` is normalized to E.164 format before storage.\nUS numbers can be supplied in local format (e.g. `2125550199`).\n\n\n### Parameters\n\n- `sendblue_number: string`\n\n- `forwarding_number: string`\n  Phone number to forward calls to (E.164 or US local format)\n\n### Returns\n\n- `{ forwarding_number: string; sendblue_number: string; }`\n\n  - `forwarding_number: string`\n  - `sendblue_number: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst callForwarding = await client.lines.callForwarding.update('+12125550101', { forwarding_number: '+16692138010' });\n\nconsole.log(callForwarding);\n```",
    perLanguage: {
      typescript: {
        method: 'client.lines.callForwarding.update',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst callForwarding = await client.lines.callForwarding.update('+12125550101', {\n  forwarding_number: '+16692138010',\n});\n\nconsole.log(callForwarding.forwarding_number);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/lines/$SENDBLUE_NUMBER/call-forwarding \\\n    -X PUT \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "forwarding_number": "+16692138010"\n        }\'',
      },
      python: {
        method: 'lines.call_forwarding.update',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\ncall_forwarding = client.lines.call_forwarding.update(\n    sendblue_number="+12125550101",\n    forwarding_number="+16692138010",\n)\nprint(call_forwarding.forwarding_number)',
      },
    },
  },
  {
    name: 'delete',
    endpoint: '/api/lines/{sendblue_number}/call-forwarding',
    httpMethod: 'delete',
    summary: 'Clear call forwarding for a line',
    description:
      'Removes the per-line call forwarding number. After clearing, inbound calls\nwill fall back to the company default forwarding number (if configured).\n\nThis operation is idempotent — calling it on a line with no forwarding set\nreturns 200 with `forwarding_number: null`.\n',
    stainlessPath: '(resource) lines.call_forwarding > (method) delete',
    qualified: 'client.lines.callForwarding.delete',
    params: ['sendblue_number: string;'],
    response: '{ forwarding_number: string; sendblue_number: string; }',
    markdown:
      "## delete\n\n`client.lines.callForwarding.delete(sendblue_number: string): { forwarding_number: string; sendblue_number: string; }`\n\n**delete** `/api/lines/{sendblue_number}/call-forwarding`\n\nRemoves the per-line call forwarding number. After clearing, inbound calls\nwill fall back to the company default forwarding number (if configured).\n\nThis operation is idempotent — calling it on a line with no forwarding set\nreturns 200 with `forwarding_number: null`.\n\n\n### Parameters\n\n- `sendblue_number: string`\n\n### Returns\n\n- `{ forwarding_number: string; sendblue_number: string; }`\n\n  - `forwarding_number: string`\n  - `sendblue_number: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst callForwarding = await client.lines.callForwarding.delete('+12125550101');\n\nconsole.log(callForwarding);\n```",
    perLanguage: {
      typescript: {
        method: 'client.lines.callForwarding.delete',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst callForwarding = await client.lines.callForwarding.delete('+12125550101');\n\nconsole.log(callForwarding.forwarding_number);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/lines/$SENDBLUE_NUMBER/call-forwarding \\\n    -X DELETE \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'lines.call_forwarding.delete',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\ncall_forwarding = client.lines.call_forwarding.delete(\n    "+12125550101",\n)\nprint(call_forwarding.forwarding_number)',
      },
    },
  },
  {
    name: 'create',
    endpoint: '/api/request-location',
    httpMethod: 'post',
    summary: "Request a contact's location",
    description:
      'Send a Find My location request to an iMessage recipient from a dedicated Mac-backed Sendblue line. Shared lines cannot initiate location sharing. The request is queued like a normal outbound iMessage. If the recipient accepts and shares, the location is delivered later as an inbound `message_type: location` webhook. Passive inbound location webhooks remain available on shared lines as part of the iMessage conversation.\n',
    stainlessPath: '(resource) request_location > (method) create',
    qualified: 'client.requestLocation.create',
    params: ['from_number: string;', 'number: string;'],
    response:
      "{ message?: string; message_handle?: string; number?: string; status?: 'QUEUED'; uuid?: string; }",
    markdown:
      "## create\n\n`client.requestLocation.create(from_number: string, number: string): { message?: string; message_handle?: string; number?: string; status?: 'QUEUED'; uuid?: string; }`\n\n**post** `/api/request-location`\n\nSend a Find My location request to an iMessage recipient from a dedicated Mac-backed Sendblue line. Shared lines cannot initiate location sharing. The request is queued like a normal outbound iMessage. If the recipient accepts and shares, the location is delivered later as an inbound `message_type: location` webhook. Passive inbound location webhooks remain available on shared lines as part of the iMessage conversation.\n\n\n### Parameters\n\n- `from_number: string`\n  Your supported Sendblue number in E.164 format\n\n- `number: string`\n  Recipient phone number in E.164 format\n\n### Returns\n\n- `{ message?: string; message_handle?: string; number?: string; status?: 'QUEUED'; uuid?: string; }`\n\n  - `message?: string`\n  - `message_handle?: string`\n  - `number?: string`\n  - `status?: 'QUEUED'`\n  - `uuid?: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst requestLocation = await client.requestLocation.create({ from_number: '+18887776666', number: '+19998887777' });\n\nconsole.log(requestLocation);\n```",
    perLanguage: {
      typescript: {
        method: 'client.requestLocation.create',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst requestLocation = await client.requestLocation.create({\n  from_number: '+18887776666',\n  number: '+19998887777',\n});\n\nconsole.log(requestLocation.uuid);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/request-location \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "from_number": "+18887776666",\n          "number": "+19998887777"\n        }\'',
      },
      python: {
        method: 'request_location.create',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nrequest_location = client.request_location.create(\n    from_number="+18887776666",\n    number="+19998887777",\n)\nprint(request_location.uuid)',
      },
    },
  },
  {
    name: 'list',
    endpoint: '/api/location',
    httpMethod: 'get',
    summary: 'List current shared locations',
    description:
      'Read the current Find My locations already shared with a dedicated Mac-backed Sendblue number. Shared lines cannot use this endpoint.\n',
    stainlessPath: '(resource) location > (method) list',
    qualified: 'client.location.list',
    params: ['from_number: string;'],
    response:
      "{ from_number?: string; locations?: { location?: { accuracy?: number; address?: string; altitude?: number; expiresAt?: string; latitude?: number; locationType?: 'shallow' | 'live' | 'legacy' | 'unknown'; longitude?: number; refreshError?: string; timestamp?: string; }; number?: string; state?: 'not_shared' | 'shared_no_fix_yet' | 'shared_with_fix'; }[]; status?: 'OK'; }",
    markdown:
      "## list\n\n`client.location.list(from_number: string): { from_number?: string; locations?: object[]; status?: 'OK'; }`\n\n**get** `/api/location`\n\nRead the current Find My locations already shared with a dedicated Mac-backed Sendblue number. Shared lines cannot use this endpoint.\n\n\n### Parameters\n\n- `from_number: string`\n  Your Sendblue number in E.164 format\n\n### Returns\n\n- `{ from_number?: string; locations?: { location?: { accuracy?: number; address?: string; altitude?: number; expiresAt?: string; latitude?: number; locationType?: 'shallow' | 'live' | 'legacy' | 'unknown'; longitude?: number; refreshError?: string; timestamp?: string; }; number?: string; state?: 'not_shared' | 'shared_no_fix_yet' | 'shared_with_fix'; }[]; status?: 'OK'; }`\n\n  - `from_number?: string`\n  - `locations?: { location?: { accuracy?: number; address?: string; altitude?: number; expiresAt?: string; latitude?: number; locationType?: 'shallow' | 'live' | 'legacy' | 'unknown'; longitude?: number; refreshError?: string; timestamp?: string; }; number?: string; state?: 'not_shared' | 'shared_no_fix_yet' | 'shared_with_fix'; }[]`\n  - `status?: 'OK'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst locations = await client.location.list({ from_number: '+18887776666' });\n\nconsole.log(locations);\n```",
    perLanguage: {
      typescript: {
        method: 'client.location.list',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst locations = await client.location.list({ from_number: '+18887776666' });\n\nconsole.log(locations.from_number);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/location \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'location.list',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nlocations = client.location.list(\n    from_number="+18887776666",\n)\nprint(locations.from_number)',
      },
    },
  },
  {
    name: 'retrieve',
    endpoint: '/api/location/{number}',
    httpMethod: 'get',
    summary: 'Get one current shared location',
    description:
      'Read the current Find My location for one contact if that contact already shares with a dedicated Mac-backed Sendblue number. Shared lines cannot use this endpoint.\n',
    stainlessPath: '(resource) location > (method) retrieve',
    qualified: 'client.location.retrieve',
    params: ['number: string;', 'from_number: string;'],
    response:
      "{ from_number?: string; location?: { accuracy?: number; address?: string; altitude?: number; expiresAt?: string; latitude?: number; locationType?: 'shallow' | 'live' | 'legacy' | 'unknown'; longitude?: number; refreshError?: string; timestamp?: string; }; number?: string; state?: 'not_shared' | 'shared_no_fix_yet' | 'shared_with_fix'; status?: 'OK'; }",
    markdown:
      "## retrieve\n\n`client.location.retrieve(number: string, from_number: string): { from_number?: string; location?: object; number?: string; state?: 'not_shared' | 'shared_no_fix_yet' | 'shared_with_fix'; status?: 'OK'; }`\n\n**get** `/api/location/{number}`\n\nRead the current Find My location for one contact if that contact already shares with a dedicated Mac-backed Sendblue number. Shared lines cannot use this endpoint.\n\n\n### Parameters\n\n- `number: string`\n\n- `from_number: string`\n  Your Sendblue number in E.164 format\n\n### Returns\n\n- `{ from_number?: string; location?: { accuracy?: number; address?: string; altitude?: number; expiresAt?: string; latitude?: number; locationType?: 'shallow' | 'live' | 'legacy' | 'unknown'; longitude?: number; refreshError?: string; timestamp?: string; }; number?: string; state?: 'not_shared' | 'shared_no_fix_yet' | 'shared_with_fix'; status?: 'OK'; }`\n\n  - `from_number?: string`\n  - `location?: { accuracy?: number; address?: string; altitude?: number; expiresAt?: string; latitude?: number; locationType?: 'shallow' | 'live' | 'legacy' | 'unknown'; longitude?: number; refreshError?: string; timestamp?: string; }`\n  - `number?: string`\n  - `state?: 'not_shared' | 'shared_no_fix_yet' | 'shared_with_fix'`\n  - `status?: 'OK'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst location = await client.location.retrieve('+19998887777', { from_number: '+18887776666' });\n\nconsole.log(location);\n```",
    perLanguage: {
      typescript: {
        method: 'client.location.retrieve',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst location = await client.location.retrieve('+19998887777', { from_number: '+18887776666' });\n\nconsole.log(location.from_number);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/location/$NUMBER \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'location.retrieve',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nlocation = client.location.retrieve(\n    number="+19998887777",\n    from_number="+18887776666",\n)\nprint(location.from_number)',
      },
    },
  },
  {
    name: 'watch',
    endpoint: '/api/location/{number}/watch',
    httpMethod: 'get',
    summary: 'Watch one shared location',
    description:
      'Open a Server-Sent Events (SSE) stream for live Find My updates from one contact sharing with a dedicated Mac-backed Sendblue number. Shared lines cannot use this endpoint.\n\nThe stream has no client-visible duration. It remains open while the client is connected, authorized, and the worker is available. Comment heartbeats are sent every 15 seconds. Clients should reconnect with their normal credentials after a network interruption or a `worker_disconnected` completion. Location events are live-only and may repeat across internal native-watch renewals.\n\nNamed events and their JSON `data` payloads:\n- `ready`: the native watch is active.\n- `location`: a location state or fix.\n- `complete`: the watch ended normally. Known reasons are `sharing_ended`, `authorization_revoked`, `worker_disconnected`, and `watch_ended`. Clients should tolerate additional completion reasons.\n- `error`: the watch failed after the SSE response started.\n',
    stainlessPath: '(resource) location > (method) watch',
    qualified: 'client.location.watch',
    params: ['number: string;', 'from_number: string;'],
    response:
      "{ from_number?: string; location?: { accuracy?: number; address?: string; altitude?: number; expiresAt?: string; latitude?: number; locationType?: 'shallow' | 'live' | 'legacy' | 'unknown'; longitude?: number; refreshError?: string; timestamp?: string; }; message?: string; number?: string; reason?: string; state?: 'not_shared' | 'shared_no_fix_yet' | 'shared_with_fix'; status?: 'OK' | 'ERROR'; }",
    markdown:
      "## watch\n\n`client.location.watch(number: string, from_number: string): { from_number?: string; location?: object; message?: string; number?: string; reason?: string; state?: 'not_shared' | 'shared_no_fix_yet' | 'shared_with_fix'; status?: 'OK' | 'ERROR'; }`\n\n**get** `/api/location/{number}/watch`\n\nOpen a Server-Sent Events (SSE) stream for live Find My updates from one contact sharing with a dedicated Mac-backed Sendblue number. Shared lines cannot use this endpoint.\n\nThe stream has no client-visible duration. It remains open while the client is connected, authorized, and the worker is available. Comment heartbeats are sent every 15 seconds. Clients should reconnect with their normal credentials after a network interruption or a `worker_disconnected` completion. Location events are live-only and may repeat across internal native-watch renewals.\n\nNamed events and their JSON `data` payloads:\n- `ready`: the native watch is active.\n- `location`: a location state or fix.\n- `complete`: the watch ended normally. Known reasons are `sharing_ended`, `authorization_revoked`, `worker_disconnected`, and `watch_ended`. Clients should tolerate additional completion reasons.\n- `error`: the watch failed after the SSE response started.\n\n\n### Parameters\n\n- `number: string`\n\n- `from_number: string`\n  Your supported Sendblue number in E.164 format\n\n### Returns\n\n- `{ from_number?: string; location?: { accuracy?: number; address?: string; altitude?: number; expiresAt?: string; latitude?: number; locationType?: 'shallow' | 'live' | 'legacy' | 'unknown'; longitude?: number; refreshError?: string; timestamp?: string; }; message?: string; number?: string; reason?: string; state?: 'not_shared' | 'shared_no_fix_yet' | 'shared_with_fix'; status?: 'OK' | 'ERROR'; }`\n  JSON data payload from one named event in a live-location SSE stream\n\n  - `from_number?: string`\n  - `location?: { accuracy?: number; address?: string; altitude?: number; expiresAt?: string; latitude?: number; locationType?: 'shallow' | 'live' | 'legacy' | 'unknown'; longitude?: number; refreshError?: string; timestamp?: string; }`\n  - `message?: string`\n  - `number?: string`\n  - `reason?: string`\n  - `state?: 'not_shared' | 'shared_no_fix_yet' | 'shared_with_fix'`\n  - `status?: 'OK' | 'ERROR'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst stream = await client.location.watch('+19998887777', { from_number: '+18887776666' });\nfor await (const locationWatchResponse of stream) {\n  console.log(locationWatchResponse);\n}\n```",
    perLanguage: {
      typescript: {
        method: 'client.location.watch',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst response = await client.location.watch('+19998887777', { from_number: '+18887776666' });\n\nconsole.log(response.from_number);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/location/$NUMBER/watch \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'location.watch',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nfor location in client.location.watch(\n    number="+19998887777",\n    from_number="+18887776666",\n):\n  print(location)',
      },
    },
  },
  {
    name: 'list',
    endpoint: '/v3/verified-contacts',
    httpMethod: 'get',
    summary: 'List verified contacts',
    description:
      "Lists contacts attached to the authenticated account's shared iMessage line.\nContacts start as `pending`; they become `verified` after the recipient sends\nan inbound iMessage or SMS to the shared line.\n",
    stainlessPath: '(resource) verified_contacts > (method) list',
    qualified: 'client.verifiedContacts.list',
    response:
      "{ data?: { contacts: { created_at: string; phone_number: string; updated_at: string; verification_status: 'pending' | 'verified'; verified: boolean; }[]; line: { phone_number: string; type: 'shared'; }; }; }",
    markdown:
      "## list\n\n`client.verifiedContacts.list(): { data?: object; }`\n\n**get** `/v3/verified-contacts`\n\nLists contacts attached to the authenticated account's shared iMessage line.\nContacts start as `pending`; they become `verified` after the recipient sends\nan inbound iMessage or SMS to the shared line.\n\n\n### Returns\n\n- `{ data?: { contacts: { created_at: string; phone_number: string; updated_at: string; verification_status: 'pending' | 'verified'; verified: boolean; }[]; line: { phone_number: string; type: 'shared'; }; }; }`\n\n  - `data?: { contacts: { created_at: string; phone_number: string; updated_at: string; verification_status: 'pending' | 'verified'; verified: boolean; }[]; line: { phone_number: string; type: 'shared'; }; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst verifiedContacts = await client.verifiedContacts.list();\n\nconsole.log(verifiedContacts);\n```",
    perLanguage: {
      typescript: {
        method: 'client.verifiedContacts.list',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst verifiedContacts = await client.verifiedContacts.list();\n\nconsole.log(verifiedContacts.data);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/v3/verified-contacts \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'verified_contacts.list',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nverified_contacts = client.verified_contacts.list()\nprint(verified_contacts.data)',
      },
    },
  },
  {
    name: 'create',
    endpoint: '/v3/verified-contacts',
    httpMethod: 'post',
    summary: 'Create a pending verified contact',
    description:
      "Creates or returns a verified-contact route for the authenticated account's\nshared iMessage line. Pending contacts become verified after the recipient\nsends an inbound iMessage or SMS to the returned line phone number.\n",
    stainlessPath: '(resource) verified_contacts > (method) create',
    qualified: 'client.verifiedContacts.create',
    params: ['phone_number: string;'],
    response:
      "{ data?: { contact: { created_at: string; phone_number: string; updated_at: string; verification_status: 'pending' | 'verified'; verified: boolean; }; line: { phone_number: string; type: 'shared'; }; verification_instructions: string; }; }",
    markdown:
      "## create\n\n`client.verifiedContacts.create(phone_number: string): { data?: object; }`\n\n**post** `/v3/verified-contacts`\n\nCreates or returns a verified-contact route for the authenticated account's\nshared iMessage line. Pending contacts become verified after the recipient\nsends an inbound iMessage or SMS to the returned line phone number.\n\n\n### Parameters\n\n- `phone_number: string`\n  Contact phone number. E.164 is recommended; US local numbers are accepted.\n\n### Returns\n\n- `{ data?: { contact: { created_at: string; phone_number: string; updated_at: string; verification_status: 'pending' | 'verified'; verified: boolean; }; line: { phone_number: string; type: 'shared'; }; verification_instructions: string; }; }`\n\n  - `data?: { contact: { created_at: string; phone_number: string; updated_at: string; verification_status: 'pending' | 'verified'; verified: boolean; }; line: { phone_number: string; type: 'shared'; }; verification_instructions: string; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst verifiedContact = await client.verifiedContacts.create({ phone_number: '+12125550199' });\n\nconsole.log(verifiedContact);\n```",
    perLanguage: {
      typescript: {
        method: 'client.verifiedContacts.create',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst verifiedContact = await client.verifiedContacts.create({ phone_number: '+12125550199' });\n\nconsole.log(verifiedContact.data);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/v3/verified-contacts \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "phone_number": "+12125550199"\n        }\'',
      },
      python: {
        method: 'verified_contacts.create',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nverified_contact = client.verified_contacts.create(\n    phone_number="+12125550199",\n)\nprint(verified_contact.data)',
      },
    },
  },
  {
    name: 'retrieve',
    endpoint: '/v3/verified-contacts/{phone_number}',
    httpMethod: 'get',
    summary: 'Get a verified contact',
    description: 'Retrieve one verified-contact route by phone number for the authenticated account.',
    stainlessPath: '(resource) verified_contacts > (method) retrieve',
    qualified: 'client.verifiedContacts.retrieve',
    params: ['phone_number: string;'],
    response:
      "{ data?: { contact: { created_at: string; phone_number: string; updated_at: string; verification_status: 'pending' | 'verified'; verified: boolean; }; line: { phone_number: string; type: 'shared'; }; }; }",
    markdown:
      "## retrieve\n\n`client.verifiedContacts.retrieve(phone_number: string): { data?: object; }`\n\n**get** `/v3/verified-contacts/{phone_number}`\n\nRetrieve one verified-contact route by phone number for the authenticated account.\n\n### Parameters\n\n- `phone_number: string`\n\n### Returns\n\n- `{ data?: { contact: { created_at: string; phone_number: string; updated_at: string; verification_status: 'pending' | 'verified'; verified: boolean; }; line: { phone_number: string; type: 'shared'; }; }; }`\n\n  - `data?: { contact: { created_at: string; phone_number: string; updated_at: string; verification_status: 'pending' | 'verified'; verified: boolean; }; line: { phone_number: string; type: 'shared'; }; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst verifiedContact = await client.verifiedContacts.retrieve('+12125550199');\n\nconsole.log(verifiedContact);\n```",
    perLanguage: {
      typescript: {
        method: 'client.verifiedContacts.retrieve',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst verifiedContact = await client.verifiedContacts.retrieve('+12125550199');\n\nconsole.log(verifiedContact.data);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/v3/verified-contacts/$PHONE_NUMBER \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'verified_contacts.retrieve',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nverified_contact = client.verified_contacts.retrieve(\n    "+12125550199",\n)\nprint(verified_contact.data)',
      },
    },
  },
  {
    name: 'create',
    endpoint: '/v3/auth/tokens',
    httpMethod: 'post',
    summary: 'Mint a temporary API token',
    description:
      'Creates a short-lived bearer token for the authenticated account. This endpoint must be called with live\naccount API keys; temporary bearer tokens and test API keys cannot mint additional tokens.\n\nWhen `phone_number` or `phone_numbers` is supplied, the token is scoped to those Sendblue phone numbers.\nWhen no phone selector is supplied, the token is an account-scoped temporary token.\n\nThe plaintext token is returned only once.\n',
    stainlessPath: '(resource) auth.tokens > (method) create',
    qualified: 'client.auth.tokens.create',
    params: ['expires_in_seconds?: number;', 'phone_number?: string;', 'phone_numbers?: string[];'],
    response:
      "{ token: string; expires_at: string; phone_numbers: string[]; token_id: string; token_type: 'Bearer'; }",
    markdown:
      "## create\n\n`client.auth.tokens.create(expires_in_seconds?: number, phone_number?: string, phone_numbers?: string[]): { token: string; expires_at: string; phone_numbers: string[]; token_id: string; token_type: 'Bearer'; }`\n\n**post** `/v3/auth/tokens`\n\nCreates a short-lived bearer token for the authenticated account. This endpoint must be called with live\naccount API keys; temporary bearer tokens and test API keys cannot mint additional tokens.\n\nWhen `phone_number` or `phone_numbers` is supplied, the token is scoped to those Sendblue phone numbers.\nWhen no phone selector is supplied, the token is an account-scoped temporary token.\n\nThe plaintext token is returned only once.\n\n\n### Parameters\n\n- `expires_in_seconds?: number`\n  Token lifetime in seconds. Defaults to 900 seconds when omitted.\n\n- `phone_number?: string`\n  Single Sendblue phone number to scope the token to. Cannot be combined with `phone_numbers`.\n\n- `phone_numbers?: string[]`\n  Sendblue phone numbers to scope the token to. Cannot be combined with `phone_number`.\n\n### Returns\n\n- `{ token: string; expires_at: string; phone_numbers: string[]; token_id: string; token_type: 'Bearer'; }`\n\n  - `token: string`\n  - `expires_at: string`\n  - `phone_numbers: string[]`\n  - `token_id: string`\n  - `token_type: 'Bearer'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst token = await client.auth.tokens.create();\n\nconsole.log(token);\n```",
    perLanguage: {
      typescript: {
        method: 'client.auth.tokens.create',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst token = await client.auth.tokens.create();\n\nconsole.log(token.token_id);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/v3/auth/tokens \\\n    -X POST \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'auth.tokens.create',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\ntoken = client.auth.tokens.create()\nprint(token.token_id)',
      },
    },
  },
  {
    name: 'revoke',
    endpoint: '/v3/auth/tokens/{token_id}',
    httpMethod: 'delete',
    summary: 'Revoke a temporary API token',
    description:
      'Revokes a temporary bearer token owned by the authenticated account. This endpoint must be called with\nlive account API keys; temporary bearer tokens and test API keys cannot revoke tokens.\n',
    stainlessPath: '(resource) auth.tokens > (method) revoke',
    qualified: 'client.auth.tokens.revoke',
    params: ['token_id: string;'],
    markdown:
      "## revoke\n\n`client.auth.tokens.revoke(token_id: string): void`\n\n**delete** `/v3/auth/tokens/{token_id}`\n\nRevokes a temporary bearer token owned by the authenticated account. This endpoint must be called with\nlive account API keys; temporary bearer tokens and test API keys cannot revoke tokens.\n\n\n### Parameters\n\n- `token_id: string`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nawait client.auth.tokens.revoke('11111111-1111-4111-8111-111111111111')\n```",
    perLanguage: {
      typescript: {
        method: 'client.auth.tokens.revoke',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nawait client.auth.tokens.revoke('11111111-1111-4111-8111-111111111111');",
      },
      http: {
        example:
          'curl https://api.sendblue.co/v3/auth/tokens/$TOKEN_ID \\\n    -X DELETE \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'auth.tokens.revoke',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nclient.auth.tokens.revoke(\n    "11111111-1111-4111-8111-111111111111",\n)',
      },
    },
  },
  {
    name: 'stream',
    endpoint: '/api/v2/events',
    httpMethod: 'get',
    summary: 'Stream account events',
    description:
      "Opens an authenticated Server-Sent Events stream scoped exclusively to the account resolved by the\nsupplied credentials. The stream is live and intentionally not a durable replay log. It sends a\nheartbeat every 15 seconds and rotates after at most 15 minutes. A temporary-token stream closes no\nlater than that token's `expires_at`; clients should reconnect and repair gaps via:\n\n- `GET /api/v2/messages?updated_at_gte=...&order_by=updated_at&order_direction=asc`\n- `GET /api/v2/contacts?created_at_gte=...&order_by=created_at&order_direction=asc`\n- `GET /api/v2/lines/state`\n- `GET /api/v2/verify/verifications?updated_at_gte=...`\n\nEach event contains a stable `id`, a `type`, `occurred_at`, and a minimal `data` object. Consumers\nmust deduplicate by ID. Typing indicators are ephemeral and cannot be recovered.\n",
    stainlessPath: '(resource) events > (method) stream',
    qualified: 'client.events.stream',
    params: ['types?: string;'],
    response: '{ id: string; data: object; occurred_at: string; type: string; version: 1; }',
    markdown:
      "## stream\n\n`client.events.stream(types?: string): { id: string; data: object; occurred_at: string; type: string; version: 1; }`\n\n**get** `/api/v2/events`\n\nOpens an authenticated Server-Sent Events stream scoped exclusively to the account resolved by the\nsupplied credentials. The stream is live and intentionally not a durable replay log. It sends a\nheartbeat every 15 seconds and rotates after at most 15 minutes. A temporary-token stream closes no\nlater than that token's `expires_at`; clients should reconnect and repair gaps via:\n\n- `GET /api/v2/messages?updated_at_gte=...&order_by=updated_at&order_direction=asc`\n- `GET /api/v2/contacts?created_at_gte=...&order_by=created_at&order_direction=asc`\n- `GET /api/v2/lines/state`\n- `GET /api/v2/verify/verifications?updated_at_gte=...`\n\nEach event contains a stable `id`, a `type`, `occurred_at`, and a minimal `data` object. Consumers\nmust deduplicate by ID. Typing indicators are ephemeral and cannot be recovered.\n\n\n### Parameters\n\n- `types?: string`\n  Optional comma-separated allowlist of event types\n\n### Returns\n\n- `{ id: string; data: object; occurred_at: string; type: string; version: 1; }`\n\n  - `id: string`\n  - `data: object`\n  - `occurred_at: string`\n  - `type: string`\n  - `version: 1`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst stream = await client.events.stream();\nfor await (const accountEvent of stream) {\n  console.log(accountEvent);\n}\n```",
    perLanguage: {
      typescript: {
        method: 'client.events.stream',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst accountEvent = await client.events.stream();\n\nconsole.log(accountEvent.id);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/events \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'events.stream',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nfor event in client.events.stream():\n  print(event)',
      },
    },
  },
  {
    name: 'create',
    endpoint: '/api/v2/verify/services/{service_sid}/verifications',
    httpMethod: 'post',
    summary: 'Create a verification',
    description:
      "Creates an inverted-OTP verification for the supplied E.164 phone number. The user must send the\nreturned code from that exact phone number to the returned Sendblue destination number.\n\nInclude `hosted` to create an origin-bound Hosted Verify widget session. Sendblue API credentials\nmust remain on the customer's backend; only the returned `hosted` values may be sent to the browser.\nTwilio-compatible clients may alternatively send the API Key ID and API Secret Key with HTTP Basic\nauthentication. Temporary bearer authentication is supported for account-scoped tokens; line-scoped\ntemporary tokens cannot create account-wide Verifications.\n",
    stainlessPath: '(resource) verify.verifications > (method) create',
    qualified: 'client.verify.verifications.create',
    params: [
      'service_sid: string;',
      'to: string;',
      "hosted?: { parent_origin: string; accent_color?: string; brand_name?: string; theme?: 'light' | 'dark' | 'auto'; };",
    ],
    response:
      "{ account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }; hosted?: { component_script: string; expires_at: string; session_id: string; url: string; }; }",
    markdown:
      "## create\n\n`client.verify.verifications.create(service_sid: string, to: string, hosted?: { parent_origin: string; accent_color?: string; brand_name?: string; theme?: 'light' | 'dark' | 'auto'; }): { account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: delivery_target; hosted?: hosted_verification; }`\n\n**post** `/api/v2/verify/services/{service_sid}/verifications`\n\nCreates an inverted-OTP verification for the supplied E.164 phone number. The user must send the\nreturned code from that exact phone number to the returned Sendblue destination number.\n\nInclude `hosted` to create an origin-bound Hosted Verify widget session. Sendblue API credentials\nmust remain on the customer's backend; only the returned `hosted` values may be sent to the browser.\nTwilio-compatible clients may alternatively send the API Key ID and API Secret Key with HTTP Basic\nauthentication. Temporary bearer authentication is supported for account-scoped tokens; line-scoped\ntemporary tokens cannot create account-wide Verifications.\n\n\n### Parameters\n\n- `service_sid: string`\n\n- `to: string`\n  E.164 phone number that must send the verification message.\n\n- `hosted?: { parent_origin: string; accent_color?: string; brand_name?: string; theme?: 'light' | 'dark' | 'auto'; }`\n  Options for an origin-bound Hosted Verify widget session. Nested keys are strict snake_case.\n`parent_origin` must be an exact HTTPS origin with a DNS hostname. `127.0.0.1` is also accepted,\nand HTTP is allowed only for `localhost` or `127.0.0.1` development origins. Wildcards and other\nIP literals are rejected because browsers cannot enforce them as exact CSP `frame-ancestors` sources.\n\n  - `parent_origin: string`\n    Exact website origin allowed to embed the widget, with no path, query, or fragment.\n  - `accent_color?: string`\n    Six-digit hexadecimal accent color.\n  - `brand_name?: string`\n    Brand name displayed by the widget. Defaults to Sendblue.\n  - `theme?: 'light' | 'dark' | 'auto'`\n\n### Returns\n\n- `{ account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }; hosted?: { component_script: string; expires_at: string; session_id: string; url: string; }; }`\n\n  - `account_sid: string`\n  - `channel: 'imessage'`\n  - `date_created: string`\n  - `date_updated: string`\n  - `expires_at: string`\n  - `service_sid: string`\n  - `sid: string`\n  - `status: 'pending' | 'approved' | 'expired' | 'canceled'`\n  - `to: string`\n  - `url: string`\n  - `delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }`\n  - `hosted?: { component_script: string; expires_at: string; session_id: string; url: string; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst verification = await client.verify.verifications.create('SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD', { to: '+14155551212' });\n\nconsole.log(verification);\n```",
    perLanguage: {
      typescript: {
        method: 'client.verify.verifications.create',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst verification = await client.verify.verifications.create(\n  'SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD',\n  { to: '+14155551212' },\n);\n\nconsole.log(verification.account_sid);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/verify/services/$SERVICE_SID/verifications \\\n    -H \'Content-Type: application/json\' \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET" \\\n    -d \'{\n          "to": "+14155551212"\n        }\'',
      },
      python: {
        method: 'verify.verifications.create',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nverification = client.verify.verifications.create(\n    service_sid="SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD",\n    to="+14155551212",\n)\nprint(verification.account_sid)',
      },
    },
  },
  {
    name: 'list',
    endpoint: '/api/v2/verify/verifications',
    httpMethod: 'get',
    summary: 'List account verifications',
    description: 'Account-scoped verification state used to recover terminal Verify events after an SSE gap.',
    stainlessPath: '(resource) verify.verifications > (method) list',
    qualified: 'client.verify.verifications.list',
    params: ['limit?: number;', 'offset?: number;', 'updated_at_gte?: string;'],
    response:
      "{ data: { channel: string; date_created: string; date_updated: string; service_sid: string; sid: string; status: string; date_completed?: string; to?: string; }[]; pagination: { count?: number; has_more?: boolean; limit?: number; offset?: number; }; status: 'OK'; }",
    markdown:
      "## list\n\n`client.verify.verifications.list(limit?: number, offset?: number, updated_at_gte?: string): { data: verification_state[]; pagination: object; status: 'OK'; }`\n\n**get** `/api/v2/verify/verifications`\n\nAccount-scoped verification state used to recover terminal Verify events after an SSE gap.\n\n### Parameters\n\n- `limit?: number`\n\n- `offset?: number`\n\n- `updated_at_gte?: string`\n\n### Returns\n\n- `{ data: { channel: string; date_created: string; date_updated: string; service_sid: string; sid: string; status: string; date_completed?: string; to?: string; }[]; pagination: { count?: number; has_more?: boolean; limit?: number; offset?: number; }; status: 'OK'; }`\n\n  - `data: { channel: string; date_created: string; date_updated: string; service_sid: string; sid: string; status: string; date_completed?: string; to?: string; }[]`\n  - `pagination: { count?: number; has_more?: boolean; limit?: number; offset?: number; }`\n  - `status: 'OK'`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst verifications = await client.verify.verifications.list();\n\nconsole.log(verifications);\n```",
    perLanguage: {
      typescript: {
        method: 'client.verify.verifications.list',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst verifications = await client.verify.verifications.list();\n\nconsole.log(verifications.data);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/verify/verifications \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'verify.verifications.list',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nverifications = client.verify.verifications.list()\nprint(verifications.data)',
      },
    },
  },
  {
    name: 'retrieve',
    endpoint: '/api/v2/verify/services/{service_sid}/verifications/{verification_sid}',
    httpMethod: 'get',
    summary: 'Retrieve a verification',
    description:
      'Returns the authoritative status for one Verification owned by the authenticated account.\nTwilio-compatible clients may send the API Key ID and API Secret Key with HTTP Basic authentication.\nTemporary bearer authentication is supported for account-scoped tokens; line-scoped temporary tokens\ncannot retrieve account-wide Verification state.\n',
    stainlessPath: '(resource) verify.verifications > (method) retrieve',
    qualified: 'client.verify.verifications.retrieve',
    params: ['service_sid: string;', 'verification_sid: string;'],
    response:
      "{ account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }; }",
    markdown:
      "## retrieve\n\n`client.verify.verifications.retrieve(service_sid: string, verification_sid: string): { account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: delivery_target; }`\n\n**get** `/api/v2/verify/services/{service_sid}/verifications/{verification_sid}`\n\nReturns the authoritative status for one Verification owned by the authenticated account.\nTwilio-compatible clients may send the API Key ID and API Secret Key with HTTP Basic authentication.\nTemporary bearer authentication is supported for account-scoped tokens; line-scoped temporary tokens\ncannot retrieve account-wide Verification state.\n\n\n### Parameters\n\n- `service_sid: string`\n\n- `verification_sid: string`\n\n### Returns\n\n- `{ account_sid: string; channel: 'imessage'; date_created: string; date_updated: string; expires_at: string; service_sid: string; sid: string; status: 'pending' | 'approved' | 'expired' | 'canceled'; to: string; url: string; delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }; }`\n\n  - `account_sid: string`\n  - `channel: 'imessage'`\n  - `date_created: string`\n  - `date_updated: string`\n  - `expires_at: string`\n  - `service_sid: string`\n  - `sid: string`\n  - `status: 'pending' | 'approved' | 'expired' | 'canceled'`\n  - `to: string`\n  - `url: string`\n  - `delivery_target?: { code: string; pool_number: string; sms_deep_link: string; }`\n\n### Example\n\n```typescript\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI();\n\nconst verification = await client.verify.verifications.retrieve('VRE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD', { service_sid: 'SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD' });\n\nconsole.log(verification);\n```",
    perLanguage: {
      typescript: {
        method: 'client.verify.verifications.retrieve',
        example:
          "import SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst verification = await client.verify.verifications.retrieve(\n  'VRE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD',\n  { service_sid: 'SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD' },\n);\n\nconsole.log(verification.account_sid);",
      },
      http: {
        example:
          'curl https://api.sendblue.co/api/v2/verify/services/$SERVICE_SID/verifications/$VERIFICATION_SID \\\n    -H "sb-api-key-id: $SENDBLUE_API_API_KEY" \\\n    -H "sb-api-secret-key: $SENDBLUE_API_API_SECRET"',
      },
      python: {
        method: 'verify.verifications.retrieve',
        example:
          'import os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\nverification = client.verify.verifications.retrieve(\n    verification_sid="VRE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD",\n    service_sid="SVE1CB97d8EBbDbaAae6d9B1ca0D1cFaAD",\n)\nprint(verification.account_sid)',
      },
    },
  },
];

const EMBEDDED_READMES: { language: string; content: string }[] = [
  {
    language: 'typescript',
    content:
      "# Sendblue API TypeScript API Library\n\n[![NPM version](https://img.shields.io/npm/v/sendblue.svg?label=npm%20(stable))](https://npmjs.org/package/sendblue) ![npm bundle size](https://img.shields.io/bundlephobia/minzip/sendblue)\n\nThis library provides convenient access to the Sendblue API REST API from server-side TypeScript or JavaScript.\n\n\n\nThe REST API documentation can be found on [docs.sendblue.com](https://docs.sendblue.com). The full API of this library can be found in [api.md](api.md).\n\nIt is generated with [Stainless](https://www.stainless.com/).\n\n## MCP Server\n\nUse the Sendblue API MCP Server to enable AI assistants to interact with this API, allowing them to explore endpoints, make test requests, and use documentation to help integrate this SDK into your application.\n\n[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en-US/install-mcp?name=sendblue-mcp&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInNlbmRibHVlLW1jcCJdLCJlbnYiOnsiU0VOREJMVUVfQVBJX0FQSV9LRVkiOiJNeSBBUEkgS2V5IiwiU0VOREJMVUVfQVBJX0FQSV9TRUNSRVQiOiJNeSBBUEkgU2VjcmV0In19)\n[![Install in VS Code](https://img.shields.io/badge/_-Add_to_VS_Code-blue?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MCA0MCI+PHBhdGggZmlsbD0iI0VFRSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMzAuMjM1IDM5Ljg4NGEyLjQ5MSAyLjQ5MSAwIDAgMS0xLjc4MS0uNzNMMTIuNyAyNC43OGwtMy40NiAyLjYyNC0zLjQwNiAyLjU4MmExLjY2NSAxLjY2NSAwIDAgMS0xLjA4Mi4zMzggMS42NjQgMS42NjQgMCAwIDEtMS4wNDYtLjQzMWwtMi4yLTJhMS42NjYgMS42NjYgMCAwIDEgMC0yLjQ2M0w3LjQ1OCAyMCA0LjY3IDE3LjQ1MyAxLjUwNyAxNC41N2ExLjY2NSAxLjY2NSAwIDAgMSAwLTIuNDYzbDIuMi0yYTEuNjY1IDEuNjY1IDAgMCAxIDIuMTMtLjA5N2w2Ljg2MyA1LjIwOUwyOC40NTIuODQ0YTIuNDg4IDIuNDg4IDAgMCAxIDEuODQxLS43MjljLjM1MS4wMDkuNjk5LjA5MSAxLjAxOS4yNDVsOC4yMzYgMy45NjFhMi41IDIuNSAwIDAgMSAxLjQxNSAyLjI1M3YuMDk5LS4wNDVWMzMuMzd2LS4wNDUuMDk1YTIuNTAxIDIuNTAxIDAgMCAxLTEuNDE2IDIuMjU3bC04LjIzNSAzLjk2MWEyLjQ5MiAyLjQ5MiAwIDAgMS0xLjA3Ny4yNDZabS43MTYtMjguOTQ3LTExLjk0OCA5LjA2MiAxMS45NTIgOS4wNjUtLjAwNC0xOC4xMjdaIi8+PC9zdmc+)](https://vscode.stainless.com/mcp/%7B%22name%22%3A%22sendblue-mcp%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22sendblue-mcp%22%5D%2C%22env%22%3A%7B%22SENDBLUE_API_API_KEY%22%3A%22My%20API%20Key%22%2C%22SENDBLUE_API_API_SECRET%22%3A%22My%20API%20Secret%22%7D%7D)\n\n> Note: You may need to set environment variables in your MCP client.\n\n## Installation\n\n```sh\nnpm install sendblue\n```\n\n\n\n## Usage\n\nThe full API of this library can be found in [api.md](api.md).\n\n<!-- prettier-ignore -->\n```js\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst messageResponse = await client.messages.send({\n  number: 'REPLACE_ME',\n  content: 'REPLACE_ME',\n  from_number: 'REPLACE_ME',\n});\n\nconsole.log(messageResponse.reaction_target_guid);\n```\n\n\n\n### Request & Response types\n\nThis library includes TypeScript definitions for all request params and response fields. You may import and use them like so:\n\n<!-- prettier-ignore -->\n```ts\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  apiKey: process.env['SENDBLUE_API_API_KEY'], // This is the default and can be omitted\n  apiSecret: process.env['SENDBLUE_API_API_SECRET'], // This is the default and can be omitted\n});\n\nconst params: SendblueAPI.MessageSendParams = {\n  number: 'REPLACE_ME',\n  content: 'REPLACE_ME',\n  from_number: 'REPLACE_ME',\n};\nconst messageResponse: SendblueAPI.MessageResponse = await client.messages.send(params);\n```\n\nDocumentation for each method, request param, and response field are available in docstrings and will appear on hover in most modern editors.\n\n\n\n\n\n## Handling errors\n\nWhen the library is unable to connect to the API,\nor if the API returns a non-success status code (i.e., 4xx or 5xx response),\na subclass of `APIError` will be thrown:\n\n<!-- prettier-ignore -->\n```ts\nconst messageResponse = await client.messages\n  .send({\n    number: 'REPLACE_ME',\n    content: 'REPLACE_ME',\n    from_number: 'REPLACE_ME',\n  })\n  .catch(async (err) => {\n    if (err instanceof SendblueAPI.APIError) {\n      console.log(err.status); // 400\n      console.log(err.name); // BadRequestError\n      console.log(err.headers); // {server: 'nginx', ...}\n    } else {\n      throw err;\n    }\n  });\n```\n\nError codes are as follows:\n\n| Status Code | Error Type                 |\n| ----------- | -------------------------- |\n| 400         | `BadRequestError`          |\n| 401         | `AuthenticationError`      |\n| 403         | `PermissionDeniedError`    |\n| 404         | `NotFoundError`            |\n| 422         | `UnprocessableEntityError` |\n| 429         | `RateLimitError`           |\n| >=500       | `InternalServerError`      |\n| N/A         | `APIConnectionError`       |\n\n### Retries\n\nCertain errors will be automatically retried 2 times by default, with a short exponential backoff.\nConnection errors (for example, due to a network connectivity problem), 408 Request Timeout, 409 Conflict,\n429 Rate Limit, and >=500 Internal errors will all be retried by default.\n\nYou can use the `maxRetries` option to configure or disable this:\n\n<!-- prettier-ignore -->\n```js\n// Configure the default for all requests:\nconst client = new SendblueAPI({\n  maxRetries: 0, // default is 2\n});\n\n// Or, configure per-request:\nawait client.messages.send({\n  number: 'REPLACE_ME',\n  content: 'REPLACE_ME',\n  from_number: 'REPLACE_ME',\n}, {\n  maxRetries: 5,\n});\n```\n\n### Timeouts\n\nRequests time out after 1 minute by default. You can configure this with a `timeout` option:\n\n<!-- prettier-ignore -->\n```ts\n// Configure the default for all requests:\nconst client = new SendblueAPI({\n  timeout: 20 * 1000, // 20 seconds (default is 1 minute)\n});\n\n// Override per-request:\nawait client.messages.send({\n  number: 'REPLACE_ME',\n  content: 'REPLACE_ME',\n  from_number: 'REPLACE_ME',\n}, {\n  timeout: 5 * 1000,\n});\n```\n\nOn timeout, an `APIConnectionTimeoutError` is thrown.\n\nNote that requests which time out will be [retried twice by default](#retries).\n\n\n\n\n\n## Advanced Usage\n\n### Accessing raw Response data (e.g., headers)\n\nThe \"raw\" `Response` returned by `fetch()` can be accessed through the `.asResponse()` method on the `APIPromise` type that all methods return.\nThis method returns as soon as the headers for a successful response are received and does not consume the response body, so you are free to write custom parsing or streaming logic.\n\nYou can also use the `.withResponse()` method to get the raw `Response` along with the parsed data.\nUnlike `.asResponse()` this method consumes the body, returning once it is parsed.\n\n<!-- prettier-ignore -->\n```ts\nconst client = new SendblueAPI();\n\nconst response = await client.messages\n  .send({\n    number: 'REPLACE_ME',\n    content: 'REPLACE_ME',\n    from_number: 'REPLACE_ME',\n  })\n  .asResponse();\nconsole.log(response.headers.get('X-My-Header'));\nconsole.log(response.statusText); // access the underlying Response object\n\nconst { data: messageResponse, response: raw } = await client.messages\n  .send({\n    number: 'REPLACE_ME',\n    content: 'REPLACE_ME',\n    from_number: 'REPLACE_ME',\n  })\n  .withResponse();\nconsole.log(raw.headers.get('X-My-Header'));\nconsole.log(messageResponse.reaction_target_guid);\n```\n\n### Logging\n\n> [!IMPORTANT]\n> All log messages are intended for debugging only. The format and content of log messages\n> may change between releases.\n\n#### Log levels\n\nThe log level can be configured in two ways:\n\n1. Via the `SENDBLUE_API_LOG` environment variable\n2. Using the `logLevel` client option (overrides the environment variable if set)\n\n```ts\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  logLevel: 'debug', // Show all log messages\n});\n```\n\nAvailable log levels, from most to least verbose:\n\n- `'debug'` - Show debug messages, info, warnings, and errors\n- `'info'` - Show info messages, warnings, and errors\n- `'warn'` - Show warnings and errors (default)\n- `'error'` - Show only errors\n- `'off'` - Disable all logging\n\nAt the `'debug'` level, all HTTP requests and responses are logged, including headers and bodies.\nSome authentication-related headers are redacted, but sensitive data in request and response bodies\nmay still be visible.\n\n#### Custom logger\n\nBy default, this library logs to `globalThis.console`. You can also provide a custom logger.\nMost logging libraries are supported, including [pino](https://www.npmjs.com/package/pino), [winston](https://www.npmjs.com/package/winston), [bunyan](https://www.npmjs.com/package/bunyan), [consola](https://www.npmjs.com/package/consola), [signale](https://www.npmjs.com/package/signale), and [@std/log](https://jsr.io/@std/log). If your logger doesn't work, please open an issue.\n\nWhen providing a custom logger, the `logLevel` option still controls which messages are emitted, messages\nbelow the configured level will not be sent to your logger.\n\n```ts\nimport SendblueAPI from 'sendblue';\nimport pino from 'pino';\n\nconst logger = pino();\n\nconst client = new SendblueAPI({\n  logger: logger.child({ name: 'SendblueAPI' }),\n  logLevel: 'debug', // Send all messages to pino, allowing it to filter\n});\n```\n\n### Making custom/undocumented requests\n\nThis library is typed for convenient access to the documented API. If you need to access undocumented\nendpoints, params, or response properties, the library can still be used.\n\n#### Undocumented endpoints\n\nTo make requests to undocumented endpoints, you can use `client.get`, `client.post`, and other HTTP verbs.\nOptions on the client, such as retries, will be respected when making these requests.\n\n```ts\nawait client.post('/some/path', {\n  body: { some_prop: 'foo' },\n  query: { some_query_arg: 'bar' },\n});\n```\n\n#### Undocumented request params\n\nTo make requests using undocumented parameters, you may use `// @ts-expect-error` on the undocumented\nparameter. This library doesn't validate at runtime that the request matches the type, so any extra values you\nsend will be sent as-is.\n\n```ts\nclient.messages.send({\n  // ...\n  // @ts-expect-error baz is not yet public\n  baz: 'undocumented option',\n});\n```\n\nFor requests with the `GET` verb, any extra params will be in the query, all other requests will send the\nextra param in the body.\n\nIf you want to explicitly send an extra argument, you can do so with the `query`, `body`, and `headers` request\noptions.\n\n#### Undocumented response properties\n\nTo access undocumented response properties, you may access the response object with `// @ts-expect-error` on\nthe response object, or cast the response object to the requisite type. Like the request params, we do not\nvalidate or strip extra properties from the response from the API.\n\n### Customizing the fetch client\n\nBy default, this library expects a global `fetch` function is defined.\n\nIf you want to use a different `fetch` function, you can either polyfill the global:\n\n```ts\nimport fetch from 'my-fetch';\n\nglobalThis.fetch = fetch;\n```\n\nOr pass it to the client:\n\n```ts\nimport SendblueAPI from 'sendblue';\nimport fetch from 'my-fetch';\n\nconst client = new SendblueAPI({ fetch });\n```\n\n### Fetch options\n\nIf you want to set custom `fetch` options without overriding the `fetch` function, you can provide a `fetchOptions` object when instantiating the client or making a request. (Request-specific options override client options.)\n\n```ts\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  fetchOptions: {\n    // `RequestInit` options\n  },\n});\n```\n\n#### Configuring proxies\n\nTo modify proxy behavior, you can provide custom `fetchOptions` that add runtime-specific proxy\noptions to requests:\n\n<img src=\"https://raw.githubusercontent.com/stainless-api/sdk-assets/refs/heads/main/node.svg\" align=\"top\" width=\"18\" height=\"21\"> **Node** <sup>[[docs](https://github.com/nodejs/undici/blob/main/docs/docs/api/ProxyAgent.md#example---proxyagent-with-fetch)]</sup>\n\n```ts\nimport SendblueAPI from 'sendblue';\nimport * as undici from 'undici';\n\nconst proxyAgent = new undici.ProxyAgent('http://localhost:8888');\nconst client = new SendblueAPI({\n  fetchOptions: {\n    dispatcher: proxyAgent,\n  },\n});\n```\n\n<img src=\"https://raw.githubusercontent.com/stainless-api/sdk-assets/refs/heads/main/bun.svg\" align=\"top\" width=\"18\" height=\"21\"> **Bun** <sup>[[docs](https://bun.sh/guides/http/proxy)]</sup>\n\n```ts\nimport SendblueAPI from 'sendblue';\n\nconst client = new SendblueAPI({\n  fetchOptions: {\n    proxy: 'http://localhost:8888',\n  },\n});\n```\n\n<img src=\"https://raw.githubusercontent.com/stainless-api/sdk-assets/refs/heads/main/deno.svg\" align=\"top\" width=\"18\" height=\"21\"> **Deno** <sup>[[docs](https://docs.deno.com/api/deno/~/Deno.createHttpClient)]</sup>\n\n```ts\nimport SendblueAPI from 'npm:sendblue';\n\nconst httpClient = Deno.createHttpClient({ proxy: { url: 'http://localhost:8888' } });\nconst client = new SendblueAPI({\n  fetchOptions: {\n    client: httpClient,\n  },\n});\n```\n\n## Frequently Asked Questions\n\n## Semantic versioning\n\nThis package generally follows [SemVer](https://semver.org/spec/v2.0.0.html) conventions, though certain backwards-incompatible changes may be released as minor versions:\n\n1. Changes that only affect static types, without breaking runtime behavior.\n2. Changes to library internals which are technically public but not intended or documented for external use. _(Please open a GitHub issue to let us know if you are relying on such internals.)_\n3. Changes that we do not expect to impact the vast majority of users in practice.\n\nWe take backwards-compatibility seriously and work hard to ensure you can rely on a smooth upgrade experience.\n\nWe are keen for your feedback; please open an [issue](https://www.github.com/sendblue-api/sendblue-ts/issues) with questions, bugs, or suggestions.\n\n## Requirements\n\nTypeScript >= 4.9 is supported.\n\nThe following runtimes are supported:\n\n- Web browsers (Up-to-date Chrome, Firefox, Safari, Edge, and more)\n- Node.js 20 LTS or later ([non-EOL](https://endoflife.date/nodejs)) versions.\n- Deno v1.28.0 or higher.\n- Bun 1.0 or later.\n- Cloudflare Workers.\n- Vercel Edge Runtime.\n- Jest 28 or greater with the `\"node\"` environment (`\"jsdom\"` is not supported at this time).\n- Nitro v2.6 or greater.\n\nNote that React Native is not supported at this time.\n\nIf you are interested in other runtime environments, please open or upvote an issue on GitHub.\n\n## Contributing\n\nSee [the contributing documentation](./CONTRIBUTING.md).\n",
  },
  {
    language: 'python',
    content:
      '# Sendblue API Python API library\n\n<!-- prettier-ignore -->\n[![PyPI version](https://img.shields.io/pypi/v/sendblue.svg?label=pypi%20(stable))](https://pypi.org/project/sendblue/)\n\nThe Sendblue API Python library provides convenient access to the Sendblue API REST API from any Python 3.9+\napplication. The library includes type definitions for all request params and response fields,\nand offers both synchronous and asynchronous clients powered by [httpx](https://github.com/encode/httpx).\n\n\n\nIt is generated with [Stainless](https://www.stainless.com/).\n\n## MCP Server\n\nUse the Sendblue API MCP Server to enable AI assistants to interact with this API, allowing them to explore endpoints, make test requests, and use documentation to help integrate this SDK into your application.\n\n[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en-US/install-mcp?name=sendblue-mcp&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInNlbmRibHVlLW1jcCJdLCJlbnYiOnsiU0VOREJMVUVfQVBJX0FQSV9LRVkiOiJNeSBBUEkgS2V5IiwiU0VOREJMVUVfQVBJX0FQSV9TRUNSRVQiOiJNeSBBUEkgU2VjcmV0In19)\n[![Install in VS Code](https://img.shields.io/badge/_-Add_to_VS_Code-blue?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MCA0MCI+PHBhdGggZmlsbD0iI0VFRSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMzAuMjM1IDM5Ljg4NGEyLjQ5MSAyLjQ5MSAwIDAgMS0xLjc4MS0uNzNMMTIuNyAyNC43OGwtMy40NiAyLjYyNC0zLjQwNiAyLjU4MmExLjY2NSAxLjY2NSAwIDAgMS0xLjA4Mi4zMzggMS42NjQgMS42NjQgMCAwIDEtMS4wNDYtLjQzMWwtMi4yLTJhMS42NjYgMS42NjYgMCAwIDEgMC0yLjQ2M0w3LjQ1OCAyMCA0LjY3IDE3LjQ1MyAxLjUwNyAxNC41N2ExLjY2NSAxLjY2NSAwIDAgMSAwLTIuNDYzbDIuMi0yYTEuNjY1IDEuNjY1IDAgMCAxIDIuMTMtLjA5N2w2Ljg2MyA1LjIwOUwyOC40NTIuODQ0YTIuNDg4IDIuNDg4IDAgMCAxIDEuODQxLS43MjljLjM1MS4wMDkuNjk5LjA5MSAxLjAxOS4yNDVsOC4yMzYgMy45NjFhMi41IDIuNSAwIDAgMSAxLjQxNSAyLjI1M3YuMDk5LS4wNDVWMzMuMzd2LS4wNDUuMDk1YTIuNTAxIDIuNTAxIDAgMCAxLTEuNDE2IDIuMjU3bC04LjIzNSAzLjk2MWEyLjQ5MiAyLjQ5MiAwIDAgMS0xLjA3Ny4yNDZabS43MTYtMjguOTQ3LTExLjk0OCA5LjA2MiAxMS45NTIgOS4wNjUtLjAwNC0xOC4xMjdaIi8+PC9zdmc+)](https://vscode.stainless.com/mcp/%7B%22name%22%3A%22sendblue-mcp%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22sendblue-mcp%22%5D%2C%22env%22%3A%7B%22SENDBLUE_API_API_KEY%22%3A%22My%20API%20Key%22%2C%22SENDBLUE_API_API_SECRET%22%3A%22My%20API%20Secret%22%7D%7D)\n\n> Note: You may need to set environment variables in your MCP client.\n\n## Documentation\n\nThe REST API documentation can be found on [docs.sendblue.com](https://docs.sendblue.com). The full API of this library can be found in [api.md](api.md).\n\n## Installation\n\n```sh\n# install from PyPI\npip install sendblue\n```\n\n## Usage\n\nThe full API of this library can be found in [api.md](api.md).\n\n```python\nimport os\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\n\nmessage_response = client.messages.send(\n    number="REPLACE_ME",\n    content="REPLACE_ME",\n    from_number="REPLACE_ME",\n)\nprint(message_response.reaction_target_guid)\n```\n\nWhile you can provide an `api_key` keyword argument,\nwe recommend using [python-dotenv](https://pypi.org/project/python-dotenv/)\nto add `SENDBLUE_API_API_KEY="My API Key"` to your `.env` file\nso that your API Key is not stored in source control.\n\n## Async usage\n\nSimply import `AsyncSendblueAPI` instead of `SendblueAPI` and use `await` with each API call:\n\n```python\nimport os\nimport asyncio\nfrom sendblue_api import AsyncSendblueAPI\n\nclient = AsyncSendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n)\n\nasync def main() -> None:\n  message_response = await client.messages.send(\n      number="REPLACE_ME",\n      content="REPLACE_ME",\n      from_number="REPLACE_ME",\n  )\n  print(message_response.reaction_target_guid)\n\nasyncio.run(main())\n```\n\nFunctionality between the synchronous and asynchronous clients is otherwise identical.\n\n### With aiohttp\n\nBy default, the async client uses `httpx` for HTTP requests. However, for improved concurrency performance you may also use `aiohttp` as the HTTP backend.\n\nYou can enable this by installing `aiohttp`:\n\n```sh\n# install from PyPI\npip install sendblue[aiohttp]\n```\n\nThen you can enable it by instantiating the client with `http_client=DefaultAioHttpClient()`:\n\n```python\nimport os\nimport asyncio\nfrom sendblue_api import DefaultAioHttpClient\nfrom sendblue_api import AsyncSendblueAPI\n\nasync def main() -> None:\n  async with AsyncSendblueAPI(\n    api_key=os.environ.get("SENDBLUE_API_API_KEY"),  # This is the default and can be omitted\n    api_secret=os.environ.get("SENDBLUE_API_API_SECRET"),  # This is the default and can be omitted\n    http_client=DefaultAioHttpClient(),\n) as client:\n    message_response = await client.messages.send(\n        number="REPLACE_ME",\n        content="REPLACE_ME",\n        from_number="REPLACE_ME",\n    )\n    print(message_response.reaction_target_guid)\n\nasyncio.run(main())\n```\n\n\n\n## Using types\n\nNested request parameters are [TypedDicts](https://docs.python.org/3/library/typing.html#typing.TypedDict). Responses are [Pydantic models](https://docs.pydantic.dev) which also provide helper methods for things like:\n\n- Serializing back into JSON, `model.to_json()`\n- Converting to a dictionary, `model.to_dict()`\n\nTyped requests and responses provide autocomplete and documentation within your editor. If you would like to see type errors in VS Code to help catch bugs earlier, set `python.analysis.typeCheckingMode` to `basic`.\n\n\n\n## Nested params\n\nNested parameters are dictionaries, typed using `TypedDict`, for example:\n\n```python\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI()\n\nmessage_response = client.messages.send(\n    number="+19998887777",\n    app_card={\n        "app_name": "My App",\n        "extension_bundle_id": "com.example.myapp.MessagesExtension",\n        "layout": {},\n        "team_id": "ABCDE12345",\n        "url": "https://example.com/deep-link",\n    },\n)\nprint(message_response.app_card)\n```\n\n\n\n## Handling errors\n\nWhen the library is unable to connect to the API (for example, due to network connection problems or a timeout), a subclass of `sendblue_api.APIConnectionError` is raised.\n\nWhen the API returns a non-success status code (that is, 4xx or 5xx\nresponse), a subclass of `sendblue_api.APIStatusError` is raised, containing `status_code` and `response` properties.\n\nAll errors inherit from `sendblue_api.APIError`.\n\n```python\nimport sendblue_api\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI()\n\ntry:\n    client.messages.send(\n        number="REPLACE_ME",\n        content="REPLACE_ME",\n        from_number="REPLACE_ME",\n    )\nexcept sendblue_api.APIConnectionError as e:\n    print("The server could not be reached")\n    print(e.__cause__) # an underlying Exception, likely raised within httpx.\nexcept sendblue_api.RateLimitError as e:\n    print("A 429 status code was received; we should back off a bit.")\nexcept sendblue_api.APIStatusError as e:\n    print("Another non-200-range status code was received")\n    print(e.status_code)\n    print(e.response)\n```\n\nError codes are as follows:\n\n| Status Code | Error Type                 |\n| ----------- | -------------------------- |\n| 400         | `BadRequestError`          |\n| 401         | `AuthenticationError`      |\n| 403         | `PermissionDeniedError`    |\n| 404         | `NotFoundError`            |\n| 422         | `UnprocessableEntityError` |\n| 429         | `RateLimitError`           |\n| >=500       | `InternalServerError`      |\n| N/A         | `APIConnectionError`       |\n\n### Retries\n\nCertain errors are automatically retried 2 times by default, with a short exponential backoff.\nConnection errors (for example, due to a network connectivity problem), 408 Request Timeout, 409 Conflict,\n429 Rate Limit, and >=500 Internal errors are all retried by default.\n\nYou can use the `max_retries` option to configure or disable retry settings:\n\n```python\nfrom sendblue_api import SendblueAPI\n\n# Configure the default for all requests:\nclient = SendblueAPI(\n    # default is 2\n    max_retries=0,\n)\n\n# Or, configure per-request:\nclient.with_options(max_retries = 5).messages.send(\n    number="REPLACE_ME",\n    content="REPLACE_ME",\n    from_number="REPLACE_ME",\n)\n```\n\n### Timeouts\n\nBy default requests time out after 1 minute. You can configure this with a `timeout` option,\nwhich accepts a float or an [`httpx.Timeout`](https://www.python-httpx.org/advanced/timeouts/#fine-tuning-the-configuration) object:\n\n```python\nfrom sendblue_api import SendblueAPI\n\n# Configure the default for all requests:\nclient = SendblueAPI(\n    # 20 seconds (default is 1 minute)\n    timeout=20.0,\n)\n\n# More granular control:\nclient = SendblueAPI(\n    timeout=httpx.Timeout(60.0, read=5.0, write=10.0, connect=2.0),\n)\n\n# Override per-request:\nclient.with_options(timeout = 5.0).messages.send(\n    number="REPLACE_ME",\n    content="REPLACE_ME",\n    from_number="REPLACE_ME",\n)\n```\n\nOn timeout, an `APITimeoutError` is thrown.\n\nNote that requests that time out are [retried twice by default](#retries).\n\n\n\n## Advanced\n\n### Logging\n\nWe use the standard library [`logging`](https://docs.python.org/3/library/logging.html) module.\n\nYou can enable logging by setting the environment variable `SENDBLUE_API_LOG` to `info`.\n\n```shell\n$ export SENDBLUE_API_LOG=info\n```\n\nOr to `debug` for more verbose logging.\n\n### How to tell whether `None` means `null` or missing\n\nIn an API response, a field may be explicitly `null`, or missing entirely; in either case, its value is `None` in this library. You can differentiate the two cases with `.model_fields_set`:\n\n```py\nif response.my_field is None:\n  if \'my_field\' not in response.model_fields_set:\n    print(\'Got json like {}, without a "my_field" key present at all.\')\n  else:\n    print(\'Got json like {"my_field": null}.\')\n```\n\n### Accessing raw response data (e.g. headers)\n\nThe "raw" Response object can be accessed by prefixing `.with_raw_response.` to any HTTP method call, e.g.,\n\n```py\nfrom sendblue_api import SendblueAPI\n\nclient = SendblueAPI()\nresponse = client.messages.with_raw_response.send(\n    number="REPLACE_ME",\n    content="REPLACE_ME",\n    from_number="REPLACE_ME",\n)\nprint(response.headers.get(\'X-My-Header\'))\n\nmessage = response.parse()  # get the object that `messages.send()` would have returned\nprint(message.reaction_target_guid)\n```\n\nThese methods return an [`APIResponse`](https://github.com/sendblue-api/sendblue-py/tree/main/src/sendblue_api/_response.py) object.\n\nThe async client returns an [`AsyncAPIResponse`](https://github.com/sendblue-api/sendblue-py/tree/main/src/sendblue_api/_response.py) with the same structure, the only difference being `await`able methods for reading the response content.\n\n#### `.with_streaming_response`\n\nThe above interface eagerly reads the full response body when you make the request, which may not always be what you want.\n\nTo stream the response body, use `.with_streaming_response` instead, which requires a context manager and only reads the response body once you call `.read()`, `.text()`, `.json()`, `.iter_bytes()`, `.iter_text()`, `.iter_lines()` or `.parse()`. In the async client, these are async methods.\n\n```python\nwith client.messages.with_streaming_response.send(\n    number="REPLACE_ME",\n    content="REPLACE_ME",\n    from_number="REPLACE_ME",\n) as response :\n    print(response.headers.get(\'X-My-Header\'))\n\n    for line in response.iter_lines():\n      print(line)\n```\n\nThe context manager is required so that the response will reliably be closed.\n\n### Making custom/undocumented requests\n\nThis library is typed for convenient access to the documented API.\n\nIf you need to access undocumented endpoints, params, or response properties, the library can still be used.\n\n#### Undocumented endpoints\n\nTo make requests to undocumented endpoints, you can make requests using `client.get`, `client.post`, and other\nhttp verbs. Options on the client will be respected (such as retries) when making this request.\n\n```py\nimport httpx\n\nresponse = client.post(\n    "/foo",\n    cast_to=httpx.Response,\n    body={"my_param": True},\n)\n\nprint(response.headers.get("x-foo"))\n```\n\n#### Undocumented request params\n\nIf you want to explicitly send an extra param, you can do so with the `extra_query`, `extra_body`, and `extra_headers` request\noptions.\n\n#### Undocumented response properties\n\nTo access undocumented response properties, you can access the extra fields like `response.unknown_prop`. You\ncan also get all the extra fields on the Pydantic model as a dict with\n[`response.model_extra`](https://docs.pydantic.dev/latest/api/base_model/#pydantic.BaseModel.model_extra).\n\n### Configuring the HTTP client\n\nYou can directly override the [httpx client](https://www.python-httpx.org/api/#client) to customize it for your use case, including:\n\n- Support for [proxies](https://www.python-httpx.org/advanced/proxies/)\n- Custom [transports](https://www.python-httpx.org/advanced/transports/)\n- Additional [advanced](https://www.python-httpx.org/advanced/clients/) functionality\n\n```python\nimport httpx\nfrom sendblue_api import SendblueAPI, DefaultHttpxClient\n\nclient = SendblueAPI(\n    # Or use the `SENDBLUE_API_BASE_URL` env var\n    base_url="http://my.test.server.example.com:8083",\n    http_client=DefaultHttpxClient(proxy="http://my.test.proxy.example.com", transport=httpx.HTTPTransport(local_address="0.0.0.0")),\n)\n```\n\nYou can also customize the client on a per-request basis by using `with_options()`:\n\n```python\nclient.with_options(http_client=DefaultHttpxClient(...))\n```\n\n### Managing HTTP resources\n\nBy default the library closes underlying HTTP connections whenever the client is [garbage collected](https://docs.python.org/3/reference/datamodel.html#object.__del__). You can manually close the client using the `.close()` method if desired, or with a context manager that closes when exiting.\n\n```py\nfrom sendblue_api import SendblueAPI\n\nwith SendblueAPI() as client:\n  # make requests here\n  ...\n\n# HTTP client is now closed\n```\n\n## Versioning\n\nThis package generally follows [SemVer](https://semver.org/spec/v2.0.0.html) conventions, though certain backwards-incompatible changes may be released as minor versions:\n\n1. Changes that only affect static types, without breaking runtime behavior.\n2. Changes to library internals which are technically public but not intended or documented for external use. _(Please open a GitHub issue to let us know if you are relying on such internals.)_\n3. Changes that we do not expect to impact the vast majority of users in practice.\n\nWe take backwards-compatibility seriously and work hard to ensure you can rely on a smooth upgrade experience.\n\nWe are keen for your feedback; please open an [issue](https://www.github.com/sendblue-api/sendblue-py/issues) with questions, bugs, or suggestions.\n\n### Determining the installed version\n\nIf you\'ve upgraded to the latest version but aren\'t seeing any new features you were expecting then your python environment is likely still using an older version.\n\nYou can determine the version that is being used at runtime with:\n\n```py\nimport sendblue_api\nprint(sendblue_api.__version__)\n```\n\n## Requirements\n\nPython 3.9 or higher.\n\n## Contributing\n\nSee [the contributing documentation](./CONTRIBUTING.md).\n',
  },
];

const INDEX_OPTIONS = {
  fields: [
    'name',
    'endpoint',
    'summary',
    'description',
    'qualified',
    'stainlessPath',
    'content',
    'sectionContext',
  ],
  storeFields: ['kind', '_original'],
  searchOptions: {
    prefix: true,
    fuzzy: 0.1,
    boost: {
      name: 5,
      stainlessPath: 3,
      endpoint: 3,
      qualified: 3,
      summary: 2,
      content: 1,
      description: 1,
    } as Record<string, number>,
  },
};

/**
 * Self-contained local search engine backed by MiniSearch.
 * Method data is embedded at SDK build time; prose documents
 * can be loaded from an optional docs directory at runtime.
 */
export class LocalDocsSearch {
  private methodIndex: MiniSearch<MiniSearchDocument>;
  private proseIndex: MiniSearch<MiniSearchDocument>;

  private constructor() {
    this.methodIndex = new MiniSearch<MiniSearchDocument>(INDEX_OPTIONS);
    this.proseIndex = new MiniSearch<MiniSearchDocument>(INDEX_OPTIONS);
  }

  static async create(opts?: { docsDir?: string }): Promise<LocalDocsSearch> {
    const instance = new LocalDocsSearch();
    instance.indexMethods(EMBEDDED_METHODS);
    for (const readme of EMBEDDED_READMES) {
      instance.indexProse(readme.content, `readme:${readme.language}`);
    }
    if (opts?.docsDir) {
      await instance.loadDocsDirectory(opts.docsDir);
    }
    return instance;
  }

  search(props: {
    query: string;
    language?: string;
    detail?: string;
    maxResults?: number;
    maxLength?: number;
  }): SearchResult {
    const { query, language = 'typescript', detail = 'default', maxResults = 5, maxLength = 100_000 } = props;

    const useMarkdown = detail === 'verbose' || detail === 'high';

    // Search both indices and merge results by score.
    // Filter prose hits so language-tagged content (READMEs and docs with
    // frontmatter) only matches the requested language.
    const methodHits = this.methodIndex
      .search(query)
      .map((hit) => ({ ...hit, _kind: 'http_method' as const }));
    const proseHits = this.proseIndex
      .search(query)
      .filter((hit) => {
        const source = ((hit as Record<string, unknown>)['_original'] as ProseChunk | undefined)?.source;
        if (!source) return true;
        // Check for language-tagged sources: "readme:<lang>" or "lang:<lang>:<filename>"
        let taggedLang: string | undefined;
        if (source.startsWith('readme:')) taggedLang = source.slice('readme:'.length);
        else if (source.startsWith('lang:')) taggedLang = source.split(':')[1];
        if (!taggedLang) return true;
        return taggedLang === language || (language === 'javascript' && taggedLang === 'typescript');
      })
      .map((hit) => ({ ...hit, _kind: 'prose' as const }));
    const merged = [...methodHits, ...proseHits].sort((a, b) => b.score - a.score);
    const top = merged.slice(0, maxResults);

    const fullResults: (string | Record<string, unknown>)[] = [];

    for (const hit of top) {
      const original = (hit as Record<string, unknown>)['_original'];
      if (hit._kind === 'http_method') {
        const m = original as MethodEntry;
        if (useMarkdown && m.markdown) {
          fullResults.push(m.markdown);
        } else {
          // Use per-language data when available, falling back to the
          // top-level fields (which are TypeScript-specific in the
          // legacy codepath).
          const langData = m.perLanguage?.[language];
          fullResults.push({
            method: langData?.method ?? m.qualified,
            summary: m.summary,
            description: m.description,
            endpoint: `${m.httpMethod.toUpperCase()} ${m.endpoint}`,
            ...(langData?.example ? { example: langData.example } : {}),
            ...(m.params ? { params: m.params } : {}),
            ...(m.response ? { response: m.response } : {}),
          });
        }
      } else {
        const c = original as ProseChunk;
        fullResults.push({
          content: c.content,
          ...(c.source ? { source: c.source } : {}),
        });
      }
    }

    let totalLength = 0;
    const results: (string | Record<string, unknown>)[] = [];
    for (const result of fullResults) {
      const len = typeof result === 'string' ? result.length : JSON.stringify(result).length;
      totalLength += len;
      if (totalLength > maxLength) break;
      results.push(result);
    }

    if (results.length < fullResults.length) {
      results.unshift(`Truncated; showing ${results.length} of ${fullResults.length} results.`);
    }

    return { results };
  }

  private indexMethods(methods: MethodEntry[]): void {
    const docs: MiniSearchDocument[] = methods.map((m, i) => ({
      id: `method-${i}`,
      kind: 'http_method' as const,
      name: m.name,
      endpoint: m.endpoint,
      summary: m.summary,
      description: m.description,
      qualified: m.qualified,
      stainlessPath: m.stainlessPath,
      _original: m as unknown as Record<string, unknown>,
    }));
    if (docs.length > 0) {
      this.methodIndex.addAll(docs);
    }
  }

  private async loadDocsDirectory(docsDir: string): Promise<void> {
    let entries;
    try {
      entries = await fs.readdir(docsDir, { withFileTypes: true });
    } catch (err) {
      getLogger().warn({ err, docsDir }, 'Could not read docs directory');
      return;
    }

    const files = entries
      .filter((e) => e.isFile())
      .filter((e) => e.name.endsWith('.md') || e.name.endsWith('.markdown') || e.name.endsWith('.json'));

    for (const file of files) {
      try {
        const filePath = path.join(docsDir, file.name);
        const content = await fs.readFile(filePath, 'utf-8');

        if (file.name.endsWith('.json')) {
          const texts = extractTexts(JSON.parse(content));
          if (texts.length > 0) {
            this.indexProse(texts.join('\n\n'), file.name);
          }
        } else {
          // Parse optional YAML frontmatter for language tagging.
          // Files with a "language" field in frontmatter will only
          // surface in searches for that language.
          //
          // Example:
          //   ---
          //   language: python
          //   ---
          //   # Error handling in Python
          //   ...
          const frontmatter = parseFrontmatter(content);
          const source = frontmatter.language ? `lang:${frontmatter.language}:${file.name}` : file.name;
          this.indexProse(content, source);
        }
      } catch (err) {
        getLogger().warn({ err, file: file.name }, 'Failed to index docs file');
      }
    }
  }

  private indexProse(markdown: string, source: string): void {
    const chunks = chunkMarkdown(markdown);
    const baseId = this.proseIndex.documentCount;

    const docs: MiniSearchDocument[] = chunks.map((chunk, i) => ({
      id: `prose-${baseId + i}`,
      kind: 'prose' as const,
      content: chunk.content,
      ...(chunk.sectionContext != null ? { sectionContext: chunk.sectionContext } : {}),
      _original: { ...chunk, source } as unknown as Record<string, unknown>,
    }));

    if (docs.length > 0) {
      this.proseIndex.addAll(docs);
    }
  }
}

/** Lightweight markdown chunker — splits on headers, chunks by word count. */
function chunkMarkdown(markdown: string): { content: string; tag: string; sectionContext?: string }[] {
  // Strip YAML frontmatter
  const stripped = markdown.replace(/^---\n[\s\S]*?\n---\n?/, '');
  const lines = stripped.split('\n');

  const chunks: { content: string; tag: string; sectionContext?: string }[] = [];
  const headers: string[] = [];
  let current: string[] = [];

  const flush = () => {
    const text = current.join('\n').trim();
    if (!text) return;
    const sectionContext = headers.length > 0 ? headers.join(' > ') : undefined;
    // Split into ~200-word chunks
    const words = text.split(/\s+/);
    for (let i = 0; i < words.length; i += 200) {
      const slice = words.slice(i, i + 200).join(' ');
      if (slice) {
        chunks.push({ content: slice, tag: 'p', ...(sectionContext != null ? { sectionContext } : {}) });
      }
    }
    current = [];
  };

  for (const line of lines) {
    const headerMatch = line.match(/^(#{1,6})\s+(.+)/);
    if (headerMatch) {
      flush();
      const level = headerMatch[1]!.length;
      const text = headerMatch[2]!.trim();
      while (headers.length >= level) headers.pop();
      headers.push(text);
    } else {
      current.push(line);
    }
  }
  flush();

  return chunks;
}

/** Recursively extracts string values from a JSON structure. */
function extractTexts(data: unknown, depth = 0): string[] {
  if (depth > 10) return [];
  if (typeof data === 'string') return data.trim() ? [data] : [];
  if (Array.isArray(data)) return data.flatMap((item) => extractTexts(item, depth + 1));
  if (typeof data === 'object' && data !== null) {
    return Object.values(data).flatMap((v) => extractTexts(v, depth + 1));
  }
  return [];
}

/** Parses YAML frontmatter from a markdown string, extracting the language field if present. */
function parseFrontmatter(markdown: string): { language?: string } {
  const match = markdown.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const body = match[1] ?? '';
  const langMatch = body.match(/^language:\s*(.+)$/m);
  return langMatch ? { language: langMatch[1]!.trim() } : {};
}
