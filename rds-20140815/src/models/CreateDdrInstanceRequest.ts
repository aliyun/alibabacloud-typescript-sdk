// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDdrInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the backup set used for restoration from a backup set. You can call the DescribeCrossRegionBackups operation to query the backup set ID.
   * > This parameter is required when **RestoreType** is set to **BackupSet**.
   * 
   * @example
   * 14****
   */
  backupSetId?: string;
  /**
   * @remarks
   * The region where the backup set resides.
   * 
   * @example
   * cn-beijing
   */
  backupSetRegion?: string;
  /**
   * @remarks
   * The instance edition.
   * 
   * @example
   * HighAvailability
   */
  category?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * ETnLKlblzczshOTUbOCz****
   */
  clientToken?: string;
  /**
   * @remarks
   * The access mode of the target instance. Valid values:
   * 
   * - **Standard** (default): standard access mode
   * - **Safe**: database proxy mode
   * 
   * @example
   * Standard
   */
  connectionMode?: string;
  /**
   * @remarks
   * The instance type of the target instance. For more information, see [Instance types](https://help.aliyun.com/document_detail/26312.html).
   * 
   * @example
   * rds.mysql.s1.small
   */
  DBInstanceClass?: string;
  /**
   * @remarks
   * The name of the target instance. The name must be 2 to 256 characters in length. It must start with a letter or a Chinese character and can contain letters, Chinese characters, digits, underscores (_), and hyphens (-).
   * > It cannot start with `http://` or `https://`.
   * 
   * @example
   * testdb
   */
  DBInstanceDescription?: string;
  /**
   * @remarks
   * The network connectivity type of the target instance. Valid values:
   * * **Internet**: public network connection
   * * **Intranet**: internal network connection
   * 
   * This parameter is required.
   * 
   * @example
   * Intranet
   */
  DBInstanceNetType?: string;
  /**
   * @remarks
   * The instance storage of the target instance. Valid values: **5 to 2000**. The value increases in increments of 5. Unit: GB. For more information, see [Instance types](https://help.aliyun.com/document_detail/26312.html).
   * 
   * @example
   * 20
   */
  DBInstanceStorage?: number;
  /**
   * @remarks
   * The instance storage type of the target instance. Valid values:
   * > We recommend that you keep the instance storage type consistent with that of the source instance.
   * <details>
   * <summary>ApsaraDB RDS for MySQL</summary>
   * 
   * - local_ssd: Premium Local SSDs (default)
   * - cloud_essd: PL1 ESSD
   * - cloud_essd2: PL2 ESSD
   * - cloud_essd3: PL3 ESSD
   * - cloud_ssd: standard SSD cloud disk (discontinued)
   * </details>
   * 
   * <details>
   * <summary>ApsaraDB RDS for SQL Server</summary>
   * 
   * - cloud_essd: PL1 ESSD
   * - cloud_essd2: PL2 ESSD
   * - cloud_essd3: PL3 ESSD
   * - local_ssd: Premium Local SSDs (discontinued)
   * - cloud_ssd: standard SSD cloud disk (discontinued)
   * 
   * </details>
   * 
   * <details>
   * <summary>ApsaraDB RDS for PostgreSQL</summary>
   * 
   * - cloud_essd: PL1 ESSD
   * - cloud_essd2: PL2 ESSD
   * - cloud_essd3: PL3 ESSD
   * - local_ssd: Premium Local SSDs (discontinued)
   * - cloud_ssd: standard SSD cloud disk (discontinued)
   * 
   * </details>
   * 
   * @example
   * local_ssd
   */
  DBInstanceStorageType?: string;
  /**
   * @remarks
   * The ID of the custom key used for cloud disk encryption of the **SQL Server instance**. If you specify this parameter, cloud disk encryption is enabled and cannot be shutdown. You must also specify the **RoleARN** parameter. You can view the key ID in the KMS console or [create a key](https://help.aliyun.com/document_detail/181610.html).
   * 
   * > You can also leave this parameter empty and only specify the **RoleARN** parameter. Settings for the cloud disk encryption type of the instance as the default service key managed by ApsaraDB RDS.
   * 
   * @example
   * 749c1df7-****-****-****-****
   */
  encryptionKey?: string;
  /**
   * @remarks
   * The database engine of the destination instance. Valid values:
   * * **MySQL**
   * * **SQLServer**
   * * **PostgreSQL**
   * 
   * This parameter is required.
   * 
   * @example
   * MySQL
   */
  engine?: string;
  /**
   * @remarks
   * The database engine version of the destination instance. Valid values vary based on the **Engine** parameter:
   * - MySQL: **5.5/5.6/5.7/8.0**
   * - SQL Server: **2008r2 (Premium Local SSDs, discontinued)/08r2_ent_ha (cloud disk, discontinued)/2012/2012_ent_ha/2012_std_ha/2012_web/2014_std_ha/2016_ent_ha/2016_std_ha/2016_web/2017_std_ha/2017_ent/2019_std_ha/2019_ent**
   * - PostgreSQL: **10.0/11.0/12.0/13.0/14.0/15.0**
   * 
   * > For SQL Server instances, `_ent` indicates Enterprise Cluster Edition, `_ent_ha` indicates Enterprise Edition, `_std_ha` indicates Standard Edition, and `_web` indicates Web Edition.
   * 
   * This parameter is required.
   * 
   * @example
   * 5.6
   */
  engineVersion?: string;
  /**
   * @remarks
   * The network type of the target instance. Valid values:
   * 
   * * **VPC**: VPC
   * * **Classic**: classic network (offline)
   * 
   * > If you set this parameter to **VPC**, you must also specify the **VpcId** and **VSwitchId** parameters.
   * 
   * @example
   * Classic
   */
  instanceNetworkType?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The billing method of the target instance. Valid values:
   * * **Postpaid**: pay-as-you-go
   * * **Prepaid**: upfront (subscription)
   * 
   * This parameter is required.
   * 
   * @example
   * Prepaid
   */
  payType?: string;
  /**
   * @remarks
   * Specifies the subscription period of the upfront target instance. Valid values:
   * * **Year**: yearly subscription
   * * **Month**: monthly subscription
   * 
   * > This parameter is required when the billing method is set to **Prepaid**.
   * 
   * @example
   * Year
   */
  period?: string;
  /**
   * @remarks
   * Settings for the internal network IP address of the target instance. The IP address must be within the address range of the specified vSwitch. By default, the system automatically allocates an IP address based on the **VPCId** and **VSwitchId** parameters.
   * 
   * @example
   * 172.XX.XX.69
   */
  privateIpAddress?: string;
  /**
   * @remarks
   * The ID of the destination region. You can call the DescribeRegions operation to query region IDs.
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
   * The point in time to which you want to restore data. The time must be earlier than the current time. Specify the time in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format. The time must be in UTC.
   * > This parameter is required when **RestoreType** is set to **BackupTime**.
   * 
   * @example
   * 2019-05-30T03:29:10Z
   */
  restoreTime?: string;
  /**
   * @remarks
   * The restoration method. Valid values:
   * 
   * - **BackupSet**: restores data from a backup set to the new instance. You must also specify the **BackupSetId** parameter.
   * - **BackupTime**: restores data to a specific point in time within the log backup retention period. You must also specify the **RestoreTime**, **SourceRegion**, and **SourceDBInstanceName** parameters.
   * 
   * This parameter is required.
   * 
   * @example
   * BackupSet
   */
  restoreType?: string;
  /**
   * @remarks
   * The global resource descriptor (ARN) used by the Alibaba Cloud account to grant authorization to the ApsaraDB RDS service account for accessing Key Management Service (KMS) for the **SQL Server instance**. You can call the [CheckCloudResourceAuthorized](https://help.aliyun.com/document_detail/2628797.html) operation to query the ARN.
   * 
   * @example
   * acs:ram::1406****:role/aliyunrdsinstanceencryptiondefaultrole
   */
  roleARN?: string;
  /**
   * @remarks
   * The [IP address whitelist](https://help.aliyun.com/document_detail/43185.html) of the target instance. Separate multiple IP addresses with commas (,). Duplicate IP addresses are not allowed. You can add up to 1,000 IP addresses. The following formats are supported:
   * * IP address format, such as 10.23.12.24.
   * * CIDR block format, such as 10.23.12.24/24 (Classless Inter-Domain Routing, where 24 indicates the length of the prefix in the IP address, and the prefix length ranges from 1 to 32).
   * 
   * This parameter is required.
   * 
   * @example
   * 127.0.0.1
   */
  securityIPList?: string;
  /**
   * @remarks
   * The ID of the source instance for point-in-time restoration.
   * > This parameter is required when **RestoreType** is set to **BackupTime**.
   * 
   * @example
   * rm-uf6wjk5****
   */
  sourceDBInstanceName?: string;
  /**
   * @remarks
   * The ID of the source region for point-in-time restoration.
   * > This parameter is required when **RestoreType** is set to **BackupTime**.
   * 
   * @example
   * cn-hangzhou
   */
  sourceRegion?: string;
  /**
   * @remarks
   * The character set of the target instance. Valid values:
   * * **utf8**
   * * **gbk**
   * * **latin1**
   * * **utf8mb4**
   * 
   * @example
   * uft8
   */
  systemDBCharset?: string;
  /**
   * @remarks
   * The subscription duration. Valid values:
   * * If the **Period** parameter is set to **Year**, valid values are **1 to 3**.
   * * If the **Period** parameter is set to **Month**, valid values are **1 to 9**.
   * 
   * > This parameter is required when the billing method is set to **Prepaid**.
   * 
   * @example
   * 2
   */
  usedTime?: string;
  /**
   * @remarks
   * The VPC ID of the target instance.
   * 
   * > - This parameter is required when **InstanceNetworkType** is set to **VPC**.
   * > - If you specify this parameter, you must also specify the **ZoneId** parameter.
   * 
   * @example
   * vpc-****
   */
  VPCId?: string;
  /**
   * @remarks
   * The vSwitch ID of the target instance. Separate multiple vSwitch IDs with commas (,).
   * 
   * > - This parameter is required when **InstanceNetworkType** is set to **VPC**.
   * > - If you specify this parameter, you must also specify the **ZoneId** parameter.
   * 
   * @example
   * vsw-****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The zone ID of the target instance. Separate multiple active zones with colons (:).
   * 
   * > If you specify a VPC and a vSwitch, this parameter is required to match the zone of the vSwitch.
   * 
   * @example
   * cn-hangzhou-b
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      backupSetId: 'BackupSetId',
      backupSetRegion: 'BackupSetRegion',
      category: 'Category',
      clientToken: 'ClientToken',
      connectionMode: 'ConnectionMode',
      DBInstanceClass: 'DBInstanceClass',
      DBInstanceDescription: 'DBInstanceDescription',
      DBInstanceNetType: 'DBInstanceNetType',
      DBInstanceStorage: 'DBInstanceStorage',
      DBInstanceStorageType: 'DBInstanceStorageType',
      encryptionKey: 'EncryptionKey',
      engine: 'Engine',
      engineVersion: 'EngineVersion',
      instanceNetworkType: 'InstanceNetworkType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      payType: 'PayType',
      period: 'Period',
      privateIpAddress: 'PrivateIpAddress',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      restoreTime: 'RestoreTime',
      restoreType: 'RestoreType',
      roleARN: 'RoleARN',
      securityIPList: 'SecurityIPList',
      sourceDBInstanceName: 'SourceDBInstanceName',
      sourceRegion: 'SourceRegion',
      systemDBCharset: 'SystemDBCharset',
      usedTime: 'UsedTime',
      VPCId: 'VPCId',
      vSwitchId: 'VSwitchId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupSetId: 'string',
      backupSetRegion: 'string',
      category: 'string',
      clientToken: 'string',
      connectionMode: 'string',
      DBInstanceClass: 'string',
      DBInstanceDescription: 'string',
      DBInstanceNetType: 'string',
      DBInstanceStorage: 'number',
      DBInstanceStorageType: 'string',
      encryptionKey: 'string',
      engine: 'string',
      engineVersion: 'string',
      instanceNetworkType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      payType: 'string',
      period: 'string',
      privateIpAddress: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      restoreTime: 'string',
      restoreType: 'string',
      roleARN: 'string',
      securityIPList: 'string',
      sourceDBInstanceName: 'string',
      sourceRegion: 'string',
      systemDBCharset: 'string',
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

