// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ManageAgentEntitlementsResponseBodyError extends $dara.Model {
  /**
   * @remarks
   * 可供程序识别的错误码。
   * 
   * This parameter is required.
   * 
   * @example
   * INVALID_REQUEST
   */
  code?: string;
  /**
   * @remarks
   * 可读的错误说明。
   * 
   * This parameter is required.
   * 
   * @example
   * invalid request
   */
  message?: string;
  /**
   * @remarks
   * 用于排查的请求关联号。
   * 
   * This parameter is required.
   * 
   * @example
   * entitlement-query-001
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

export class ManageAgentEntitlementsResponseBody extends $dara.Model {
  /**
   * @remarks
   * 当前权益版本，NONE 表示没有当前版本。
   * 
   * This parameter is required.
   * 
   * @example
   * BASIC
   */
  edition?: string;
  /**
   * @remarks
   * 当前权益是否可用。
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  effective?: boolean;
  /**
   * @remarks
   * 失败时返回错误码、说明和请求关联号。
   */
  error?: ManageAgentEntitlementsResponseBodyError;
  /**
   * @remarks
   * 当前权益状态。
   * 
   * This parameter is required.
   * 
   * @example
   * ACTIVE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      edition: 'edition',
      effective: 'effective',
      error: 'error',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edition: 'string',
      effective: 'boolean',
      error: ManageAgentEntitlementsResponseBodyError,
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

