// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitWorkflowNodeMessageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The existing session ID of the node.
   * 
   * @example
   * conv_123
   */
  conversationId?: string;
  /**
   * @remarks
   * The current physical plan ID.
   * 
   * @example
   * plan_v3
   */
  instanceId?: string;
  /**
   * @remarks
   * The business status description.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The workflow node key.
   * 
   * @example
   * generate_report
   */
  nodeId?: string;
  /**
   * @remarks
   * Indicates whether the message is queued. You can continue to query the node details.
   * 
   * @example
   * true
   */
  queued?: boolean;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 019fe406-1b10-0065-a97d-2d1920c2a03d
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the persisted user message.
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

