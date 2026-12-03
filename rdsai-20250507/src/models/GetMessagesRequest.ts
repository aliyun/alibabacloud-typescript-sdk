// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMessagesRequest extends $dara.Model {
  /**
   * @remarks
   * The conversation ID.
   * 
   * @example
   * 941c6f59-acf5-4e11-9adc-31e52e1f****
   */
  conversationId?: string;
  /**
   * @remarks
   * The event output type. Valid values: inline and separate. Default value: inline. When this parameter is set to inline, tool invocation events, subtask events, and document events are unified into the answer field of the message event. When this parameter is set to separate, tool invocation events, subtask events, and document events have their own event fields.
   * 
   * @example
   * inline
   */
  eventMode?: string;
  /**
   * @remarks
   * The ID of the first message.
   * 
   * @example
   * 038866af-a050-4bc5-bfad-b7bfc838****
   */
  firstId?: string;
  /**
   * @remarks
   * The flow instance ID.
   * 
   * @example
   * flow-90ea18a8254645968325
   */
  flowId?: string;
  /**
   * @remarks
   * The number of rows per page in a paged query. Valid values: 1 to 100. Default value: 100.
   * 
   * @example
   * 10
   */
  limit?: number;
  /**
   * @remarks
   * The scheduled task UUID.
   * 
   * @example
   * 68c91a09-59e0-4050-b477-5188653c82d4
   */
  scheduleId?: string;
  /**
   * @remarks
   * The ContextDB workspace ID.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      conversationId: 'ConversationId',
      eventMode: 'EventMode',
      firstId: 'FirstId',
      flowId: 'FlowId',
      limit: 'Limit',
      scheduleId: 'ScheduleId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conversationId: 'string',
      eventMode: 'string',
      firstId: 'string',
      flowId: 'string',
      limit: 'number',
      scheduleId: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

