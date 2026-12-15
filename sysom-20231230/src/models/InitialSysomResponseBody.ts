// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InitialSysomResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the service-linked role exists.
   * 
   * @example
   * true
   */
  roleExist?: boolean;
  static names(): { [key: string]: string } {
    return {
      roleExist: 'role_exist',
    };
  }

  static types(): { [key: string]: any } {
    return {
      roleExist: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class InitialSysomResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID, which can be used for end-to-end diagnostics.
   * 
   * @example
   * 3FCA2E38-2A8E-5501-93BD-5CE1BA58F2EF
   */
  requestId?: string;
  /**
   * @remarks
   * The status code.
   * - If `code` is `Success`, the authorization is successful.
   * - Other status codes indicate that the authorization failed. If the authorization failed, check the `message` field for the detailed fault message.
   * 
   * @example
   * Success
   */
  code?: string;
  /**
   * @remarks
   * The returned result.
   */
  data?: InitialSysomResponseBodyData;
  /**
   * @remarks
   * The error message.
   * - If `code` is `Success`, this field is empty.
   * - Otherwise, this field contains the request error message.
   * 
   * @example
   * SysomOpenAPIException: SysomOpenAPI.InvalidParameter Invalid params, should be json string or dict
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      code: 'code',
      data: 'data',
      message: 'message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      code: 'string',
      data: InitialSysomResponseBodyData,
      message: 'string',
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

