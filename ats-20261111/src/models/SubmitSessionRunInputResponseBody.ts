// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitSessionRunInputResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 调用方提交的补充输入标识。
   * 
   * This parameter is required.
   * 
   * @example
   * 3be6bfba-66b0-524a-8e02-c5a88f5b71dc
   */
  inputId?: string;
  /**
   * @remarks
   * 该输入在目标轮内的受理顺序，从 1 开始。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  ordinal?: number;
  /**
   * @remarks
   * 运行 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * 1cf936e7-dad9-5e91-97aa-b50a6c958174
   */
  runId?: string;
  /**
   * @remarks
   * 会话 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * b2a5b118-684c-513f-80c0-5265081790a8
   */
  sessionId?: string;
  /**
   * @remarks
   * 这条补充输入的处理状态。
   * 
   * This parameter is required.
   * 
   * @example
   * accepted
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      inputId: 'InputId',
      ordinal: 'Ordinal',
      runId: 'RunId',
      sessionId: 'SessionId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inputId: 'string',
      ordinal: 'number',
      runId: 'string',
      sessionId: 'string',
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

export class SubmitSessionRunInputResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: SubmitSessionRunInputResponseBodyData;
  /**
   * @remarks
   * 请求的唯一标识，可用于定位本次调用。
   * 
   * This parameter is required.
   * 
   * @example
   * 072a44b4-39bf-52c5-8427-55e9e2636c18
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: SubmitSessionRunInputResponseBodyData,
      requestId: 'string',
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

