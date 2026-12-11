// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListImGroupConversationMessagesRequest extends $dara.Model {
  /**
   * @remarks
   * The application token used when the application calls on behalf of a user. Use the token issued to the current application and provide the corresponding proxy user identifier based on the application configuration. The example is desensitized.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The ID of the Winnexo conversation bound to the IM group. The value is 1 to 128 characters in length and cannot contain whitespace.
   * 
   * This parameter is required.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  conversationId?: string;
  /**
   * @remarks
   * The cursor returned in the nextCursor field from the previous page of the same conversation. Pass this value as is to read the older page. If only cursor is specified, a maximum of 50 timeline entries are returned per page.
   * 
   * @example
   * eyJ2IjoxLCJzZXEiOjEwMH0
   */
  cursor?: string;
  /**
   * @remarks
   * The number of timeline entries per page. Valid values: 1 to 100. A question-and-answer pair counts as one entry. If only limit is specified, reading starts from the latest page.
   * 
   * @example
   * 50
   */
  limit?: number;
  /**
   * @remarks
   * The unique code of the proxied user within the tenant. Required when the application is configured to use source user identifiers. Mutually exclusive with opsUserId.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The decimal ID of the proxied user. Required when the application is configured to use Winnexo user IDs. Mutually exclusive with opsUserCode.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The ID of the target business tenant. If omitted, it is resolved from the current caller identity.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      conversationId: 'conversationId',
      cursor: 'cursor',
      limit: 'limit',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      conversationId: 'string',
      cursor: 'string',
      limit: 'number',
      opsUserCode: 'string',
      opsUserId: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

