// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitWorkflowNodeMessageResponseBody extends $dara.Model {
  /**
   * @remarks
   * 业务状态码，成功为200
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * 节点已有会话ID
   * 
   * @example
   * conv_123
   */
  conversationId?: string;
  /**
   * @remarks
   * 当前物理计划ID
   * 
   * @example
   * plan_v3
   */
  instanceId?: string;
  /**
   * @remarks
   * 业务状态说明
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * 工作流节点key
   * 
   * @example
   * generate_report
   */
  nodeId?: string;
  /**
   * @remarks
   * 消息已入队，可继续查询节点详情
   * 
   * @example
   * true
   */
  queued?: boolean;
  /**
   * @remarks
   * 请求追踪ID
   * 
   * @example
   * 019fe406-1b10-0065-a97d-2d1920c2a03d
   */
  requestId?: string;
  /**
   * @remarks
   * 已持久化的用户消息ID
   * 
   * @example
   * msg_123
   */
  userMessageId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      conversationId: 'conversationId',
      instanceId: 'instanceId',
      message: 'message',
      nodeId: 'nodeId',
      queued: 'queued',
      requestId: 'requestId',
      userMessageId: 'userMessageId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      conversationId: 'string',
      instanceId: 'string',
      message: 'string',
      nodeId: 'string',
      queued: 'boolean',
      requestId: 'string',
      userMessageId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

