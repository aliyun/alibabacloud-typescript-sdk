// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyTaskInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The operation parameters of the task.
   * 
   * @example
   * {}
   */
  actionParams?: string;
  /**
   * @remarks
   * The ID of the region where the task is located.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  resourceOwnerAccount?: number;
  resourceOwnerId?: number;
  securityToken?: string;
  /**
   * @remarks
   * The name of the task step to be updated. This parameter is required. If you do not specify this parameter, the service returns Param.Invalid (400).
   * 
   * @example
   * create_instance
   */
  stepName?: string;
  /**
   * @remarks
   * The name of the API operation associated with the task, which is defined by the task center. Currently, only modifySwitchTime is verified and supported. For other values, confirm with the task center or the R&D team before use. This parameter is required. If you do not specify this parameter, the service returns Param.Invalid (400). The task action names returned by operations such as DescribeTasks cannot be directly used as the TaskAction input parameter for this operation.
   * 
   * @example
   * modifySwitchTime
   */
  taskAction?: string;
  /**
   * @remarks
   * The ID of the task to be updated. The ID is provided by the task center. You can obtain the task ID by calling task query operations such as DescribeTasks, DescribeHistoryTasks, and DescribeScheduleTasks.
   * 
   * This parameter is required.
   * 
   * @example
   * 32077061
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      actionParams: 'ActionParams',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      securityToken: 'SecurityToken',
      stepName: 'StepName',
      taskAction: 'TaskAction',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionParams: 'string',
      regionId: 'string',
      resourceOwnerAccount: 'number',
      resourceOwnerId: 'number',
      securityToken: 'string',
      stepName: 'string',
      taskAction: 'string',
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

