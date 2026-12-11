// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAgentSessionResponseBody extends $dara.Model {
  /**
   * @remarks
   * 业务状态码；成功为 200，失败时为对应错误码
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * 是否删除成功
   * 
   * @example
   * true
   */
  deleted?: boolean;
  /**
   * @remarks
   * CodeAgent 返回的删除结果详情；无详情时为空
   * 
   * @example
   * {"success":true,"message":"Session exampleSessionId was deleted (state=Conv Idle, sandbox=sandbox-example)"}
   */
  detail?: { [key: string]: any };
  /**
   * @remarks
   * 实际执行删除的 CodeAgent 环境标识
   * 
   * @example
   * prod
   */
  env?: string;
  /**
   * @remarks
   * 错误描述；成功时为空字符串
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * 请求追踪 ID，用于定位本次调用
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * 已执行删除的 CodeAgent Session ID
   * 
   * @example
   * exampleSessionId
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      deleted: 'deleted',
      detail: 'detail',
      env: 'env',
      message: 'message',
      requestId: 'requestId',
      sessionId: 'sessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      deleted: 'boolean',
      detail: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      env: 'string',
      message: 'string',
      requestId: 'string',
      sessionId: 'string',
    };
  }

  validate() {
    if(this.detail) {
      $dara.Model.validateMap(this.detail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

