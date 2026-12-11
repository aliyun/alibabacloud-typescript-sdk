// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunMissionTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The name of the digital employee that executes the Mission task.
   * 
   * @example
   * ops-bot
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0E5B3C2A-1D4F-4A6B-8C9D-7E1F2A3B4C5D
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the task created by this run.
   * 
   * @example
   * task-20260601080000-001
   */
  taskId?: string;
  /**
   * @remarks
   * The ID of the session created by this run.
   * 
   * @example
   * thread-1a2b3c4d5e6f
   */
  threadId?: string;
  static names(): { [key: string]: string } {
    return {
      digitalEmployeeName: 'digitalEmployeeName',
      requestId: 'requestId',
      taskId: 'taskId',
      threadId: 'threadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      digitalEmployeeName: 'string',
      requestId: 'string',
      taskId: 'string',
      threadId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

