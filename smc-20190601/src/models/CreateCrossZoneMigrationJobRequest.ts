// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateCrossZoneMigrationJobRequestDisk extends $dara.Model {
  /**
   * @remarks
   * The disk category. \`cloud_essd\` indicates an Enhanced SSD (ESSD).
   * 
   * @example
   * cloud_essd
   */
  category?: string;
  /**
   * @remarks
   * The disk ID.
   * 
   * @example
   * d-bp1eeplkn4j29wf7****
   */
  diskId?: string;
  /**
   * @remarks
   * The performance level of the ESSD. Valid values:
   * 
   * - PL0: A single disk can deliver up to 10,000 random read/write IOPS.
   * 
   * - PL1: A single disk can deliver up to 50,000 random read/write IOPS.
   * 
   * - PL2: A single disk can deliver up to 100,000 random read/write IOPS.
   * 
   * - PL3: A single disk can deliver up to 1,000,000 random read/write IOPS.
   * 
   * @example
   * PL0
   */
  performanceLevel?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      diskId: 'DiskId',
      performanceLevel: 'PerformanceLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      diskId: 'string',
      performanceLevel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCrossZoneMigrationJobRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable automatic payment. Valid values:
   * 
   * - **true**: (Default) Enables automatic payment. Make sure that your account has a sufficient balance.
   * 
   * - **false**: Disables automatic payment. In this case, you must manually complete the payment. For more information, see [Manually renew a subscription instance](https://help.aliyun.com/document_detail/85052.html).
   * 
   * @example
   * false
   */
  autoPay?: boolean;
  /**
   * @remarks
   * A client token to ensure the idempotence of the request. Generate a unique value for this parameter from your client. \`ClientToken\` can contain only ASCII characters and cannot exceed 64 characters in length. For more information, see [How to ensure idempotence](https://help.aliyun.com/document_detail/25693.html).
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The disk information.
   */
  disk?: CreateCrossZoneMigrationJobRequestDisk[];
  /**
   * @remarks
   * The ID of the ECS instance.
   * 
   * @example
   * i-bp1ff25rzvnul6kr****
   */
  instanceId?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the destination Alibaba Cloud region.
   * 
   * For example, if you want to migrate a source server to the China (Hangzhou) region, the region ID is `cn-hangzhou`. You can call [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) to view the latest list of Alibaba Cloud regions.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmw3ty5y7****
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The destination instance type.
   * 
   * @example
   * ecs.g7.large
   */
  targetInstanceType?: string;
  /**
   * @remarks
   * The ID of the destination vSwitch.
   * 
   * @example
   * vsw-bp1mxqnssl8nafltc****
   */
  targetVSwitchId?: string;
  /**
   * @remarks
   * The ID of the destination zone.
   * 
   * @example
   * cn-hangzhou-i
   */
  targetZoneId?: string;
  static names(): { [key: string]: string } {
    return {
      autoPay: 'AutoPay',
      clientToken: 'ClientToken',
      disk: 'Disk',
      instanceId: 'InstanceId',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      targetInstanceType: 'TargetInstanceType',
      targetVSwitchId: 'TargetVSwitchId',
      targetZoneId: 'TargetZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPay: 'boolean',
      clientToken: 'string',
      disk: { 'type': 'array', 'itemType': CreateCrossZoneMigrationJobRequestDisk },
      instanceId: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      targetInstanceType: 'string',
      targetVSwitchId: 'string',
      targetZoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.disk)) {
      $dara.Model.validateArray(this.disk);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

