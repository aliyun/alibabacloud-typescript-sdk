// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitFactTableResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 本次操作的异步查询凭证。完整保留 S_ 或 T_ 前缀和后续字符，连同原 ProjectId、租户和操作用户传给 GetModelAsyncResult。
   * 
   * @example
   * S_7357552985314048
   */
  submissionId?: string;
  static names(): { [key: string]: string } {
    return {
      submissionId: 'SubmissionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      submissionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitFactTableResponseBody extends $dara.Model {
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
   * 受理结果。请保存 SubmissionId，调用 GetModelAsyncResult 查询最终状态。
   */
  data?: SubmitFactTableResponseBodyData;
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
   * 请求结果说明。异步操作中各对象的失败原因另见 GetModelAsyncResult 返回的 Items[].ErrorMessage。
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
   * 本次请求是否成功。false 时检查 Code 和 Message。异步操作受理成功后还须查询最终状态。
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
      data: SubmitFactTableResponseBodyData,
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

