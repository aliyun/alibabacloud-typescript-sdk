// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDiskPoolResponseBodyDiskPoolTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the dedicated cluster.
   * 
   * @example
   * ack.aliyun.com
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the dedicated cluster.
   * 
   * @example
   * jslcht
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

export class GetDiskPoolResponseBodyDiskPool extends $dara.Model {
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 1587697898****
   */
  aliUid?: string;
  /**
   * @remarks
   * The automatic expansion policy.
   * 
   * @example
   * {"enableAutoExpand":true,"enableAutoShrink":false,"expandTargetThreshold":0.1,"expandTriggerFreeThreshold":0.2}
   */
  autoResizePolicy?: string;
  /**
   * @remarks
   * The performance density, which is the throughput delivered per GiB.
   * 
   * @example
   * 0.1
   */
  bpsPerGb?: number;
  /**
   * @remarks
   * The capacity of the disk pool in GiB.
   * 
   * @example
   * 10240
   */
  capacityGb?: number;
  /**
   * @remarks
   * The creation timestamp.
   * 
   * @example
   * 1797584227
   */
  createAt?: number;
  /**
   * @remarks
   * The release timestamp.
   * 
   * @example
   * 1797584227
   */
  deleteAt?: number;
  /**
   * @remarks
   * The number of created cloud disks.
   * 
   * @example
   * 1
   */
  deviceCreatedCount?: number;
  /**
   * @remarks
   * The total capacity of the created cloud disks.
   * 
   * @example
   * 1024
   */
  deviceCreatedSizeGb?: number;
  /**
   * @remarks
   * The cloud disk category. Valid values:
   * 
   * - cloud_agentic_disk: Agentic Disk.
   * 
   * @example
   * cloud_agentic_disk
   */
  diskCategory?: string;
  /**
   * @remarks
   * The ID of the disk pool instance.
   * 
   * @example
   * dp-xxxxx
   */
  diskPoolId?: string;
  /**
   * @remarks
   * The name of the disk pool.
   * 
   * @example
   * test
   */
  diskPoolName?: string;
  /**
   * @remarks
   * Specifies whether automatic capacity expansion is enabled. Default value: false.
   * 
   * @example
   * true
   */
  enableAutoExpand?: boolean;
  /**
   * @remarks
   * Specifies whether automatic scale-in is enabled for the cluster. Default value: false. This parameter cannot be modified.
   * 
   * @example
   * false
   */
  enableAutoShrink?: boolean;
  /**
   * @remarks
   * The automatic expansion capacity is calculated by multiplying the total capacity of the disk pool by the expansion step. Valid values for the expansion step range from 0.1 to 1, which corresponds to 10% to 100%. Default value: 0.1. This field is currently returned in the AutoResizePolicy field and is not returned separately.
   * 
   * @example
   * 20
   */
  expandTargetThreshold?: number;
  /**
   * @remarks
   * The percentage of remaining capacity in the disk pool that triggers expansion. Automatic expansion is triggered when the percentage of remaining capacity in the disk pool is less than or equal to this threshold. Valid values range from 0.1 to 0.5, which corresponds to 10% to 50%. Default value: 0.4. This field is currently returned in the AutoResizePolicy field and is not returned separately.
   * 
   * @example
   * 10
   */
  expandTriggerFreeThreshold?: number;
  /**
   * @remarks
   * The timestamp of the last expansion.
   * 
   * @example
   * 1797584227
   */
  lastResizeAt?: number;
  /**
   * @remarks
   * The modification timestamp.
   * 
   * @example
   * 1797584227
   */
  modifyAt?: number;
  /**
   * @remarks
   * The billing method. Only pay-as-you-go is currently supported. Default value: POSTPAY. This field is currently not returned.
   * 
   * @example
   * POSTPAY
   */
  paymentType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the enterprise resource group to which the disk pool belongs.
   * 
   * @example
   * rg-aek3lwgiiepiijq
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The status of the disk pool.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The list of tags, which contains up to 20 sub-items.
   * 
   * @example
   * []
   */
  tag?: GetDiskPoolResponseBodyDiskPoolTag[];
  /**
   * @remarks
   * The disk pool type. Valid values:
   * - Standard: Basic.
   * Default value: Standard.
   * 
   * @example
   * Standard
   */
  type?: string;
  /**
   * @remarks
   * The timestamp of the type change.
   * 
   * @example
   * 1797584227
   */
  typeChangedAt?: number;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-k
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      aliUid: 'AliUid',
      autoResizePolicy: 'AutoResizePolicy',
      bpsPerGb: 'BpsPerGb',
      capacityGb: 'CapacityGb',
      createAt: 'CreateAt',
      deleteAt: 'DeleteAt',
      deviceCreatedCount: 'DeviceCreatedCount',
      deviceCreatedSizeGb: 'DeviceCreatedSizeGb',
      diskCategory: 'DiskCategory',
      diskPoolId: 'DiskPoolId',
      diskPoolName: 'DiskPoolName',
      enableAutoExpand: 'EnableAutoExpand',
      enableAutoShrink: 'EnableAutoShrink',
      expandTargetThreshold: 'ExpandTargetThreshold',
      expandTriggerFreeThreshold: 'ExpandTriggerFreeThreshold',
      lastResizeAt: 'LastResizeAt',
      modifyAt: 'ModifyAt',
      paymentType: 'PaymentType',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      status: 'Status',
      tag: 'Tag',
      type: 'Type',
      typeChangedAt: 'TypeChangedAt',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliUid: 'string',
      autoResizePolicy: 'string',
      bpsPerGb: 'number',
      capacityGb: 'number',
      createAt: 'number',
      deleteAt: 'number',
      deviceCreatedCount: 'number',
      deviceCreatedSizeGb: 'number',
      diskCategory: 'string',
      diskPoolId: 'string',
      diskPoolName: 'string',
      enableAutoExpand: 'boolean',
      enableAutoShrink: 'boolean',
      expandTargetThreshold: 'number',
      expandTriggerFreeThreshold: 'number',
      lastResizeAt: 'number',
      modifyAt: 'number',
      paymentType: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      status: 'string',
      tag: { 'type': 'array', 'itemType': GetDiskPoolResponseBodyDiskPoolTag },
      type: 'string',
      typeChangedAt: 'number',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDiskPoolResponseBody extends $dara.Model {
  /**
   * @remarks
   * The disk pool instances.
   * 
   * @example
   * {}
   */
  diskPool?: GetDiskPoolResponseBodyDiskPool;
  /**
   * @remarks
   * The request ID. This ID is returned regardless of whether the API call is successful.
   * 
   * @example
   * C123F94F-4E38-19AE-942A-A8D6F44F****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      diskPool: 'DiskPool',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskPool: GetDiskPoolResponseBodyDiskPool,
      requestId: 'string',
    };
  }

  validate() {
    if(this.diskPool && typeof (this.diskPool as any).validate === 'function') {
      (this.diskPool as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

