// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsAppKeyResponseBodyAppKey extends $dara.Model {
  /**
   * @remarks
   * The ID of the Public DNS AppKey.
   * 
   * @example
   * 123456_789012
   */
  appKeyId?: string;
  /**
   * @remarks
   * The AppKey secret used to call Public DNS. Keep it secure.
   * 
   * @example
   * 0123456789ab****0123456789abcdef
   */
  appKeySecret?: string;
  /**
   * @remarks
   * The time when the AppKey was created. The time is in UTC+8 and formatted as yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2024-06-14 08:00:00
   */
  createDate?: string;
  /**
   * @remarks
   * The timestamp of when the AppKey was created, in milliseconds.
   * 
   * @example
   * 1527690629357
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The remark specified when the AppKey was created or modified.
   * 
   * @example
   * Test remark
   */
  remark?: string;
  /**
   * @remarks
   * The status of the AppKey. Valid values: OPENED: Enabled. CLOSED: Disabled.
   * 
   * @example
   * OPENED
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      appKeyId: 'AppKeyId',
      appKeySecret: 'AppKeySecret',
      createDate: 'CreateDate',
      createTimestamp: 'CreateTimestamp',
      remark: 'Remark',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKeyId: 'string',
      appKeySecret: 'string',
      createDate: 'string',
      createTimestamp: 'number',
      remark: 'string',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePdnsAppKeyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the Public DNS AppKey.
   */
  appKey?: DescribePdnsAppKeyResponseBodyAppKey;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-AA5CC38C5382
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      appKey: 'AppKey',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKey: DescribePdnsAppKeyResponseBodyAppKey,
      requestId: 'string',
    };
  }

  validate() {
    if(this.appKey && typeof (this.appKey as any).validate === 'function') {
      (this.appKey as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

