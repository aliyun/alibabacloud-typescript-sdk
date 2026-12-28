// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLicenseKeyResponseBodyData extends $dara.Model {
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
   * The plaintext value of the access credential. Keep it secure and avoid writing it to logs.
   * 
   * @example
   * example-license-key-****
   */
  licenseKey?: string;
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
      licenseKey: 'licenseKey',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      description: 'string',
      isDefault: 'boolean',
      keyName: 'string',
      licenseKey: 'string',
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

export class GetLicenseKeyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access credential details.
   */
  data?: GetLicenseKeyResponseBodyData;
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
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetLicenseKeyResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

