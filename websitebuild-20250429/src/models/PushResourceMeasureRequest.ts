// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PushResourceMeasureRequest extends $dara.Model {
  /**
   * @remarks
   * The resource usage.
   * 
   * @example
   * 100
   */
  amount?: number;
  /**
   * @remarks
   * The owner ID.
   * 
   * @example
   * 123456
   */
  belongId?: string;
  /**
   * @remarks
   * The type of the owner ID, such as siteId or uid.
   * 
   * @example
   * USER
   */
  belongIdType?: string;
  /**
   * @remarks
   * The business ID associated with the current push, such as a session ID, task ID, or file ID.
   * 
   * @example
   * WS20250801154628000001
   */
  bizId?: string;
  /**
   * @remarks
   * The metering data used to flexibly push multiple metrics such as the number of model invocations and token usage. The value must be a JSON string.
   * 
   * @example
   * {\"MD5\":\"8ba46100bd898461f0f589704f2fad25\",\"driver\":\"vhd\",\"flag\":\"769\",\"imds_support\":\"v1\",\"io_optimized\":true,\"nvme_supported\":false,\"uefi_preferred\":false}
   */
  measureData?: string;
  /**
   * @remarks
   * The business extension metadata. The value must be a JSON string in map format.
   * 
   * @example
   * {\"MD5\":\"8ba46100bd898461f0f589704f2fad25\",\"driver\":\"vhd\",\"flag\":\"769\",\"imds_support\":\"v1\",\"io_optimized\":true,\"nvme_supported\":false,\"uefi_preferred\":false}
   */
  metaData?: string;
  /**
   * @remarks
   * The resource identifier.
   * 
   * @example
   * InspirationTokens
   */
  resourceCode?: string;
  /**
   * @remarks
   * The optional idempotency key for the metering event. This key must be reused for retries of the same business operation. Legacy callers can leave this parameter empty.
   * 
   * @example
   * iv1:baas:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  usageKey?: string;
  /**
   * @remarks
   * The usage time. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * yyyy-MM-dd HH:mm:ss
   */
  useTime?: string;
  /**
   * @remarks
   * The usage type.
   * 
   * @example
   * MANUAL_BIZ
   */
  useType?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      belongId: 'BelongId',
      belongIdType: 'BelongIdType',
      bizId: 'BizId',
      measureData: 'MeasureData',
      metaData: 'MetaData',
      resourceCode: 'ResourceCode',
      usageKey: 'UsageKey',
      useTime: 'UseTime',
      useType: 'UseType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'number',
      belongId: 'string',
      belongIdType: 'string',
      bizId: 'string',
      measureData: 'string',
      metaData: 'string',
      resourceCode: 'string',
      usageKey: 'string',
      useTime: 'string',
      useType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

