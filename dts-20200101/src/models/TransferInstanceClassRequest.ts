// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TransferInstanceClassRequest extends $dara.Model {
  /**
   * @remarks
   * The number of subtasks for the destination ApsaraDB for Redis Cluster Edition instance. This parameter is used only to upgrade or downgrade the number of Redis subtasks. Valid values: 1 to 64. When you upgrade the configuration, the value must be greater than the current number and cannot exceed the number of shards in the source. When you downgrade the configuration, the value must be less than the current number.
   * 
   * @example
   * 16
   */
  databaseCount?: number;
  /**
   * @remarks
   * The ID of the data migration or synchronization task. You can call the [DescribeDtsJobs](https://help.aliyun.com/document_detail/209702.html) operation to query the ID.
   * 
   * This parameter is required.
   * 
   * @example
   * r4yr723m199****
   */
  dtsJobId?: string;
  /**
   * @remarks
   * The instance specifications after the upgrade. You can call the [DescribeDtsJobDetail](https://help.aliyun.com/document_detail/208925.html) operation to query the instance specifications before the upgrade.
   * 
   * > For more information about the supported specifications and the upper limit of performance (RPS), see [Specifications of data migration links](https://help.aliyun.com/document_detail/26606.html) and [Specifications of data synchronization links](https://help.aliyun.com/document_detail/26605.html).
   * 
   * This parameter is required.
   * 
   * @example
   * large
   */
  instanceClass?: string;
  /**
   * @remarks
   * The order type. Set the value to **UPGRADE**.
   * 
   * This parameter is required.
   * 
   * @example
   * UPGRADE
   */
  orderType?: string;
  /**
   * @remarks
   * The region ID of the DTS instance. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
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
   * rg-acfmzawhxxc****
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      databaseCount: 'DatabaseCount',
      dtsJobId: 'DtsJobId',
      instanceClass: 'InstanceClass',
      orderType: 'OrderType',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      databaseCount: 'number',
      dtsJobId: 'string',
      instanceClass: 'string',
      orderType: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

