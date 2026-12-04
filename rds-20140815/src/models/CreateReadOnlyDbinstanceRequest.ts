// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateReadOnlyDBInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable automatic creation of a proxy. Valid values:
   * 
   * - **true**: enables automatic creation. By default, a general-purpose proxy is created.
   * 
   * - **false**: disables automatic creation.
   * 
   * @example
   * false
   */
  autoCreateProxy?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic payment. Valid values:
   * 
   * - **true**: enables automatic payment. Make sure that your account balance is sufficient.
   * - **false**: generates an unpaid order without deducting fees.
   * 
   * > The default value is true. If your payment method has an insufficient balance, you can set this parameter to false to generate an unpaid order. Then, you can log on to the ApsaraDB RDS console to complete the payment.
   * 
   * @example
   * false
   */
  autoPay?: boolean;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal for the instance. This parameter is valid only when you create a subscription instance. Valid values:
   * * **true**: enables auto-renewal.
   * * **false**: disables auto-renewal.
   * 
   * > * If you purchase the instance on a monthly basis, the auto-renewal cycle is one month.
   * > * If you purchase the instance on a yearly basis, the auto-renewal cycle is one year.
   * 
   * @example
   * true
   */
  autoRenew?: string;
  /**
   * @remarks
   * Specifies whether to use a voucher. Valid values:
   * * **true**: uses a voucher.
   * * **false**: does not use a voucher. This is the default value.
   * 
   * @example
   * true
   */
  autoUseCoupon?: boolean;
  bpeEnabled?: string;
  /**
   * @remarks
   * Specifies whether to enable the I/O performance burst feature for the [premium performance disk](https://help.aliyun.com/document_detail/2340501.html). Valid values:
   * * **true**: enables the feature.
   * * **false**: disables the feature.
   * 
   * @example
   * false
   */
  burstingEnabled?: boolean;
  /**
   * @remarks
   * The instance edition. Valid values:
   * 
   * * **Basic**: Basic Edition.
   * * **HighAvailability**: high availability series (default).
   * * **AlwaysOn**: Cluster Edition.
   * 
   * <props="china">* **Finance**: Finance Edition.
   * 
   * > Read-only instances of ApsaraDB RDS for PostgreSQL cloud disk instances are of the Basic Edition. Therefore, you must set this parameter to **Basic**.
   * 
   * @example
   * HighAvailability
   */
  category?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can use the client to generate the token. The token must be unique across different requests and can contain a maximum of 64 ASCII characters. The token cannot contain non-ASCII characters.
   * 
   * @example
   * ETnLKlblzczshOTUbOC****
   */
  clientToken?: string;
  /**
   * @remarks
   * A reserved parameter. You do not need to configure this parameter.
   * 
   * @example
   * None
   */
  customExtraInfo?: string;
  /**
   * @remarks
   * The instance type. For more information, see [Read-only instance types](https://help.aliyun.com/document_detail/145759.html). The instance type of the read-only instance should be greater than or equal to that of the primary instance to prevent high latency and high loads on the read-only instance.
   * 
   * This parameter is required.
   * 
   * @example
   * mysqlro.n2.small.1c
   */
  DBInstanceClass?: string;
  /**
   * @remarks
   * The description of the instance. It must be 2 to 256 characters in length. It must start with a Chinese character or an English letter and can contain digits, Chinese characters, English letters, underscores (_), and hyphens (-).
   * >It cannot start with http:// or https://.
   * 
   * @example
   * testReadOnly
   */
  DBInstanceDescription?: string;
  /**
   * @remarks
   * Instance ID of the primary instance. You can call the DescribeDBInstances operation to query instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-uf6wjk5****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * Instance storage capacity. Instance storage capacity of the read-only instance must be greater than or equal to instance storage capacity of the primary instance. Valid values: See the **Storage capacity** column in [Read-only instance types](https://help.aliyun.com/document_detail/145759.html). The value must be a multiple of 5. Unit: GB.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  DBInstanceStorage?: number;
  /**
   * @remarks
   * The storage type. Valid values:
   * * **local_ssd**: Premium Local SSD.
   * * **cloud_ssd**: standard SSD.
   * * **cloud_essd**: PL1 ESSD.
   * * **cloud_essd2**: PL2 ESSD.
   * * **cloud_essd3**: PL3 ESSD.
   * * **general_essd**: Premium ESSD.
   * 
   * > * If the primary ApsaraDB RDS for MySQL instance uses Premium Local SSDs, you can set this parameter only to **local_ssd**. If the primary ApsaraDB RDS for MySQL instance uses cloud disks, you can set this parameter only to premium performance disk storage type.
   * > * For ApsaraDB RDS for SQL Server, you can set this parameter only to premium performance disk storage type.
   * 
   * @example
   * local_ssd
   */
  DBInstanceStorageType?: string;
  /**
   * @remarks
   * The ID of the dedicated cluster. This parameter is required when you create a read-only instance in a dedicated cluster.
   * 
   * @example
   * dhg-4n****
   */
  dedicatedHostGroupId?: string;
  /**
   * @remarks
   * Specifies whether to enable the release protection feature for the ApsaraDB RDS instance. Valid values:
   * * **true**: enables the feature.
   * * **false**: disables the feature (default).
   * 
   * > Release protection can be enabled only when the **billing method** is set to **pay-as-you-go**.
   * 
   * @example
   * true
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * The database engine version. The version must be the same as that of the primary instance.
   * 
   * * Valid values for ApsaraDB RDS for MySQL: **5.6**, **5.7**, and **8.0**.
   * * Valid values for ApsaraDB RDS for SQL Server: **2017_ent**, **2019_ent**, and **2022_ent**.
   * * Valid values for ApsaraDB RDS for PostgreSQL: **10.0**, **11.0**, **12.0**, **13.0**, **14.0**, and **15.0**.
   * 
   * This parameter is required.
   * 
   * @example
   * 5.6
   */
  engineVersion?: string;
  /**
   * @remarks
   * A reserved parameter. You do not need to configure this parameter.
   * 
   * @example
   * test
   */
  gdnInstanceName?: string;
  /**
   * @remarks
   * The network type of the read-only instance. Valid values:
   * 
   * * **VPC**: Virtual Private Cloud (VPC).
   * * **Classic**: classic network.
   * 
   * By default, a VPC-type instance is created. If you set this parameter to VPC, you must also specify **VPCId** and **VSwitchId**.
   * > The network type of the read-only instance can be different from that of the primary instance.
   * 
   * @example
   * Classic
   */
  instanceNetworkType?: string;
  /**
   * @remarks
   * A reserved parameter. You do not need to configure this parameter.
   * 
   * @example
   * test
   */
  instructionSetArch?: string;
  /**
   * @remarks
   * Specifies whether to enable the [Buffer Pool Extension (BPE)](https://help.aliyun.com/document_detail/2527067.html) feature for the premium performance disk. Valid values:
   * 
   *  - **1**: enables the feature.
   *  - **0**: disables the feature.
   * 
   * @example
   * 0
   */
  ioAccelerationEnabled?: string;
  /**
   * @remarks
   * Specifies whether to create a DuckDB-based analytical instance. Valid values:
   * 
   * - **true**: creates a DuckDB-based analytical instance.
   * - **false**: does not create a DuckDB-based analytical instance.
   * 
   * > Only ApsaraDB RDS for MySQL and ApsaraDB RDS for PostgreSQL support DuckDB-based analytical instances.
   */
  isAnalyticReadOnlyIns?: boolean;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The billing method. Valid values:
   * * **Postpaid**: pay-as-you-go.
   * * **Prepaid**: subscription.
   * 
   * This parameter is required.
   * 
   * @example
   * Postpaid
   */
  payType?: string;
  /**
   * @remarks
   * The subscription period. Valid values:
   * * **Year**: yearly subscription.
   * * **Month**: monthly subscription.
   * 
   * @example
   * Month
   */
  period?: string;
  /**
   * @remarks
   * Initializes the port when you create a read-only instance for an ApsaraDB RDS for MySQL primary instance.
   * 
   * Valid values: 1000 to 65534.
   * 
   * @example
   * 3306
   */
  port?: string;
  /**
   * @remarks
   * The internal IP address of the read-only instance. The IP address must be within the CIDR block of the specified vSwitch. By default, the system automatically allocates an IP address based on **VPCId** and **VSwitchId**.
   * 
   * @example
   * 172.16.XX.XX
   */
  privateIpAddress?: string;
  /**
   * @remarks
   * The coupon code.
   * 
   * @example
   * 71744626****
   */
  promotionCode?: string;
  /**
   * @remarks
   * The region ID. The region of the read-only instance must be the same as that of the primary instance. You can call the DescribeRegions operation to query the most recent region list.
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
   * rg-acfmy****
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The ID of the host on which the primary instance resides. This parameter is required when you create a read-only instance in a dedicated cluster.
   * 
   * @example
   * i-bp****
   */
  targetDedicatedHostIdForMaster?: string;
  /**
   * @remarks
   * A reserved parameter. You do not need to configure this parameter.
   * 
   * @example
   * test
   */
  tddlBizType?: string;
  /**
   * @remarks
   * A reserved parameter. You do not need to configure this parameter.
   * 
   * @example
   * test
   */
  tddlRegionConfig?: string;
  /**
   * @remarks
   * The subscription duration. Valid values:
   * * If **Period** is set to **Year**, the value of **UsedTime** ranges from **1** to **5**.
   * * If **Period** is set to **Month**, the value of **UsedTime** ranges from **1** to **9**.
   * 
   * > This parameter is required when **PayType** is set to **Prepaid**.
   * 
   * @example
   * 1
   */
  usedTime?: string;
  /**
   * @remarks
   * The VPC ID of the read-only instance. This parameter is required when **InstanceNetworkType** is left empty or set to **VPC**.
   * 
   * > * If the primary instance uses Premium Local SSDs, the read-only instance can be deployed in any VPC.
   * > * If the primary instance uses cloud disks, the read-only instance must be deployed in the same VPC as the primary instance.
   * 
   * @example
   * vpc-uf6f7l4fg90****
   */
  VPCId?: string;
  /**
   * @remarks
   * The vSwitch ID of the read-only instance. This parameter is required when **InstanceNetworkType** is left empty or set to **VPC**.
   * 
   * @example
   * vsw-uf6adz52c2p****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The zone ID. You can call the DescribeRegions operation to query the most recent zone list.
   * 
   * - For single-zone deployment, specify one zone ID, such as `cn-hangzhou-b`.
   * - For multi-zone deployment, specify multiple zone IDs and separate them with colons (:), such as `cn-hangzhou-b:cn-hangzhou-c`.
   * - The number of specified zones must be less than or equal to the number of nodes in the read-only instance. A read-only instance of the Basic Edition contains only one node. A read-only instance of the high availability series contains two nodes (one primary node and one secondary node).
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou-b
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      autoCreateProxy: 'AutoCreateProxy',
      autoPay: 'AutoPay',
      autoRenew: 'AutoRenew',
      autoUseCoupon: 'AutoUseCoupon',
      bpeEnabled: 'BpeEnabled',
      burstingEnabled: 'BurstingEnabled',
      category: 'Category',
      clientToken: 'ClientToken',
      customExtraInfo: 'CustomExtraInfo',
      DBInstanceClass: 'DBInstanceClass',
      DBInstanceDescription: 'DBInstanceDescription',
      DBInstanceId: 'DBInstanceId',
      DBInstanceStorage: 'DBInstanceStorage',
      DBInstanceStorageType: 'DBInstanceStorageType',
      dedicatedHostGroupId: 'DedicatedHostGroupId',
      deletionProtection: 'DeletionProtection',
      engineVersion: 'EngineVersion',
      gdnInstanceName: 'GdnInstanceName',
      instanceNetworkType: 'InstanceNetworkType',
      instructionSetArch: 'InstructionSetArch',
      ioAccelerationEnabled: 'IoAccelerationEnabled',
      isAnalyticReadOnlyIns: 'IsAnalyticReadOnlyIns',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      payType: 'PayType',
      period: 'Period',
      port: 'Port',
      privateIpAddress: 'PrivateIpAddress',
      promotionCode: 'PromotionCode',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      targetDedicatedHostIdForMaster: 'TargetDedicatedHostIdForMaster',
      tddlBizType: 'TddlBizType',
      tddlRegionConfig: 'TddlRegionConfig',
      usedTime: 'UsedTime',
      VPCId: 'VPCId',
      vSwitchId: 'VSwitchId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoCreateProxy: 'boolean',
      autoPay: 'boolean',
      autoRenew: 'string',
      autoUseCoupon: 'boolean',
      bpeEnabled: 'string',
      burstingEnabled: 'boolean',
      category: 'string',
      clientToken: 'string',
      customExtraInfo: 'string',
      DBInstanceClass: 'string',
      DBInstanceDescription: 'string',
      DBInstanceId: 'string',
      DBInstanceStorage: 'number',
      DBInstanceStorageType: 'string',
      dedicatedHostGroupId: 'string',
      deletionProtection: 'boolean',
      engineVersion: 'string',
      gdnInstanceName: 'string',
      instanceNetworkType: 'string',
      instructionSetArch: 'string',
      ioAccelerationEnabled: 'string',
      isAnalyticReadOnlyIns: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
      payType: 'string',
      period: 'string',
      port: 'string',
      privateIpAddress: 'string',
      promotionCode: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      targetDedicatedHostIdForMaster: 'string',
      tddlBizType: 'string',
      tddlRegionConfig: 'string',
      usedTime: 'string',
      VPCId: 'string',
      vSwitchId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

