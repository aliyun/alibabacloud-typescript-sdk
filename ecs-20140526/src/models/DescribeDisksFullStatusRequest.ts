// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDisksFullStatusRequestEventTime extends $dara.Model {
  /**
   * @remarks
   * The end time of the event occurrence time to query.
   * 
   * Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time must be in UTC.
   * [ISO8601](https://help.aliyun.com/document_detail/25696.html)
   * 
   * @example
   * 2018-05-08T02:48:52Z
   */
  end?: string;
  /**
   * @remarks
   * The start time of the event occurrence time to query.
   * 
   * Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time must be in UTC.
   * [ISO8601](https://help.aliyun.com/document_detail/25696.html)
   * 
   * @example
   * 2018-05-06T02:43:10Z
   */
  start?: string;
  static names(): { [key: string]: string } {
    return {
      end: 'End',
      start: 'Start',
    };
  }

  static types(): { [key: string]: any } {
    return {
      end: 'string',
      start: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDisksFullStatusRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key bound to the block storage resource. N indicates that you can specify one or more tag keys, and the value of N corresponds to the value of N in the `Tag.N.Value` parameter to form a key-value pair. Valid values of N: 1 to 20.
   * 
   * When you use a single tag to filter resources, the number of resources under the tag cannot exceed 1,000. When you use multiple tags to filter resources, the number of resources that are bound to all the specified tags cannot exceed 1,000.
   * 
   * @example
   * TestKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value bound to the block storage resource. N indicates that you can specify one or more tag values, and the value of N corresponds to the value of N in the `Tag.N.Key` parameter to form a key-value pair. Valid values of N: 1 to 20.
   * 
   * @example
   * TestValue
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDisksFullStatusRequest extends $dara.Model {
  eventTime?: DescribeDisksFullStatusRequestEventTime;
  /**
   * @remarks
   * The ID of the block storage device. Valid values of N: 1 to 100.
   * 
   * @example
   * ["d-bp67acfmxazb4p****"]
   */
  diskId?: string[];
  /**
   * @remarks
   * The ID of the event. Valid values of N: 1 to 100.
   * 
   * @example
   * ["e-bp67acfmxazb4p****"]
   */
  eventId?: string[];
  /**
   * @remarks
   * Specifies the event type of the block storage device. Valid values: 
   * 
   * - Degraded: Storage performance of the block storage device is degraded.
   * - SeverelyDegraded: Storage performance of the block storage device is severely degraded.
   * - Stalled: Storage performance of the block storage device is severely affected.
   * - ErrorDetected: The local disk is damaged.
   * 
   * @example
   * Stalled
   */
  eventType?: string;
  /**
   * @remarks
   * Specifies the health status of the block storage device. Valid values: 
   * 
   * - Impaired: The disk is temporarily unreadable and unwritable.
   * - Warning: The service is degraded.
   * - Initializing: The disk is being initialized.
   * - InsufficientData: Data is insufficient.
   * - NotApplicable: Not applicable.
   * 
   * @example
   * Warning
   */
  healthStatus?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The page number of the query result. Valid values: positive integers.
   * 
   * Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 100.
   * 
   * Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID of the block storage device. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) operation to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group to which the block storage resource belongs. When you use this parameter to filter resources, the number of resources cannot exceed 1,000.
   * 
   * @example
   * rg-aek2kkmhmhs****
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * Specifies the lifecycle status of the block storage device. For more information, see [Disk status table](https://help.aliyun.com/document_detail/25689.html). Valid values: 
   * 
   * - In_use: The disk is in use.
   * - Available: The disk is unattached.
   * - Attaching: The disk is being attached.
   * - Detaching: The disk is being detached.
   * - Creating: The disk is being created.
   * - ReIniting: The disk is being initialized.
   * 
   * @example
   * Available
   */
  status?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tag?: DescribeDisksFullStatusRequestTag[];
  static names(): { [key: string]: string } {
    return {
      eventTime: 'EventTime',
      diskId: 'DiskId',
      eventId: 'EventId',
      eventType: 'EventType',
      healthStatus: 'HealthStatus',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      status: 'Status',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventTime: DescribeDisksFullStatusRequestEventTime,
      diskId: { 'type': 'array', 'itemType': 'string' },
      eventId: { 'type': 'array', 'itemType': 'string' },
      eventType: 'string',
      healthStatus: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      status: 'string',
      tag: { 'type': 'array', 'itemType': DescribeDisksFullStatusRequestTag },
    };
  }

  validate() {
    if(this.eventTime && typeof (this.eventTime as any).validate === 'function') {
      (this.eventTime as any).validate();
    }
    if(Array.isArray(this.diskId)) {
      $dara.Model.validateArray(this.diskId);
    }
    if(Array.isArray(this.eventId)) {
      $dara.Model.validateArray(this.eventId);
    }
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

