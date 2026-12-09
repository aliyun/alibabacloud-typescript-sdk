// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddProtectionEntitiesIntoGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. The value is 200 if the call is successful, or a numeric string corresponding to the error code if the call fails.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * Instance IDs of the created protected instances. Separate multiple IDs with commas. The order of instance IDs is the same as that of the InstanceIds request parameter. The protected instances are in the preparing state. You can call the DescribeProtectionEntities operation to query the status convergence.
   * 
   * @example
   * pi-0000000000000000001,pi-0000000000000000002
   */
  entityIds?: string;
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
   * The request ID. It is generated and passed through by the POP gateway for troubleshooting.
   * 
   * @example
   * 01A20C92-85F8-8883-9741-74FFCEA51C9B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. If the value is false, the gateway maps the error to an API error based on the Code and Message parameters.
   */
  success?: boolean;
  /**
   * @remarks
   * The ID of the asynchronous task created by this operation. Adding protected instances is an asynchronous process. You can call the DescribeDrTasks operation to query the task progress.
   * 
   * @example
   * t-000kyewg2qg82ywwy28g
   */
  taskId?: string;
  /**
   * @remarks
   * The task type, which is consistent with the asynchronous task created by this operation. Examples: BatchAddInstancesIntoEbsGroupTask (asynchronous replication for cloud disks) and BatchAddInstancesIntoCdrGroupTask (continuous replication).
   * 
   * @example
   * BatchAddInstancesIntoEbsGroupTask
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      entityIds: 'EntityIds',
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
      entityIds: 'string',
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

