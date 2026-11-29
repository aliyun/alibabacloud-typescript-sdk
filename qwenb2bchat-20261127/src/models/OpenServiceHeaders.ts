// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenServiceHeaders extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  /**
   * @remarks
   * 旧版租户签名使用的接入 AK。预发自助开通和探测时省略。
   * 
   * @example
   * your-gateway-access-key
   */
  xGWAccess?: string;
  /**
   * @remarks
   * 旧版租户签名使用的请求随机串，每次请求重新生成。预发自助开通和探测时省略。
   * 
   * @example
   * cbe5a839-2a4e-4992-a621-10f1ba894cd8
   */
  xGWNonce?: string;
  /**
   * @remarks
   * 旧版租户签名使用的 HMAC-SHA256 签名，64 位小写十六进制。预发自助开通和探测时省略。
   * 
   * @example
   * <64位小写十六进制签名>
   */
  xGWSignature?: string;
  /**
   * @remarks
   * 旧版租户签名使用的 Unix 毫秒时间戳。预发自助开通和探测时省略。
   * 
   * @example
   * 1800000000000
   */
  xGWTimestamp?: string;
  /**
   * @remarks
   * 必填的客户请求关联号，恰好一个，匹配 [A-Za-z0-9._:-]{1,128}；不能使用 gw-ingress- 保留前缀。仅用于关联本次调用，不是订单号或幂等令牌。
   * 
   * This parameter is required.
   * 
   * @example
   * open-service-001
   */
  xRequestId?: string;
  static names(): { [key: string]: string } {
    return {
      commonHeaders: 'commonHeaders',
      xGWAccess: 'X-GW-Access',
      xGWNonce: 'X-GW-Nonce',
      xGWSignature: 'X-GW-Signature',
      xGWTimestamp: 'X-GW-Timestamp',
      xRequestId: 'X-Request-Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonHeaders: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      xGWAccess: 'string',
      xGWNonce: 'string',
      xGWSignature: 'string',
      xGWTimestamp: 'string',
      xRequestId: 'string',
    };
  }

  validate() {
    if(this.commonHeaders) {
      $dara.Model.validateMap(this.commonHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

