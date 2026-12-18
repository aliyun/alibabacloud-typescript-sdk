// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenServiceResponseBodyError extends $dara.Model {
  /**
   * @remarks
   * 错误码列表见接口说明。请求校验、鉴权、授权、配额及开通处理错误都使用此位置。
   * 
   * This parameter is required.
   * 
   * @example
   * INVALID_REQUEST
   */
  code?: string;
  /**
   * @remarks
   * 对应错误的可读说明，不应依赖固定文案判断。开通处理错误可能返回 service activation failed。
   * 
   * This parameter is required.
   * 
   * @example
   * invalid request
   */
  message?: string;
  /**
   * @remarks
   * 服务生成的请求关联号，用于排查本次调用。
   * 
   * This parameter is required.
   * 
   * @example
   * open-service-001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OpenServiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * 业务 Access Key ID。调用本版本 OpenAPI 无需使用。仅在满足自助开通凭据交付条件时返回。
   * 
   * @example
   * QWBRVhBTVBMRS1OT1QtQS1L****
   */
  accessKey?: string;
  /**
   * @remarks
   * 网关拒绝或处理失败时返回。成功响应没有此对象；平台在抵达业务网关前产生的错误遵循 OpenAPI 公共错误结构。
   */
  error?: OpenServiceResponseBodyError;
  /**
   * @remarks
   * OPENING 或 ACTIVE 时返回的订单号；其他状态省略，无默认值。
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
   * RVhBTVBMRS1TRUNSRVQtRE8tTk9ULVVTRS0wMDA****
   */
  secretKey?: string;
  /**
   * @remarks
   * ACTIVE 时返回的 SP 实例 ID；其他状态省略，无默认值。
   * 
   * @example
   * sp-example-001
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
      error: 'error',
      orderId: 'orderId',
      secretKey: 'secretKey',
      spInstanceId: 'spInstanceId',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessKey: 'string',
      error: OpenServiceResponseBodyError,
      orderId: 'string',
      secretKey: 'string',
      spInstanceId: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.error && typeof (this.error as any).validate === 'function') {
      (this.error as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

