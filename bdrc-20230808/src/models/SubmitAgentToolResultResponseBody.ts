// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitAgentToolResultResponseBodyDataContent extends $dara.Model {
  /**
   * @remarks
   * The text content.
   * 
   * @example
   * Select Option 1: Use the basic edition of Cloud Backup for ECS file backup
   */
  text?: string;
  /**
   * @remarks
   * The content block type.
   * 
   * @example
   * text
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      text: 'Text',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      text: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitAgentToolResultResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of message content blocks.
   */
  content?: SubmitAgentToolResultResponseBodyDataContent[];
  /**
   * @remarks
   * The event ID of the associated custom tool calling invoke.
   * 
   * @example
   * evt_00***2gh8
   */
  customToolUseId?: string;
  /**
   * @remarks
   * The event ID.
   * 
   * @example
   * evt_00***2gh8
   */
  eventId?: string;
  /**
   * @remarks
   * Indicates whether an execution error occurred.
   */
  isError?: boolean;
  /**
   * @remarks
   * The event ID of the associated model_request_start event.
   * 
   * @example
   * evt_01***d914
   */
  modelRequestStartId?: string;
  /**
   * @remarks
   * The time when the event processing was completed, in epoch seconds.
   * 
   * @example
   * 1764835200
   */
  processedTime?: number;
  /**
   * @remarks
   * The session ID.
   * 
   * @example
   * sess_00***i62s
   */
  sessionId?: string;
  /**
   * @remarks
   * The event type.
   * 
   * @example
   * user.custom_tool_result
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      customToolUseId: 'CustomToolUseId',
      eventId: 'EventId',
      isError: 'IsError',
      modelRequestStartId: 'ModelRequestStartId',
      processedTime: 'ProcessedTime',
      sessionId: 'SessionId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: { 'type': 'array', 'itemType': SubmitAgentToolResultResponseBodyDataContent },
      customToolUseId: 'string',
      eventId: 'string',
      isError: 'boolean',
      modelRequestStartId: 'string',
      processedTime: 'number',
      sessionId: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.content)) {
      $dara.Model.validateArray(this.content);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitAgentToolResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: SubmitAgentToolResultResponseBodyData;
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 700683DE-***-7DF9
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
      data: SubmitAgentToolResultResponseBodyData,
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

