// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchUnbindDevicesRequestBatchUnbindDevicesParams extends $dara.Model {
  /**
   * @remarks
   * The language identifier.
   * 
   * @example
   * zh-CN
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * The AD domain.
   * 
   * @example
   * ad.example.com
   */
  adDomain?: string;
  /**
   * @remarks
   * The directory ID.
   * 
   * @example
   * d-83k2example
   */
  directoryId?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * user-001
   */
  endUserId?: string;
  /**
   * @remarks
   * The user type.
   * 
   * @example
   * SIMPLE
   */
  userType?: string;
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      adDomain: 'AdDomain',
      directoryId: 'DirectoryId',
      endUserId: 'EndUserId',
      userType: 'UserType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      adDomain: 'string',
      directoryId: 'string',
      endUserId: 'string',
      userType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchUnbindDevicesRequest extends $dara.Model {
  /**
   * @remarks
   * The user information.
   */
  batchUnbindDevicesParams?: BatchUnbindDevicesRequestBatchUnbindDevicesParams[];
  static names(): { [key: string]: string } {
    return {
      batchUnbindDevicesParams: 'BatchUnbindDevicesParams',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchUnbindDevicesParams: { 'type': 'array', 'itemType': BatchUnbindDevicesRequestBatchUnbindDevicesParams },
    };
  }

  validate() {
    if(Array.isArray(this.batchUnbindDevicesParams)) {
      $dara.Model.validateArray(this.batchUnbindDevicesParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

