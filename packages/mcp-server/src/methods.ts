// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { McpOptions } from './options';

export type SdkMethod = {
  clientCallName: string;
  fullyQualifiedName: string;
  httpMethod?: 'get' | 'post' | 'put' | 'patch' | 'delete' | 'query';
  httpPath?: string;
};

export const sdkMethods: SdkMethod[] = [
  {
    clientCallName: 'client.messages.retrieve',
    fullyQualifiedName: 'messages.retrieve',
    httpMethod: 'get',
    httpPath: '/api/v2/messages/{message_id}',
  },
  {
    clientCallName: 'client.messages.list',
    fullyQualifiedName: 'messages.list',
    httpMethod: 'get',
    httpPath: '/api/v2/messages',
  },
  {
    clientCallName: 'client.messages.getStatus',
    fullyQualifiedName: 'messages.getStatus',
    httpMethod: 'get',
    httpPath: '/api/status',
  },
  {
    clientCallName: 'client.messages.send',
    fullyQualifiedName: 'messages.send',
    httpMethod: 'post',
    httpPath: '/api/send-message',
  },
  {
    clientCallName: 'client.messages.updateAppCard',
    fullyQualifiedName: 'messages.updateAppCard',
    httpMethod: 'post',
    httpPath: '/api/messages/{message_handle}/update-app-card',
  },
  {
    clientCallName: 'client.messages.v2.verify.services.verifications.create',
    fullyQualifiedName: 'messages.v2.verify.services.verifications.create',
    httpMethod: 'post',
    httpPath: '/api/v2/verify/services/{service_sid}/verifications',
  },
  {
    clientCallName: 'client.messages.v2.verify.services.verifications.retrieve',
    fullyQualifiedName: 'messages.v2.verify.services.verifications.retrieve',
    httpMethod: 'get',
    httpPath: '/api/v2/verify/services/{service_sid}/verifications/{verification_sid}',
  },
  {
    clientCallName: 'client.groups.modify',
    fullyQualifiedName: 'groups.modify',
    httpMethod: 'post',
    httpPath: '/api/modify-group',
  },
  {
    clientCallName: 'client.groups.sendMessage',
    fullyQualifiedName: 'groups.sendMessage',
    httpMethod: 'post',
    httpPath: '/api/send-group-message',
  },
  {
    clientCallName: 'client.mediaObjects.upload',
    fullyQualifiedName: 'mediaObjects.upload',
    httpMethod: 'post',
    httpPath: '/api/upload-media-object',
  },
  {
    clientCallName: 'client.lookups.checkCapabilities',
    fullyQualifiedName: 'lookups.checkCapabilities',
    httpMethod: 'get',
    httpPath: '/api/check-capabilities',
  },
  {
    clientCallName: 'client.lookups.checkRcsAvailability',
    fullyQualifiedName: 'lookups.checkRcsAvailability',
    httpMethod: 'get',
    httpPath: '/api/check-rcs-availability',
  },
  {
    clientCallName: 'client.lookups.lookupNumber',
    fullyQualifiedName: 'lookups.lookupNumber',
    httpMethod: 'get',
    httpPath: '/api/evaluate-service',
  },
  {
    clientCallName: 'client.typingIndicators.send',
    fullyQualifiedName: 'typingIndicators.send',
    httpMethod: 'post',
    httpPath: '/api/send-typing-indicator',
  },
  {
    clientCallName: 'client.contacts.create',
    fullyQualifiedName: 'contacts.create',
    httpMethod: 'post',
    httpPath: '/api/v2/contacts',
  },
  {
    clientCallName: 'client.contacts.retrieve',
    fullyQualifiedName: 'contacts.retrieve',
    httpMethod: 'get',
    httpPath: '/api/v2/contacts/{phone_number}',
  },
  {
    clientCallName: 'client.contacts.update',
    fullyQualifiedName: 'contacts.update',
    httpMethod: 'put',
    httpPath: '/api/v2/contacts/{phone_number}',
  },
  {
    clientCallName: 'client.contacts.list',
    fullyQualifiedName: 'contacts.list',
    httpMethod: 'get',
    httpPath: '/api/v2/contacts',
  },
  {
    clientCallName: 'client.contacts.delete',
    fullyQualifiedName: 'contacts.delete',
    httpMethod: 'delete',
    httpPath: '/api/v2/contacts/{phone_number}',
  },
  {
    clientCallName: 'client.contacts.count',
    fullyQualifiedName: 'contacts.count',
    httpMethod: 'get',
    httpPath: '/api/v2/contacts/count',
  },
  {
    clientCallName: 'client.contacts.lookup',
    fullyQualifiedName: 'contacts.lookup',
    httpMethod: 'post',
    httpPath: '/api/v2/contacts/lookup',
  },
  {
    clientCallName: 'client.contacts.optOut',
    fullyQualifiedName: 'contacts.optOut',
    httpMethod: 'post',
    httpPath: '/api/v2/contacts/opt-out',
  },
  {
    clientCallName: 'client.contacts.verify',
    fullyQualifiedName: 'contacts.verify',
    httpMethod: 'post',
    httpPath: '/api/v2/contacts/verify',
  },
  {
    clientCallName: 'client.contacts.bulk.create',
    fullyQualifiedName: 'contacts.bulk.create',
    httpMethod: 'post',
    httpPath: '/api/v2/contacts/bulk',
  },
  {
    clientCallName: 'client.contacts.bulk.delete',
    fullyQualifiedName: 'contacts.bulk.delete',
    httpMethod: 'delete',
    httpPath: '/api/v2/contacts',
  },
  {
    clientCallName: 'client.webhooks.create',
    fullyQualifiedName: 'webhooks.create',
    httpMethod: 'post',
    httpPath: '/api/account/webhooks',
  },
  {
    clientCallName: 'client.webhooks.update',
    fullyQualifiedName: 'webhooks.update',
    httpMethod: 'put',
    httpPath: '/api/account/webhooks',
  },
  {
    clientCallName: 'client.webhooks.list',
    fullyQualifiedName: 'webhooks.list',
    httpMethod: 'get',
    httpPath: '/api/account/webhooks',
  },
  {
    clientCallName: 'client.webhooks.delete',
    fullyQualifiedName: 'webhooks.delete',
    httpMethod: 'delete',
    httpPath: '/api/account/webhooks',
  },
  {
    clientCallName: 'client.sendCarousel.send',
    fullyQualifiedName: 'sendCarousel.send',
    httpMethod: 'post',
    httpPath: '/api/send-carousel',
  },
  {
    clientCallName: 'client.v2.totp.getCode',
    fullyQualifiedName: 'v2.totp.getCode',
    httpMethod: 'get',
    httpPath: '/api/v2/totp/code/{secret_id}',
  },
  {
    clientCallName: 'client.v2.totp.secrets.create',
    fullyQualifiedName: 'v2.totp.secrets.create',
    httpMethod: 'post',
    httpPath: '/api/v2/totp/secrets',
  },
  {
    clientCallName: 'client.v2.totp.secrets.list',
    fullyQualifiedName: 'v2.totp.secrets.list',
    httpMethod: 'get',
    httpPath: '/api/v2/totp/secrets',
  },
  {
    clientCallName: 'client.v2.totp.secrets.delete',
    fullyQualifiedName: 'v2.totp.secrets.delete',
    httpMethod: 'delete',
    httpPath: '/api/v2/totp/secrets/{secret_id}',
  },
  {
    clientCallName: 'client.v2.seats.create',
    fullyQualifiedName: 'v2.seats.create',
    httpMethod: 'post',
    httpPath: '/api/v2/seats',
  },
  {
    clientCallName: 'client.v2.seats.retrieve',
    fullyQualifiedName: 'v2.seats.retrieve',
    httpMethod: 'get',
    httpPath: '/api/v2/seats/{seat_id}',
  },
  {
    clientCallName: 'client.v2.seats.update',
    fullyQualifiedName: 'v2.seats.update',
    httpMethod: 'patch',
    httpPath: '/api/v2/seats/{seat_id}',
  },
  {
    clientCallName: 'client.v2.seats.list',
    fullyQualifiedName: 'v2.seats.list',
    httpMethod: 'get',
    httpPath: '/api/v2/seats',
  },
  {
    clientCallName: 'client.v2.seats.count',
    fullyQualifiedName: 'v2.seats.count',
    httpMethod: 'get',
    httpPath: '/api/v2/seats/count',
  },
  {
    clientCallName: 'client.v2.groups.retrieve',
    fullyQualifiedName: 'v2.groups.retrieve',
    httpMethod: 'get',
    httpPath: '/api/v2/groups/{group_id}',
  },
  {
    clientCallName: 'client.v2.groups.rename',
    fullyQualifiedName: 'v2.groups.rename',
    httpMethod: 'post',
    httpPath: '/api/v2/groups/{group_id}/name',
  },
  {
    clientCallName: 'client.v2.groups.setPhoto',
    fullyQualifiedName: 'v2.groups.setPhoto',
    httpMethod: 'post',
    httpPath: '/api/v2/groups/{group_id}/photo',
  },
  {
    clientCallName: 'client.lines.getContactStatus',
    fullyQualifiedName: 'lines.getContactStatus',
    httpMethod: 'get',
    httpPath: '/api/v2/lines/contact-status',
  },
  {
    clientCallName: 'client.lines.getUsage',
    fullyQualifiedName: 'lines.getUsage',
    httpMethod: 'get',
    httpPath: '/api/v2/lines/usage',
  },
  {
    clientCallName: 'client.lines.getState',
    fullyQualifiedName: 'lines.getState',
    httpMethod: 'get',
    httpPath: '/api/v2/lines/state',
  },
  {
    clientCallName: 'client.lines.callForwarding.retrieve',
    fullyQualifiedName: 'lines.callForwarding.retrieve',
    httpMethod: 'get',
    httpPath: '/api/lines/{sendblue_number}/call-forwarding',
  },
  {
    clientCallName: 'client.lines.callForwarding.update',
    fullyQualifiedName: 'lines.callForwarding.update',
    httpMethod: 'put',
    httpPath: '/api/lines/{sendblue_number}/call-forwarding',
  },
  {
    clientCallName: 'client.lines.callForwarding.delete',
    fullyQualifiedName: 'lines.callForwarding.delete',
    httpMethod: 'delete',
    httpPath: '/api/lines/{sendblue_number}/call-forwarding',
  },
  {
    clientCallName: 'client.requestLocation.create',
    fullyQualifiedName: 'requestLocation.create',
    httpMethod: 'post',
    httpPath: '/api/request-location',
  },
  {
    clientCallName: 'client.location.retrieve',
    fullyQualifiedName: 'location.retrieve',
    httpMethod: 'get',
    httpPath: '/api/location/{number}',
  },
  {
    clientCallName: 'client.location.list',
    fullyQualifiedName: 'location.list',
    httpMethod: 'get',
    httpPath: '/api/location',
  },
  {
    clientCallName: 'client.location.watch',
    fullyQualifiedName: 'location.watch',
    httpMethod: 'get',
    httpPath: '/api/location/{number}/watch',
  },
  {
    clientCallName: 'client.verifiedContacts.create',
    fullyQualifiedName: 'verifiedContacts.create',
    httpMethod: 'post',
    httpPath: '/v3/verified-contacts',
  },
  {
    clientCallName: 'client.verifiedContacts.retrieve',
    fullyQualifiedName: 'verifiedContacts.retrieve',
    httpMethod: 'get',
    httpPath: '/v3/verified-contacts/{phone_number}',
  },
  {
    clientCallName: 'client.verifiedContacts.list',
    fullyQualifiedName: 'verifiedContacts.list',
    httpMethod: 'get',
    httpPath: '/v3/verified-contacts',
  },
  {
    clientCallName: 'client.auth.tokens.create',
    fullyQualifiedName: 'auth.tokens.create',
    httpMethod: 'post',
    httpPath: '/v3/auth/tokens',
  },
  {
    clientCallName: 'client.auth.tokens.revoke',
    fullyQualifiedName: 'auth.tokens.revoke',
    httpMethod: 'delete',
    httpPath: '/v3/auth/tokens/{token_id}',
  },
  {
    clientCallName: 'client.events.stream',
    fullyQualifiedName: 'events.stream',
    httpMethod: 'get',
    httpPath: '/api/v2/events',
  },
  {
    clientCallName: 'client.verify.verifications.create',
    fullyQualifiedName: 'verify.verifications.create',
    httpMethod: 'post',
    httpPath: '/api/v2/verify/services/{service_sid}/verifications',
  },
  {
    clientCallName: 'client.verify.verifications.retrieve',
    fullyQualifiedName: 'verify.verifications.retrieve',
    httpMethod: 'get',
    httpPath: '/api/v2/verify/services/{service_sid}/verifications/{verification_sid}',
  },
  {
    clientCallName: 'client.verify.verifications.list',
    fullyQualifiedName: 'verify.verifications.list',
    httpMethod: 'get',
    httpPath: '/api/v2/verify/verifications',
  },
];

function allowedMethodsForCodeTool(options: McpOptions | undefined): SdkMethod[] | undefined {
  if (!options) {
    return undefined;
  }

  let allowedMethods: SdkMethod[];

  if (options.codeAllowHttpGets || options.codeAllowedMethods) {
    // Start with nothing allowed and then add into it from options
    let allowedMethodsSet = new Set<SdkMethod>();

    if (options.codeAllowHttpGets) {
      // Add all methods that map to an HTTP GET
      sdkMethods
        .filter((method) => method.httpMethod === 'get')
        .forEach((method) => allowedMethodsSet.add(method));
    }

    if (options.codeAllowedMethods) {
      // Add all methods that match any of the allowed regexps
      const allowedRegexps = options.codeAllowedMethods.map((pattern) => {
        try {
          return new RegExp(pattern);
        } catch (e) {
          throw new Error(
            `Invalid regex pattern for allowed method: "${pattern}": ${e instanceof Error ? e.message : e}`,
          );
        }
      });

      sdkMethods
        .filter((method) => allowedRegexps.some((regexp) => regexp.test(method.fullyQualifiedName)))
        .forEach((method) => allowedMethodsSet.add(method));
    }

    allowedMethods = Array.from(allowedMethodsSet);
  } else {
    // Start with everything allowed
    allowedMethods = [...sdkMethods];
  }

  if (options.codeBlockedMethods) {
    // Filter down based on blocked regexps
    const blockedRegexps = options.codeBlockedMethods.map((pattern) => {
      try {
        return new RegExp(pattern);
      } catch (e) {
        throw new Error(
          `Invalid regex pattern for blocked method: "${pattern}": ${e instanceof Error ? e.message : e}`,
        );
      }
    });

    allowedMethods = allowedMethods.filter(
      (method) => !blockedRegexps.some((regexp) => regexp.test(method.fullyQualifiedName)),
    );
  }

  return allowedMethods;
}

export function blockedMethodsForCodeTool(options: McpOptions | undefined): SdkMethod[] | undefined {
  const allowedMethods = allowedMethodsForCodeTool(options);
  if (!allowedMethods) {
    return undefined;
  }

  const allowedSet = new Set(allowedMethods.map((method) => method.fullyQualifiedName));

  // Return any methods that are not explicitly allowed
  return sdkMethods.filter((method) => !allowedSet.has(method.fullyQualifiedName));
}
