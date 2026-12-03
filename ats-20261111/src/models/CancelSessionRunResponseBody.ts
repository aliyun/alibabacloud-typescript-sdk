// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CancelSessionRunResponseBodyData extends $dara.Model {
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
   * 本次观察到的状态。cancel_requested 后可接回原轮事件流或查询 GetSession。
   * 
   * This parameter is required.
   * 
   * @example
   * accepted
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      runId: 'RunId',
      sessionId: 'SessionId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class CancelSessionRunResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: CancelSessionRunResponseBodyData;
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
      data: CancelSessionRunResponseBodyData,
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

