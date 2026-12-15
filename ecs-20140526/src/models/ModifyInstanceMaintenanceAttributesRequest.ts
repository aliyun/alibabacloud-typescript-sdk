// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInstanceMaintenanceAttributesRequestMaintenanceWindow extends $dara.Model {
  /**
   * @remarks
   * The end time of the time window. The time must be on the hour. Minutes and seconds are not allowed. You must specify both the start time and the end time. The interval between the start time and the end time must be 1 to 23 hours. The time is in the UTC+8 time zone and in the `HH:mm:ss` format. Valid values of N: 1. Only one time window is supported.
   * 
   * @example
   * 18:00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The start time of the time window. The time must be on the hour. Minutes and seconds are not allowed. You must specify both the start time and the end time. The interval between the start time and the end time must be 1 to 23 hours. The time is in the UTC+8 time zone and in the `HH:mm:ss` format. Valid values of N: 1. Only one time window is supported.
   * 
   * @example
   * 02:00:00
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyInstanceMaintenanceAttributesRequest extends $dara.Model {
  /**
   * @remarks
   * The maintenance action. Valid values:
   * 
   * - Stop: stops the instance, which simulates a downtime event.
   * - AutoRecover: automatically recovers the instance.
   * - AutoRedeploy: redeploys the instance upon downtime. Data on data disks is lost.
   * 
   * @example
   * AutoRecover
   */
  actionOnMaintenance?: string;
  /**
   * @remarks
   * The instance ID. Valid values of N: 1 to 100.
   * 
   * @example
   * ["i-bp67acfmxazb4ph****"]
   */
  instanceId?: string[];
  /**
   * @remarks
   * The list of maintenance time windows.
   */
  maintenanceWindow?: ModifyInstanceMaintenanceAttributesRequestMaintenanceWindow[];
  /**
   * @remarks
   * Specifies whether to send event notifications before O&M operations for instance downtime. Valid values:
   * 
   * - true: sends event notifications.
   * - false: does not send event notifications.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  notifyOnMaintenance?: boolean;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID of the instance. You can call [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      actionOnMaintenance: 'ActionOnMaintenance',
      instanceId: 'InstanceId',
      maintenanceWindow: 'MaintenanceWindow',
      notifyOnMaintenance: 'NotifyOnMaintenance',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionOnMaintenance: 'string',
      instanceId: { 'type': 'array', 'itemType': 'string' },
      maintenanceWindow: { 'type': 'array', 'itemType': ModifyInstanceMaintenanceAttributesRequestMaintenanceWindow },
      notifyOnMaintenance: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.instanceId)) {
      $dara.Model.validateArray(this.instanceId);
    }
    if(Array.isArray(this.maintenanceWindow)) {
      $dara.Model.validateArray(this.maintenanceWindow);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

