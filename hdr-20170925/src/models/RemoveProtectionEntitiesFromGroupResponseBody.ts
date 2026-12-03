// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveProtectionEntitiesFromGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. The value is 200 if the call is successful, or a numeric string representing the error code if the call fails.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The return message. The value is successful if the call is successful, or the error description if the call fails.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID. This ID is generated and passed through by the POP gateway for troubleshooting.
   * 
   * @example
   * 01A20C92-85F8-8883-9741-74FFCEA51C9B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful. If the value is false, the gateway maps the response to an API error based on the Code and Message parameters.
   */
  success?: boolean;
  /**
   * @remarks
   * The ID of the asynchronous task created by this operation. Removing protected instances is an asynchronous process. You can call the DescribeDrTasks operation to query the task execution progress.
   * 
   * @example
   * t-000kyewg2qg82ywwy28g
   */
  taskId?: string;
  /**
   * @remarks
   * The task type. The value is consistent with the asynchronous task created by this operation. Examples: BatchRemoveInstancesFromEbsGroupTask (asynchronous cloud disk replication) and BatchRemoveInstancesFromCdrGroupTask (continuous replication).
   * 
   * @example
   * BatchRemoveInstancesFromEbsGroupTask
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
      taskId: 'TaskId',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
      taskId: 'string',
      taskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

