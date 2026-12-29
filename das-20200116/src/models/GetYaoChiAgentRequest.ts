// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetYaoChiAgentRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. The additional information in JSON string format.
   * 
   * @example
   * {}
   */
  extraInfo?: string;
  /**
   * @remarks
   * Optional. Required for multimodal interaction. The resource paths for multimodal resources, such as OSS paths. Separate multiple paths with commas (,).
   * 
   * @example
   * ["yaochi-agent/112xxxxx/2026-06-06/9273yyyyy/iwzzzzz.png"]
   */
  imageKeys?: string;
  /**
   * @remarks
   * The sequence number of the last event received by the client during a reconnection. The value must be a non-negative integer. You must include the original SessionId and QueryId, and keep the original request content unchanged.
   * 
   * @example
   * 12
   */
  lastEventId?: number;
  /**
   * @remarks
   * The JSON string of the AG-UI message array. Each message contains an id and a role, and the array must contain at least one valid user message. This parameter is used only when Protocol is set to agui and is mutually exclusive with Query and Resume.
   * 
   * @example
   * [{"id":"u1","role":"user","content":"Hello"}]
   */
  messages?: string;
  /**
   * @remarks
   * The conversation protocol. If omitted, the original protocol is used. To use AG-UI, set this parameter to agui for every request.
   * 
   * @example
   * agui
   */
  protocol?: string;
  /**
   * @remarks
   * The natural language description of the query.
   * 
   * @example
   * Are there any issues or abnormalities with my instance rm-xxx?
   */
  query?: string;
  /**
   * @remarks
   * The JSON string of the AG-UI array for resuming an interaction. Pass the original SessionId, use the interruptId returned by the interrupt event, and specify the payload based on the interaction type. This parameter is mutually exclusive with Query and Messages.
   * 
   * @example
   * [{"interruptId":"confirmation","status":"resolved","payload":{"approved":true}}]
   */
  resume?: string;
  /**
   * @remarks
   * Optional. The session ID in UUID format. If this parameter is not specified, a new session is created. To maintain context in a conversation, use the same session ID.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-xxxxxxxxxxxx
   */
  sessionId?: string;
  /**
   * @remarks
   * Optional. The source cloud service. Specifies the cloud service to which the query belongs. Default value: yaochi.
   * 
   * @example
   * yaochi
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      extraInfo: 'ExtraInfo',
      imageKeys: 'ImageKeys',
      lastEventId: 'LastEventId',
      messages: 'Messages',
      protocol: 'Protocol',
      query: 'Query',
      resume: 'Resume',
      sessionId: 'SessionId',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extraInfo: 'string',
      imageKeys: 'string',
      lastEventId: 'number',
      messages: 'string',
      protocol: 'string',
      query: 'string',
      resume: 'string',
      sessionId: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

