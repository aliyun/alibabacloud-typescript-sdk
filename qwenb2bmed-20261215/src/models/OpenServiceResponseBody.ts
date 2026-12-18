// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenServiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * 业务 Access Key ID。调用本版本 OpenAPI 无需使用。仅在满足自助开通凭据交付条件时返回。
   * 
   * @example
   * <业务 Access Key ID>
   */
  accessKey?: string;
  /**
   * @remarks
   * 关联本次开通申请的订单 ID，存在时返回。
   * 
   * @example
   * 2000000000000001
   */
  orderId?: string;
  /**
   * @remarks
   * 业务接入密钥。请安全保存，切勿发给他人或写入日志。仅在满足自助开通凭据交付条件时返回。
   * 
   * @example
   * <业务签名密钥>
   */
  secretKey?: string;
  /**
   * @remarks
   * 服务实例 ID
   * 
   * @example
   * 1234567890123456
   */
  spInstanceId?: string;
  /**
   * @remarks
   * 调用成功时返回。OPENING 表示已受理，ALREADY_OPENED 表示已开通。请参见正文的状态说明。
   * 
   * This parameter is required.
   * 
   * @example
   * OPENING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      accessKey: 'accessKey',
      orderId: 'orderId',
      secretKey: 'secretKey',
      spInstanceId: 'spInstanceId',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessKey: 'string',
      orderId: 'string',
      secretKey: 'string',
      spInstanceId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

