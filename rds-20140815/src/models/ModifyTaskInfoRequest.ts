// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyTaskInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The parameters related to the action. You can add extensions based on your business requirements. When TaskAction is set to modifySwitchTime, set ActionParams to `{"recoverMode": "xxx", "recoverTime": "xxx"}`.
   * 
   * recoverMode specifies the node recovery model pattern. Valid values:
   * - **timePoint**: executes the node at a specified point in time.
   * - **immediate**: executes the node immediately.
   * 
   * recoverTime specifies the recovery time in UTC+0. The format is yyyy-MM-ddTHH:mm:ssZ. This parameter is required when recoverMode is set to timePoint.
   * 
   * @example
   * {"recoverTime":"2023-04-12T18:30:00Z","recoverMode":"timePoint"}
   */
  actionParams?: string;
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/610399.html) operation to query available region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  securityToken?: string;
  /**
   * @remarks
   * The name of the execution step.
   * 
   * @example
   * ha_switch
   */
  stepName?: string;
  /**
   * @remarks
   * The task action. Set the value to modifySwitchTime to modify the switchover time or recovery time.
   * 
   * @example
   * modifySwitchTime
   */
  taskAction?: string;
  /**
   * @remarks
   * The task ID. You can call the DescribeTasks operation to obtain the task ID.
   * 
   * This parameter is required.
   * 
   * @example
   * t-83br18hloum8u3948s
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
      resourceOwnerAccount: 'string',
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

