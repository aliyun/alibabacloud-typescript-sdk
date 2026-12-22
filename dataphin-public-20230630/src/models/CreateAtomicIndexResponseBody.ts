// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAtomicIndexResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 原子指标 ID。调用 SubmitAtomicIndex 时传给 AtomicIndexId。
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAtomicIndexResponseBody extends $dara.Model {
  /**
   * @remarks
   * 请求结果码。请求失败时结合 Message 排查参数、权限或业务校验错误。
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * 本次保存的原子指标草稿标识。
   */
  data?: CreateAtomicIndexResponseBodyData;
  /**
   * @remarks
   * 本次请求的 HTTP 状态码。业务是否成功以 Success 和具体操作结果为准。
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * 请求结果说明。请求失败时请结合 Code 和 RequestId 定位问题。
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * 本次请求的追踪 ID。排查接口错误时提供此值，不可用作模型 ID 或异步查询凭证。
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * 本次请求是否成功。false 时检查 Code 和 Message。true 时读取 Data。
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CreateAtomicIndexResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

