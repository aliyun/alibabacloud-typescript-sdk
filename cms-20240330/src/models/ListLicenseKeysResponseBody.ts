// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLicenseKeysResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time when the credential was created.
   * 
   * @example
   * 2026-12-01T08:00:00.000Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The description of the collection credential. If no description is provided, null is returned.
   * 
   * @example
   * Application collection credential
   * 
   * **if can be null:**
   * true
   */
  description?: string;
  /**
   * @remarks
   * Indicates whether the credential is the default collection credential.
   */
  isDefault?: boolean;
  /**
   * @remarks
   * The name of the collection credential. The name is case-sensitive and must be 1 to 32 characters in length.
   * 
   * @example
   * prod01
   */
  keyName?: string;
  /**
   * @remarks
   * The time when the credential was last modified.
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
   * The list of collection credential metadata in the workspace. The plaintext of the credentials is not included.
   */
  data?: ListLicenseKeysResponseBodyData[];
  /**
   * @remarks
   * The maximum number of results to return per page.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next page.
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

