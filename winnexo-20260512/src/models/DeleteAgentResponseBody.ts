// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAgentResponseBody extends $dara.Model {
  /**
   * @remarks
   * 数字员工 ID，使用十进制字符串
   * 
   * @example
   * 123456
   */
  agentId?: string;
  /**
   * @remarks
   * 业务执行状态码，成功时为 200
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * 是否已删除数字员工和专属关联
   * 
   * @example
   * true
   */
  deleted?: boolean;
  /**
   * @remarks
   * 业务结果描述，失败时包含错误说明
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * 本次请求的追踪标识
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      code: 'code',
      deleted: 'deleted',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      code: 'string',
      deleted: 'boolean',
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

