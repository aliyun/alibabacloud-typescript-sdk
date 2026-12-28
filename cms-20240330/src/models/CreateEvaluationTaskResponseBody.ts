// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateEvaluationTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 12A345B6-7890-412C-A123-45D678EF9A0B
   */
  requestId?: string;
  /**
   * @remarks
   * The status information returned when the evaluation task is created. The example value `Pending` indicates that the task is pending.
   * 
   * @example
   * Pending
   */
  status?: string;
  /**
   * @remarks
   * The ID of the newly created evaluation task, which can be used as the taskId when querying the task details.
   * 
   * @example
   * demo-task-27b495e163a80c2df7be4951638acdfb
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      status: 'status',
      taskId: 'taskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      status: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

