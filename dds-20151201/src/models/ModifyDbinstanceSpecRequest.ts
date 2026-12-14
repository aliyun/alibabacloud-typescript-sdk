// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBInstanceSpecRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically align the primary node to the primary zone after operations such as configuration changes for a multi-zone instance. If you choose not to align the node, one primary/secondary switchover (transient disconnection) is avoided. Default value: true, which indicates that the node is aligned.
   */
  alignPrimaryZone?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic payment for the instance. Valid values:
   * - **true**: enables automatic payment. This is the default value. Make sure that your account has sufficient balance.
   * <props="china">- **false**: disables automatic payment. You must manually pay for the order in the console. Log on to the ApsaraDB for MongoDB console. In the upper-right corner of the page, choose **Expenses** > **Expenses and Costs**. In the left-side navigation pane, choose **Orders** > **My Orders**. On the **Orders** tab, find the order and complete the payment.
   * <props="intl">- **false**: disables automatic payment. You must manually pay for the order in the console. Log on to the ApsaraDB for MongoDB console. In the upper-right corner of the page, choose **Expenses** > **Expenses and Costs**. In the left-side navigation pane, click **Order Management**. On the **Orders** page, find the order and complete the payment.
   * 
   * @example
   * true
   */
  autoPay?: boolean;
  /**
   * @remarks
   * The business information.
   * 
   * @example
   * {“ActivityId":"000000000"}
   */
  businessInfo?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can generate the value of this parameter on the client side. Make sure that the value is unique across different requests. The value can be up to 64 ASCII characters in length and cannot contain non-ASCII characters.
   * 
   * @example
   * qwertyui1234567
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to use a coupon. Valid values:
   * - **default** or **null**: uses a coupon. This is the default value.
   * - **youhuiquan_promotion_option_id_for_blank**: does not use a coupon.
   * 
   * @example
   * default
   */
  couponNo?: string;
  /**
   * @remarks
   * The instance type. <props="intl"><ph>For more information, see [Instance types](https://help.aliyun.com/document_detail/57141.html). You can also call the [DescribeAvailableResource](https://help.aliyun.com/document_detail/149719.html) operation to query instance types.</ph>
   * <props="china">
   * - For standalone instances and replica set instances, set this parameter to the instance type. For more information, see [Instance types](https://help.aliyun.com/document_detail/57141.html). You can also call the [DescribeAvailableResource](https://help.aliyun.com/document_detail/149719.html) operation to query the instance types of standalone instances and replica set instances.
   * - For serverless instances, set this parameter to the compute specifications of the instance. Valid values: 100 to 8000.
   * 
   * 
   * > You must specify at least one of this parameter and the **DBInstanceStorage** parameter.
   * 
   * @example
   * dds.sn4.xlarge.1
   */
  DBInstanceClass?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dds-bp1ea17b41ab****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The storage capacity of the instance. <props="intl"><ph>Valid values: 10 to 3000. Unit: GB. The value must be a multiple of 10. The instance storage capacity is subject to the instance type. For more information, see [Instance types](https://help.aliyun.com/document_detail/57141.html).</ph>
   * 
   * <props="china">
   * - For standalone instances and replica set instances, valid values are 10 to 3000. Unit: GB. The value must be a multiple of 10. The instance storage capacity is subject to the instance type. For more information, see [Instance types](https://help.aliyun.com/document_detail/57141.html).
   * - For serverless instances, valid values are 1 to 100. Unit: GB. The value must be a multiple of 1.
   * 
   * 
   * > - You must specify at least one of this parameter and the **DBInstanceClass** parameter.
   * > - You cannot downgrade the storage capacity.
   * 
   * @example
   * 50
   */
  DBInstanceStorage?: string;
  /**
   * @remarks
   * The IDs of the replica nodes to delete.
   * 
   * @example
   * 1004,2001
   */
  deleteRoleIds?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run on the request. Valid values:
   * - true: performs a dry run without calling the operation. The system checks the request parameters, request format, service limits, and inventory. If the request fails the dry run, the system returns an error. If the request passes the dry run, the system returns the DryRunOperation error code.
   * - false: sends the request. This is the default value. If the request passes the dry run, the system directly performs the operation.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The effective period of the configuration change. Valid values:
   * - **Immediately**: takes effect immediately. This is the default value.
   * - **MaintainTime**: takes effect during the maintenance window of the instance.
   * 
   * @example
   * Immediately
   */
  effectiveTime?: string;
  /**
   * @remarks
   * The additional parameter. Valid values:
   * 
   * - **async**: returns the result after the configuration change order is created.
   * - **sync**: returns the result when the configuration change is delivered to the instance after the order is created.
   * 
   * @example
   * async
   */
  extraParam?: string;
  /**
   * @remarks
   * The type of the configuration change. Valid values:
   * - **UPGRADE**: upgrades the configurations. This is the default value.
   * - **DOWNGRADE**: downgrades the configurations.
   * 
   * > You can specify this parameter only when the instance uses the subscription billing method.
   * 
   * @example
   * UPGRADE
   */
  orderType?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The number of read-only nodes. Valid values: **0** to **5**.
   * 
   * If the instance is connected to both the **classic network** and a **VPC**, you must enable Internet access or release the classic network before you can change the **number of read-only nodes**.
   * > You can log on to the ApsaraDB for MongoDB console and go to the **Database Connections** page to view the enabled network types.
   * 
   * @example
   * 1
   */
  readonlyReplicas?: string;
  /**
   * @remarks
   * The number of nodes in the instance. Default value: 3.
   * - For a replica set instance, valid values are **3**, **5**, and **7**.
   * - For a standalone instance, the value is fixed to **1**.
   * - For a replica set instance that uses shared storage (supported only on the China site), the value is fixed to **2**.
   * 
   * > You do not need to specify this parameter for a serverless instance (supported only on the China site).
   * 
   * @example
   * 3
   */
  replicationFactor?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The node specifications of the search node for the configuration change.
   * 
   * @example
   * mdb.shard.2x.xlarge.d
   */
  searchNodeClass?: string;
  /**
   * @remarks
   * The number of search nodes for the configuration change.
   * 
   * @example
   * 2
   */
  searchNodeCount?: number;
  /**
   * @remarks
   * The storage capacity of the search node for the configuration change.
   * 
   * @example
   * 20
   */
  searchNodeStorage?: number;
  /**
   * @remarks
   * The destination zone for the hidden node when you cloud disk instance across zones and change its configurations at the same time.
   * >Notice: This parameter is supported only for instances with cloud disks.</notice>
   * >Notice: The value of this parameter cannot be the same as the value of the TargetZoneId or TargetSecondaryZoneId parameter.</notice>
   * 
   * > 
   * > - You must specify this parameter only when you cloud disk instance across zones and change its configurations at the same time.
   * > - This parameter is available only for multi-zone migration.
   * > - The destination zone and the current zone of the instance must be in the same region.
   * > - You can call the [DescribeRegions](https://help.aliyun.com/document_detail/61933.html) operation to query zone IDs.
   * 
   * @example
   * cn-hangzhou-i
   */
  targetHiddenZoneId?: string;
  /**
   * @remarks
   * The destination zone for the secondary node when you cloud disk instance across zones and change its configurations at the same time.
   * >Notice: This parameter is supported only for instances with cloud disks.</notice>
   * >Notice: The value of this parameter cannot be the same as the value of the TargetZoneId or TargetHiddenZoneId parameter.</notice>
   * > 
   * > - You must specify this parameter only when you cloud disk instance across zones and change its configurations at the same time.
   * > - This parameter is available only for multi-zone migration.
   * > - The destination zone and the current zone of the instance must be in the same region.
   * > - You can call the [DescribeRegions](https://help.aliyun.com/document_detail/61933.html) operation to query zone IDs.
   * 
   * @example
   * cn-hangzhou-h
   */
  targetSecondaryZoneId?: string;
  /**
   * @remarks
   * The ID of the destination vSwitch when you cloud disk instance across zones and change its configurations at the same time.
   * >Notice: This parameter is supported only for instances with cloud disks.</notice>
   * > 
   * > - You must specify this parameter only when you cloud disk instance across zones and change its configurations at the same time.
   * 
   * @example
   * vsw-bp1buy0h9myt5i9e7****
   */
  targetVswitchId?: string;
  /**
   * @remarks
   * The destination zone for the instance migration when you migrate the instance across zones and change its configurations at the same time. The instance will be active in this zone after migration.
   * >Notice: This parameter is supported only for cloud disk instances.</notice>
   * >Notice: The value of this parameter cannot be the same as the value of the TargetSecondaryZoneId or TargetHiddenZoneId parameter.</notice>
   * > - You must specify this parameter only when you migrate the instance across zones and change its configurations at the same time.
   * > - The destination zone and the current zone of the instance must be in the same region.
   * > - You can call the [DescribeRegions](https://help.aliyun.com/document_detail/61933.html) operation to query zone IDs.
   * 
   * @example
   * cn-hangzhou-j
   */
  targetZoneId?: string;
  static names(): { [key: string]: string } {
    return {
      alignPrimaryZone: 'AlignPrimaryZone',
      autoPay: 'AutoPay',
      businessInfo: 'BusinessInfo',
      clientToken: 'ClientToken',
      couponNo: 'CouponNo',
      DBInstanceClass: 'DBInstanceClass',
      DBInstanceId: 'DBInstanceId',
      DBInstanceStorage: 'DBInstanceStorage',
      deleteRoleIds: 'DeleteRoleIds',
      dryRun: 'DryRun',
      effectiveTime: 'EffectiveTime',
      extraParam: 'ExtraParam',
      orderType: 'OrderType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      readonlyReplicas: 'ReadonlyReplicas',
      replicationFactor: 'ReplicationFactor',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      searchNodeClass: 'SearchNodeClass',
      searchNodeCount: 'SearchNodeCount',
      searchNodeStorage: 'SearchNodeStorage',
      targetHiddenZoneId: 'TargetHiddenZoneId',
      targetSecondaryZoneId: 'TargetSecondaryZoneId',
      targetVswitchId: 'TargetVswitchId',
      targetZoneId: 'TargetZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alignPrimaryZone: 'boolean',
      autoPay: 'boolean',
      businessInfo: 'string',
      clientToken: 'string',
      couponNo: 'string',
      DBInstanceClass: 'string',
      DBInstanceId: 'string',
      DBInstanceStorage: 'string',
      deleteRoleIds: 'string',
      dryRun: 'boolean',
      effectiveTime: 'string',
      extraParam: 'string',
      orderType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      readonlyReplicas: 'string',
      replicationFactor: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      searchNodeClass: 'string',
      searchNodeCount: 'number',
      searchNodeStorage: 'number',
      targetHiddenZoneId: 'string',
      targetSecondaryZoneId: 'string',
      targetVswitchId: 'string',
      targetZoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

