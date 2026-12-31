// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryDeviceInfoResponseBodyDeviceInfo extends $dara.Model {
  /**
   * @example
   * user_10086
   */
  account?: string;
  /**
   * @example
   * alias_demo
   */
  alias?: string;
  /**
   * @example
   * Samsung
   */
  brand?: string;
  /**
   * @example
   * e2b19f0842094578a123456789abcdef
   */
  deviceId?: string;
  /**
   * @example
   * fcm***89a
   */
  deviceToken?: string;
  /**
   * @example
   * ANDROID
   */
  deviceType?: string;
  /**
   * @example
   * 2026-12-30T08:00:00Z
   */
  lastOnlineTime?: string;
  /**
   * @example
   * SM-S928B
   */
  model?: string;
  online?: boolean;
  /**
   * @example
   * 1380000****
   */
  phoneNumber?: string;
  pushEnabled?: boolean;
  /**
   * @example
   * vip_user,sg_region
   */
  tags?: string;
  static names(): { [key: string]: string } {
    return {
      account: 'Account',
      alias: 'Alias',
      brand: 'Brand',
      deviceId: 'DeviceId',
      deviceToken: 'DeviceToken',
      deviceType: 'DeviceType',
      lastOnlineTime: 'LastOnlineTime',
      model: 'Model',
      online: 'Online',
      phoneNumber: 'PhoneNumber',
      pushEnabled: 'PushEnabled',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      account: 'string',
      alias: 'string',
      brand: 'string',
      deviceId: 'string',
      deviceToken: 'string',
      deviceType: 'string',
      lastOnlineTime: 'string',
      model: 'string',
      online: 'boolean',
      phoneNumber: 'string',
      pushEnabled: 'boolean',
      tags: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryDeviceInfoResponseBody extends $dara.Model {
  deviceInfo?: QueryDeviceInfoResponseBodyDeviceInfo;
  /**
   * @example
   * 9998B3CC-ED9E-4CB3-A8FB-DCC61296BFBC
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      deviceInfo: 'DeviceInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deviceInfo: QueryDeviceInfoResponseBodyDeviceInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.deviceInfo && typeof (this.deviceInfo as any).validate === 'function') {
      (this.deviceInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

