// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLicenseKeysResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-12-01T08:00:00.000Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The description of the purpose of the access credential. If not specified, null is returned.
   * 
   * @example
   * Application access credential
   * 
   * **if can be null:**
   * true
   */
  description?: string;
  /**
   * @remarks
   * Indicates whether the access credential is the default credential.
   */
  isDefault?: boolean;
  /**
   * @remarks
   * The name of the access credential. The name is case-sensitive and must be 1 to 32 characters in length.
   * 
   * @example
   * prod01
   */
  keyName?: string;
  /**
   * @remarks
   * The last modified time.
   * 
   * @example
   * 2026-12-01T08:00:00.000Z
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      description: 'description',
      isDefault: 'isDefault',
      keyName: 'keyName',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      description: 'string',
      isDefault: 'boolean',
      keyName: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLicenseKeysResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of access credential metadata in the workspace, excluding the credential plaintext.
   */
  data?: ListLicenseKeysResponseBodyData[];
  /**
   * @remarks
   * The maximum number of results per page.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The next page token.
   * 
   * @example
   * fe39a2c1b00f4a0eb7ba4f81d983165d27809294417b4b488f4f099220d31f60
   * 
   * **if can be null:**
   * true
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 12345678-1234-4ABC-8DEF-1234567890AB
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListLicenseKeysResponseBodyData },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

