// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChatMessagesTaskStopRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the connection flow bound to the scheduled task. Pass this parameter together with ScheduleId when accessing the session of a scheduled task run.
   * 
   * @example
   * flow-0bf1640de8714271a2d5
   */
  flowId?: string;
  /**
   * @remarks
   * The UUID of the scheduled task. Pass this parameter together with FlowId when accessing the session of a scheduled task run.
   * 
   * @example
   * 68c91a09-59e0-4050-b477-5188653c82d4
   */
  scheduleId?: string;
  /**
   * @remarks
   * The unique identifier of the task.
   * 
   * @example
   * 09a81048-0528-4de5-9dbd-12c8a12b****
   */
  taskId?: string;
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
      flowId: 'FlowId',
      scheduleId: 'ScheduleId',
      taskId: 'TaskId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      flowId: 'string',
      scheduleId: 'string',
      taskId: 'string',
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

