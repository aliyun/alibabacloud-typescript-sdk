// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDBInstanceRequestServerlessConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the smart pause and start feature for the Serverless instance. Valid values:
   * * **true**: enables the feature.
   * * **false**: disables the feature. This is the default value.
   * 
   * > This parameter is required only for MySQL and PostgreSQL Serverless instances. If no connections are established within 10 minutes, the instance enters the paused state. When a connection is established, the instance automatically resumes.
   * 
   * @example
   * true
   */
  autoPause?: boolean;
  /**
   * @remarks
   * The maximum number of RDS capacity units (RCUs) for automatic scaling of the instance. Valid values:
   * 
   * - MySQL: **1** to **32**
   * - SQL Server: **2** to **16**
   * - PostgreSQL: **1** to **14**
   * 
   * > The value of this parameter must be greater than or equal to **MinCapacity**, and only integers are supported.
   * 
   * @example
   * 8
   */
  maxCapacity?: number;
  /**
   * @remarks
   * The minimum number of RCUs for automatic scaling of the instance. Valid values:
   * 
   * - MySQL: **0.5** to **32**
   * - SQL Server: **2** to **16** (only integers are supported)
   * - PostgreSQL: **0.5** to **14**
   * 
   * > The value of this parameter must be less than or equal to **MaxCapacity**.
   * 
   * @example
   * 0.5
   */
  minCapacity?: number;
  /**
   * @remarks
   * Specifies whether to enable forced elastic scaling for the Serverless instance. Valid values:
   * * **true**: enables the feature.
   * * **false**: disables the feature. This is the default value.
   * 
   * > * This parameter is required only for MySQL and PostgreSQL Serverless instances. After you enable this feature, the instance may be unavailable for 30 to 120 seconds during forced scaling. Use this feature with caution based on your actual situation.
   * > * Elastic scaling of instance RCUs usually takes effect immediately. However, in some special cases, such as when a large transaction is being executed, the scaling cannot be completed immediately. In this case, you can enable this parameter to perform forced scaling.
   * 
   * @example
   * false
   */
  switchForce?: boolean;
  static names(): { [key: string]: string } {
    return {
      autoPause: 'AutoPause',
      maxCapacity: 'MaxCapacity',
      minCapacity: 'MinCapacity',
      switchForce: 'SwitchForce',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPause: 'boolean',
      maxCapacity: 'number',
      minCapacity: 'number',
      switchForce: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDBInstanceRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key. Specify this parameter to bind a tag to the instance.
   * 
   * * If the specified tag key already exists, the tag key is directly bound to the instance. You can call the ListTagResources operation to query existing tags.
   * * If the specified tag key does not exist, the tag key is created and then bound to the instance.
   * * Empty strings are not allowed.
   * * This parameter must be used together with **Tag.Value**.
   * 
   * @example
   * testkey1
   */
  key?: string;
  /**
   * @remarks
   * The tag value corresponding to the tag key. Specify this parameter to bind a tag to the instance.
   * 
   * * If the specified tag value exists for the corresponding tag key, the tag value is directly bound to the instance. You can call the ListTagResources operation to query existing tags.
   * * If the specified tag value does not exist for the corresponding tag key, the tag value is created and then bound to the instance.
   * * This parameter must be used together with **Tag.Key**.
   * 
   * @example
   * testvalue1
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

export class CreateDBInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The number of ApsaraDB RDS for MySQL instances to create. This parameter is applicable only when you create multiple ApsaraDB RDS for MySQL instances at a time.
   * 
   * Valid values: **1** to **20**. Default value: **1**.
   * 
   * > - When you create multiple ApsaraDB RDS for MySQL instances, you can use the **Tag.Key** and **Tag.Value** parameters to add tags to the instances in the same batch. This facilitates instance management by tag after the instances are created.
   * > - After multiple ApsaraDB RDS for MySQL instances are created, the operation returns only the **TaskId**, **RequestId**, and **Message** parameters, and does not return other detail parameters. To query the details of a specific instance, you can call the DescribeDBInstanceAttribute operation.
   * > - If **Engine** is not set to **MySQL** and the value of this parameter is greater than **1**, the operation fails and returns the error code InvalidParam.Engine.
   * 
   * @example
   * 2
   */
  amount?: number;
  /**
   * @remarks
   * Specifies whether to automatically create a proxy. Valid values:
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
   * - **true**: enables automatic payment. You must ensure that your account balance is sufficient.
   * - **false**: generates an order but does not deduct fees.
   * 
   * > Default value: true. If your payment method has an insufficient balance, you can set AutoPay to false. In this case, an unpaid order is generated, and you can log on to the ApsaraDB RDS console to complete the payment.
   * 
   * @example
   * true
   */
  autoPay?: boolean;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal for the instance. This parameter is valid only when you create a subscription instance. Valid values:
   * - **true**
   * - **false**
   * 
   * > - If you purchase the instance on a monthly basis, the auto-renewal epoch is one month.
   * > - If you purchase the instance on a yearly basis, the auto-renewal epoch is one year.
   * 
   * @example
   * true
   */
  autoRenew?: string;
  /**
   * @remarks
   * Specifies whether to enable or disable automatic minor version upgrades. Valid values:
   * - **Auto**: Enabled.
   * - **Manual**: Disabled.
   * 
   * @example
   * Auto
   */
  autoUpgradeMinorVersion?: string;
  /**
   * @remarks
   * Specifies whether to use a voucher. Valid values:
   * * **true**: uses a voucher.
   * * **false**: does not use a voucher. This is the default value.
   * 
   * > If you use a voucher and later need to downgrade the instance, the amount deducted by the voucher will not be refunded.
   * 
   * @example
   * true
   */
  autoUseCoupon?: boolean;
  /**
   * @remarks
   * The configuration information for Babelfish for ApsaraDB RDS for PostgreSQL.
   * 
   * Configuration format: {"babelfishEnabled":"true","migrationMode":"xxxxxxx","masterUsername":"xxxxxxx","masterUserPassword":"xxxxxxxx"}
   * 
   * Parameter description:
   * - **babelfishEnabled**: specifies whether to enable Babelfish. Set the value to **true** to enable Babelfish. By default, Babelfish is disabled if this parameter is not specified.
   * - **migrationMode**: the database mode. Set the value to **single-db** for the single-database mode, or **multi-db** for the multi-database mode.
   * - **masterUsername**: the initial administrator account. The username can contain lowercase letters, digits, and underscores (_). It must start with a letter and end with a letter or digit. It can be up to 63 characters in length and cannot start with pg.
   * - **masterUserPassword**: the password of the administrator account. The password must contain at least three of the following character types: uppercase letters, lowercase letters, digits, and special characters. It must be 8 to 32 characters in length. Special characters include ! @ # $ % ^ & * () _ + - =.
   * 
   * > This parameter is applicable only to ApsaraDB RDS for PostgreSQL instances. For more information about Babelfish for ApsaraDB RDS for PostgreSQL, see [Babelfish overview](https://help.aliyun.com/document_detail/428613.html).
   * 
   * @example
   * {"babelfishEnabled":"true","migrationMode":"single-db","masterUsername":"babelfish_user","masterUserPassword":"Babelfish123!"}
   */
  babelfishConfig?: string;
  bpeEnabled?: string;
  /**
   * @remarks
   * Specifies whether to enable the I/O performance burst feature for premium performance cloud disks. Valid values:
   * * **true**: enables the feature.
   * * **false**: shutdown.
   * > For more information about the I/O performance burst feature for premium performance cloud disks, see [What are premium performance cloud disks?](https://help.aliyun.com/document_detail/2340501.html).
   * 
   * @example
   * false
   */
  burstingEnabled?: boolean;
  /**
   * @remarks
   * The business extension parameter.
   * 
   * @example
   * 121436975448952
   */
  businessInfo?: string;
  /**
   * @remarks
   * The instance edition. Valid values:
   * * Regular instances
   *     * **Basic**: Basic Edition.
   *     * **HighAvailability**: high availability series.
   *     * **cluster**: Cluster Edition for MySQL or PostgreSQL.
   *     * **AlwaysOn**: Cluster Edition for SQL Server.
   *     * **Finance**: RDS Enterprise Edition.
   *     > This parameter is required when you create a SQL Server Cluster Edition<props="china">, Basic Edition Standard Edition, or Basic Edition Enterprise Edition instance. For example, when you create a Basic Edition 2022 Cluster Edition (2022_ent) instance, you must set this parameter to Basic.
   * * Serverless instances
   *     * **serverless_basic**: Serverless Basic Edition. This value is applicable only to MySQL and PostgreSQL.
   *     * **serverless_standard**: Serverless high availability series. This value is applicable only to MySQL and PostgreSQL.
   *     * **serverless_ha**: SQL Server Serverless high availability series.
   * 
   *     > This parameter is required when PayType is set to Serverless.
   * 
   * @example
   * HighAvailability
   */
  category?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, but you must make sure that the token is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * ETnLKlblzczshOTUbOCz****
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to enable the [data archiving](https://help.aliyun.com/document_detail/2701832.html) feature for premium performance cloud disks. Valid values:
   * 
   * - **true**: enables the feature.
   * - **false**: shutdown.
   * 
   * @example
   * false
   */
  coldDataEnabled?: boolean;
  /**
   * @remarks
   * The access mode of the instance. Valid values:
   * * **Standard**: standard access mode.
   * * **Safe**: database proxy mode.
   * 
   * By default, the system allocates an access mode.
   * > SQL Server 2012, 2016, and 2017 instances only support the standard access mode.
   * 
   * @example
   * Standard
   */
  connectionMode?: string;
  /**
   * @remarks
   * The internal endpoint of the database.
   * 
   * Endpoint format: xxx.mysql.rds.aliyuncs.com, where xxx is the prefix of the instance ID, such as rm-uf6wjk5***.
   * 
   * @example
   * rm-uf6wjk5****.mysql.rds.aliyuncs.com
   */
  connectionString?: string;
  /**
   * @remarks
   * The strategy for creating multiple instances at a time. This parameter takes effect only when **Amount** is greater than 1. Valid values:
   * * **Atomicity**: atomic strategy. All instances in the same batch are created successfully, or if one instance fails to be created, all instances fail to be created. This is the default value.
   * * **Partial**: non-atomic strategy. The creation of an instance is not affected by other instances in the same batch.
   * 
   * @example
   * Atomicity
   */
  createStrategy?: string;
  /**
   * @remarks
   * The custom extension parameter used to pass additional information internally.
   * 
   * @example
   * Internal reserved field. You do not need to specify it
   */
  customExtraInfo?: string;
  /**
   * @remarks
   * The instance type. You can specify a standard or YiTian instance type. For more details, see [Primary instance types](https://help.aliyun.com/document_detail/26312.html).
   * 
   * To create a Serverless instance, set this parameter to one of the following values:
   * 
   * - MySQL Basic Edition: **mysql.n2.serverless.1c**
   * - MySQL high availability series: **mysql.n2.serverless.2c**
   * - SQL Server: **mssql.mem2.serverless.s2**
   * - PostgreSQL Basic Edition: **pg.n2.serverless.1c**
   * - PostgreSQL high availability series: **pg.n2.serverless.2c**
   * 
   * This parameter is required.
   * 
   * @example
   * mysql.n2.medium.2c
   */
  DBInstanceClass?: string;
  /**
   * @remarks
   * The instance name. The name must be 2 to 255 characters in length. It must start with a letter or a Chinese character and can contain letters, Chinese characters, digits, and hyphens (-).
   * >It cannot start with http:// or https://.
   * 
   * @example
   * testInstance
   */
  DBInstanceDescription?: string;
  /**
   * @remarks
   * The network connectivity type of the instance. Set the value to **Intranet**, which indicates an internal network connection.
   * 
   * This parameter is required.
   * 
   * @example
   * Intranet
   */
  DBInstanceNetType?: string;
  /**
   * @remarks
   * Instance storage capacity of the instance. Unit: GB. Instance storage capacity increases in increments of 5 GB. For more information about the valid values, see [Instance types](https://help.aliyun.com/document_detail/26312.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 100
   */
  DBInstanceStorage?: number;
  /**
   * @remarks
   * The instance storage type. Valid values:
   * * **local_ssd**: high-performance local SSD (recommended).
   * * **general_essd**: premium performance cloud disk (recommended).
   * * **cloud_essd**: PL1 ESSD.
   * * **cloud_essd2**: PL2 ESSD.
   * * **cloud_essd3**: PL3 ESSD.
   * * **cloud_ssd**: standard SSD (not recommended, and unavailable in some regions).
   * 
   * The default value of this parameter is automatically determined based on the instance type specified by **DBInstanceClass**:
   * * If the instance type is a high-performance local SSD type, the default value is **local_ssd**.
   * * If the instance type is a cloud disk type, the default value is **cloud_essd**.
   * 
   * > Serverless instances only support PL1 ESSDs and premium performance cloud disks.
   * 
   * @example
   * general_essd
   */
  DBInstanceStorageType?: string;
  /**
   * @remarks
   * Specifies whether table names are case-sensitive. Valid values:
   * * **true**: Table names are not case-sensitive. This is the default value.
   * * **false**: Table names are case-sensitive.
   * 
   * @example
   * true
   */
  DBIsIgnoreCase?: string;
  /**
   * @remarks
   * The ID of the parameter template. You can call the DescribeParameterGroups operation to query the parameter template ID.
   * > This parameter is supported only for MySQL and PostgreSQL. If you do not specify this parameter, the default parameter template is used. You can also create a custom parameter template and use it here.
   * 
   * @example
   * rpg-sys-****
   */
  DBParamGroupId?: string;
  /**
   * @remarks
   * The time zone of the instance. This parameter takes effect only when **Engine** is set to **MySQL** or **PostgreSQL**.
   * 
   * - If **Engine** is set to **MySQL**:
   *     - This parameter specifies the UTC time zone. Valid values: **-12:59** to **+13:00**.
   *     - For an instance with Premium Local SSDs, you can use a named time zone, such as Asia/Hong_Kong. For more information about named time zones, see [Named time zones](https://help.aliyun.com/document_detail/297356.html).
   * - If **Engine** is set to **PostgreSQL**:
   *     - This parameter specifies a named time zone. UTC time zones are not supported. For more information about named time zones, see [Named time zones](https://help.aliyun.com/document_detail/297356.html).
   *     - This parameter can be configured only when the instance uses cloud disks.
   * 
   * > - You can set the time zone when you purchase a primary instance. Read-only instances do not support parameter settings and inherit the time zone of the primary instance.
   * > - If you do not specify this parameter, the system selects the default time zone based on the region where the instance is created.
   * 
   * @example
   * +08:00
   */
  DBTimeZone?: string;
  /**
   * @remarks
   * The ID of the dedicated host group.
   * 
   * Specify this parameter when you create an ApsaraDB RDS instance in a dedicated cluster.
   * 
   * - You can call the DescribeDedicatedHostGroups operation to query dedicated host groups.
   * - If you have not created a dedicated host group, you can call the CreateDedicatedHostGroup operation to create one.
   * 
   * @example
   * dhg-4n****
   */
  dedicatedHostGroupId?: string;
  /**
   * @remarks
   * Specifies whether to enable the release protection feature for the instance. This feature is supported only for pay-as-you-go instances. Valid values:
   * * **true**: enables the feature.
   * * **false**: disables the feature. This is the default value.
   * 
   * @example
   * true
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * Specifies whether to perform a precheck on the instance creation operation. Valid values:
   * * **true**: performs a precheck but does not create the instance. The check items include request parameters, request format, business limits, and inventory.
   * * **false**: sends a normal request and creates the instance directly after the check passes. This is the default value.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  enableLakehouse?: boolean;
  /**
   * @remarks
   * The ID of the key used for cloud disk encryption in the same region. If you specify this parameter, cloud disk encryption is enabled and cannot be disabled. You must also specify **RoleARN**.
   * 
   * You can view the key ID in the Key Management Service (KMS) console or create a new key. For more information, see [Create a CMK](https://help.aliyun.com/document_detail/181610.html).
   * 
   * > - For ApsaraDB RDS for MySQL, ApsaraDB RDS for PostgreSQL, and ApsaraDB RDS for SQL Server, you do not need to specify this parameter. You only need to specify **RoleARN** to use the service key to create an instance with cloud disk encryption enabled.
   * > - You can use RAM authorization to require RAM users to enable cloud disk encryption when they create instances. If cloud disk encryption is not enabled, the instances cannot be created. The following RAM policy configuration is used:
   * `{"Version":"1","Statement":[{"Effect":"Deny","Action":"rds:CreateDBInstance","Resource":"*","Condition":{"StringEquals":{"rds:DiskEncryptionRequired":"false"}}}]}`
   * >Warning: This configuration also affects the CreateOrder operation for creating instances in the console.
   * 
   * @example
   * 0d24*****-da7b-4786-b981-9a164dxxxxxx
   */
  encryptionKey?: string;
  /**
   * @remarks
   * The database engine. Valid values:
   * * **MySQL**
   * * **SQLServer**
   * * **PostgreSQL**
   * * **MariaDB**
   * 
   * This parameter is required.
   * 
   * @example
   * MySQL
   */
  engine?: string;
  /**
   * @remarks
   * The database engine version. Valid values:
   * * Regular instances
   *     * MySQL: **5.5**, **5.6**, **5.7**, **8.0**, and **8.4**
   *     * SQL Server: **08r2_ent_ha** (cloud disk edition, discontinued), **2008r2** (high-performance local SSD edition, discontinued), **2012** (Enterprise Edition Basic), **2012_ent_ha**, **2012_std_ha**, **2012_web**, **2014_ent_ha**, **2014_std_ha**, **2016_ent_ha**, **2016_std_ha**, **2016_web**, **2017_ent**, **2017_std_ha**, **2017_web**, **2019_ent**, **2019_std_ha**, **2019_web**, **2022_ent**, **2022_std_ha**, **2022_web**, **2025_ent**, and **2025_std**
   *     * PostgreSQL: **10.0**, **11.0**, **12.0**, **13.0**, **14.0**, **15.0**, **16.0**, **17.0**, and **18.0**
   *     * MariaDB: **10.3** and **10.6**
   * * Serverless instances
   *     * MySQL: **5.7** and **8.0**
   *     * SQL Server: **2016_std_sl**, **2017_std_sl**, and **2019_std_sl**
   *     * PostgreSQL: **14.0**, **15.0**, **16.0**, **17.0**, and **18.0**
   * 
   * > - MariaDB does not support Serverless instances.
   * > - For SQL Server instances, _ent indicates the Cluster Edition, _ent_ha indicates the Enterprise Edition, _std_ha indicates the Standard Edition, and _web indicates the Web Edition.
   * > - SQL Server 2014 instances are not available on the international site.
   * > - Babelfish for ApsaraDB RDS for PostgreSQL instances only support major version 15.0.
   * 
   * This parameter is required.
   * 
   * @example
   * 8.0
   */
  engineVersion?: string;
  /**
   * @remarks
   * Specifies whether to enable [native replication for ApsaraDB RDS for MySQL](https://help.aliyun.com/document_detail/2856526.html). Valid values:
   * - **true**: enables the feature.
   * - **false**: disables the feature.
   * 
   * @example
   * true
   */
  externalReplication?: boolean;
  /**
   * @remarks
   * The network type of the instance. Valid values:
   * 
   * * **VPC**: Virtual Private Cloud (VPC).
   * * **Classic**: classic network.
   * 
   * > * ApsaraDB RDS for MySQL cloud disk instances only support VPCs. You must set this parameter to **VPC**.
   * > * ApsaraDB RDS for PostgreSQL and ApsaraDB RDS for MariaDB instances only support VPCs. You must set this parameter to **VPC**.
   * > * ApsaraDB RDS for SQL Server Basic Edition and Web Edition instances support both the classic network and VPCs. Other instances only support VPCs. You must set this parameter to **VPC**.
   * 
   * @example
   * VPC
   */
  instanceNetworkType?: string;
  /**
   * @remarks
   * Specifies whether to enable the [Buffer Pool Extension (BPE)](https://help.aliyun.com/document_detail/2527067.html) feature for premium performance cloud disks. Valid values:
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
   * Specifies whether to enable the [16KB atomic write](https://help.aliyun.com/document_detail/2858761.html) feature. Valid values:
   * 
   * - **optimized**: enables the feature.
   * - **none**: disables the feature. This is the default value.
   * 
   * @example
   * optimized
   */
  optimizedWrites?: string;
  /**
   * @remarks
   * The billing method of the instance. Valid values:
   * - **Postpaid**: pay-as-you-go.
   * - **Prepaid**: subscription.
   * - **Serverless**: Serverless billing method. MariaDB instances are not supported. For more information, see [Overview of ApsaraDB RDS for MySQL Serverless instances](https://help.aliyun.com/document_detail/411291.html), [Overview of ApsaraDB RDS for SQL Server Serverless instances](https://help.aliyun.com/document_detail/604344.html), and [Overview of ApsaraDB RDS for PostgreSQL Serverless instances](https://help.aliyun.com/document_detail/607742.html).
   * > The system automatically generates an order and completes the payment. You do not need to manually confirm the payment.
   * 
   * This parameter is required.
   * 
   * @example
   * Postpaid
   */
  payType?: string;
  /**
   * @remarks
   * The subscription period unit of the subscription instance. Valid values:
   * * **Year**: year.
   * * **Month**: month.
   * 
   * > This parameter is required when **PayType** is set to **Prepaid**.
   * 
   * @example
   * Year
   */
  period?: string;
  /**
   * @remarks
   * The port used to initialize the instance upon creation. Valid values:
   * - MySQL: 1000 to 65534
   * - PostgreSQL, SQL Server, and MariaDB: 1000 to 5999
   * 
   * @example
   * 3306
   */
  port?: string;
  /**
   * @remarks
   * Settings for the internal network IP address of the instance. The IP address must be within the address range of the specified vSwitch. By default, the system automatically allocates an IP address based on **VPCId** and **VSwitchId**.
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
   * aliwood-1688-mobile-promotion
   */
  promotionCode?: string;
  /**
   * @remarks
   * The region ID. You can call [DescribeRegions](https://help.aliyun.com/document_detail/610399.html) to query the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-acfmy****
   */
  resourceGroupId?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The global resource descriptor (ARN) of the RAM role that is used for the authorization of the ApsaraDB RDS service account to access KMS. You can call the CheckCloudResourceAuthorized operation to query the resource descriptor.
   * >Notice: You must specify **RoleARN** when you enable cloud disk encryption.
   * 
   * @example
   * acs:ram::1406****:role/aliyunrdsinstanceencryptiondefaultrole
   */
  roleARN?: string;
  /**
   * @remarks
   * The [IP address whitelist](https://help.aliyun.com/document_detail/43185.html) of the instance. Separate multiple IP addresses or CIDR blocks with commas (,). Duplicate IP addresses or CIDR blocks are not allowed. You can add up to 1,000 IP addresses or CIDR blocks to the whitelist of a single instance. The following formats are supported:
   * * IP addresses, such as 10.10.XX.XX.
   * * CIDR blocks, such as 10.10.XX.XX/24. The number 24 indicates the length of the prefix in the CIDR block, and the prefix length ranges from 1 to 32.
   * 
   * This parameter is required.
   * 
   * @example
   * 10.10.XX.XX/24
   */
  securityIPList?: string;
  /**
   * @remarks
   * The settings for the Serverless instance. This parameter is required when you create a Serverless instance.
   * > MariaDB does not support Serverless instances.
   */
  serverlessConfig?: CreateDBInstanceRequestServerlessConfig;
  /**
   * @remarks
   * Specifies whether to enable automatic storage expansion. This parameter is supported only for MySQL and PostgreSQL. Valid values:
   * * **Enable**: enables automatic storage expansion.
   * * **Disable**: disables automatic storage expansion. This is the default value.
   * 
   * > You can also call the ModifyDasInstanceConfig operation to adjust this setting after the instance is created. For more information, see [Configure automatic storage expansion](https://help.aliyun.com/document_detail/173826.html).
   * 
   * @example
   * Disable
   */
  storageAutoScale?: string;
  /**
   * @remarks
   * The threshold percentage that triggers automatic storage expansion. Valid values:
   * * **10**
   * * **20**
   * * **30**
   * * **40**
   * * **50**
   * 
   * > This parameter is required when **StorageAutoScale** is set to **Enable**.
   * 
   * @example
   * 50
   */
  storageThreshold?: number;
  /**
   * @remarks
   * The upper limit of the total storage capacity for automatic storage expansion. Automatic storage expansion does not cause the total storage capacity of the instance to exceed this value. Unit: GB.
   * 
   * > - The value must be greater than or equal to 0.
   * > - This parameter is required when **StorageAutoScale** is set to **Enable**.
   * 
   * @example
   * 2000
   */
  storageUpperBound?: number;
  /**
   * @remarks
   * Deprecated. You do not need to specify this parameter.
   * 
   * @example
   * gbk
   */
  systemDBCharset?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tag?: CreateDBInstanceRequestTag[];
  /**
   * @remarks
   * The ID of the host on which the logger instance is created in the dedicated cluster.
   * 
   * This parameter is required when you create an RDS Enterprise Edition instance in a dedicated cluster. If you do not specify this parameter, the system allocates a host by default.
   * 
   * - You can invoke the DescribeDedicatedHosts operation to query the host information in the dedicated cluster.
   * - If you do not have a host, you can invoke the CreateDedicatedHost operation to add one.
   * 
   * @example
   * i-bp****
   */
  targetDedicatedHostIdForLog?: string;
  /**
   * @remarks
   * The ID of the host on which the primary instance is created in the dedicated cluster.
   * 
   * This parameter is required when you create an instance in a dedicated cluster. If you do not specify this parameter, the system automatically assigns a host.
   * 
   * - You can call the DescribeDedicatedHosts operation to query the host information in the dedicated cluster.
   * - If you do not have a host, you can call the CreateDedicatedHost operation to add one.
   * 
   * @example
   * i-bp****
   */
  targetDedicatedHostIdForMaster?: string;
  /**
   * @remarks
   * The ID of the host on which the secondary instance is created in the dedicated cluster.
   * 
   * This parameter is required when you create a high availability series or RDS Enterprise Edition instance in a dedicated cluster. If you do not specify this parameter, the system allocates a host by default.
   * 
   * - You can invoke the DescribeDedicatedHosts operation to query the host information in the dedicated cluster.
   * - If you do not have a host, you can invoke the CreateDedicatedHost operation to add one.
   * 
   * @example
   * i-bp****
   */
  targetDedicatedHostIdForSlave?: string;
  /**
   * @remarks
   * The minor engine version of the instance. This parameter is required only when you create a MySQL or PostgreSQL instance.
   * Format:
   * * MySQL: <Instance version>_<Numeric version number>. Examples: rds_20200229, xcluster_20200229, and xcluster80_20200229. Description:
   *     * rds: high availability series or Basic Edition.
   *     * xcluster: MySQL 5.7 RDS Enterprise Edition.
   *     * xcluster80: MySQL 8.0 RDS Enterprise Edition.
   * 
   *     > You can invoke the DescribeDBMiniEngineVersions operation to query the numeric version number. For more information about the differences between versions, see [AliSQL release notes](https://help.aliyun.com/document_detail/96060.html).
   * * PostgreSQL: rds_postgres_<Major version>00_<Minor version number>. Example: rds_postgres_1400_20220830. Description:
   *     * 1400: The major version of PostgreSQL is 14.
   *     * 20220830: The minor kernel version of AliPG. You can invoke the DescribeDBMiniEngineVersions operation to query the minor kernel version. For more information about the differences between versions, see [PostgreSQL release notes](https://help.aliyun.com/document_detail/126002.html).
   * 
   *     > If Babelfish is enabled in **BabelfishConfig**, the minor engine version format for an ApsaraDB RDS for PostgreSQL instance is rds_postgres_<Major version>00_<AliPG minor engine version>_babelfish.
   * 
   * @example
   * rds_20200229
   */
  targetMinorVersion?: string;
  /**
   * @remarks
   * The subscription duration. Valid values:
   * * If **Period** is set to **Year**, valid values for **UsedTime** are **1** to **5**.
   * * If **Period** is set to **Month**, valid values for **UsedTime** are **1** to **11**.
   * 
   * > This parameter is required when **PayType** is set to **Prepaid**.
   * 
   * @example
   * 2
   */
  usedTime?: string;
  /**
   * @remarks
   * The ID of the user backup. You can call the ListUserBackupFiles operation to query the backup ID. If you specify this parameter, the instance is created based on the user backup.
   * 
   * To specify this parameter, the following limits apply:
   * - **PayType** must be set to **Postpaid**.
   * - **Engine** must be set to **MySQL**.
   * - **EngineVersion** must be set to **5.7**.
   * - **Category** must be set to **Basic**.
   * 
   * @example
   * 67798****
   */
  userBackupId?: string;
  /**
   * @remarks
   * The VPC ID.
   * > This parameter takes effect only when the network type **InstanceNetworkType** is set to **VPC**.
   * 
   * @example
   * vpc-****
   */
  VPCId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * - **Zone mapping**: The zone of the vSwitch specified by VSwitchId must match the zone of the primary node (ZoneId) and the zone of the secondary node (ZoneIdSlave1). If you specify two vSwitch IDs, their sequence must match the sequence of ZoneId and ZoneIdSlave1.
   * - **Network type limit**: **InstanceNetworkType** must be set to **VPC**.
   * - **Multiple vSwitches**: If you specify **ZoneIdSlave1** and the value is not **Auto**, you must specify two vSwitch IDs and separate them with commas (,).
   * - **Character limit**: VSwitchId cannot contain special characters such as spaces, exclamation marks (!), number signs (#), currency symbols (¥), ampersands (&), and percent signs (%).
   * 
   * @example
   * vsw-****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The whitelist template list.
   * To configure multiple IP addresses, separate the IP addresses or CIDR blocks with commas (,). Do not add spaces before or after the commas. Example: 192.168.0.1,172.16.213.9.
   * 
   * @example
   * 192.168.0.1,172.16.213.9
   */
  whitelistTemplateList?: string;
  /**
   * @remarks
   * The zone ID of the primary node.
   * 
   * - If you specify a VPC and a vSwitch, you must set this parameter to the zone ID of the vSwitch. Otherwise, the instance cannot be created.
   * - For a high availability series instance, you must also specify **ZoneIdSlave1** to determine whether the instance uses a single-zone deployment or a multi-zone deployment.
   * - For an RDS Enterprise Edition instance, you must also specify **ZoneIdSlave1** and **ZoneIdSlave2** to determine whether the instance uses a single-zone deployment or a multi-zone deployment.
   * - For a Cluster Edition instance, you must also specify **ZoneIdSlave1** for a two-node instance, and **ZoneIdSlave1** and **ZoneIdSlave2** for a three-node instance.
   * 
   * @example
   * cn-hangzhou-b
   */
  zoneId?: string;
  /**
   * @remarks
   * The zone ID of the secondary node.
   * 
   * - If you set this parameter to **Auto**, the instance uses a multi-zone deployment, and the system automatically selects an active zone for the secondary node.
   * - If you set this parameter to the same value as **ZoneId**, the instance uses a single-zone deployment.
   * - If you set this parameter to a value different from **ZoneId**, the instance uses a multi-zone deployment.
   * 
   * @example
   * cn-hangzhou-c
   */
  zoneIdSlave1?: string;
  /**
   * @remarks
   * The zone ID of the second secondary node. ApsaraDB RDS for MySQL Cluster Edition instances support the creation of one or two secondary nodes when you create the instance. If you need to create two secondary nodes, you can use this parameter to specify the zone of the second secondary node.
   * 
   * @example
   * cn-hangzhou-d
   */
  zoneIdSlave2?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      autoCreateProxy: 'AutoCreateProxy',
      autoPay: 'AutoPay',
      autoRenew: 'AutoRenew',
      autoUpgradeMinorVersion: 'AutoUpgradeMinorVersion',
      autoUseCoupon: 'AutoUseCoupon',
      babelfishConfig: 'BabelfishConfig',
      bpeEnabled: 'BpeEnabled',
      burstingEnabled: 'BurstingEnabled',
      businessInfo: 'BusinessInfo',
      category: 'Category',
      clientToken: 'ClientToken',
      coldDataEnabled: 'ColdDataEnabled',
      connectionMode: 'ConnectionMode',
      connectionString: 'ConnectionString',
      createStrategy: 'CreateStrategy',
      customExtraInfo: 'CustomExtraInfo',
      DBInstanceClass: 'DBInstanceClass',
      DBInstanceDescription: 'DBInstanceDescription',
      DBInstanceNetType: 'DBInstanceNetType',
      DBInstanceStorage: 'DBInstanceStorage',
      DBInstanceStorageType: 'DBInstanceStorageType',
      DBIsIgnoreCase: 'DBIsIgnoreCase',
      DBParamGroupId: 'DBParamGroupId',
      DBTimeZone: 'DBTimeZone',
      dedicatedHostGroupId: 'DedicatedHostGroupId',
      deletionProtection: 'DeletionProtection',
      dryRun: 'DryRun',
      enableLakehouse: 'EnableLakehouse',
      encryptionKey: 'EncryptionKey',
      engine: 'Engine',
      engineVersion: 'EngineVersion',
      externalReplication: 'ExternalReplication',
      instanceNetworkType: 'InstanceNetworkType',
      ioAccelerationEnabled: 'IoAccelerationEnabled',
      optimizedWrites: 'OptimizedWrites',
      payType: 'PayType',
      period: 'Period',
      port: 'Port',
      privateIpAddress: 'PrivateIpAddress',
      promotionCode: 'PromotionCode',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerId: 'ResourceOwnerId',
      roleARN: 'RoleARN',
      securityIPList: 'SecurityIPList',
      serverlessConfig: 'ServerlessConfig',
      storageAutoScale: 'StorageAutoScale',
      storageThreshold: 'StorageThreshold',
      storageUpperBound: 'StorageUpperBound',
      systemDBCharset: 'SystemDBCharset',
      tag: 'Tag',
      targetDedicatedHostIdForLog: 'TargetDedicatedHostIdForLog',
      targetDedicatedHostIdForMaster: 'TargetDedicatedHostIdForMaster',
      targetDedicatedHostIdForSlave: 'TargetDedicatedHostIdForSlave',
      targetMinorVersion: 'TargetMinorVersion',
      usedTime: 'UsedTime',
      userBackupId: 'UserBackupId',
      VPCId: 'VPCId',
      vSwitchId: 'VSwitchId',
      whitelistTemplateList: 'WhitelistTemplateList',
      zoneId: 'ZoneId',
      zoneIdSlave1: 'ZoneIdSlave1',
      zoneIdSlave2: 'ZoneIdSlave2',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'number',
      autoCreateProxy: 'boolean',
      autoPay: 'boolean',
      autoRenew: 'string',
      autoUpgradeMinorVersion: 'string',
      autoUseCoupon: 'boolean',
      babelfishConfig: 'string',
      bpeEnabled: 'string',
      burstingEnabled: 'boolean',
      businessInfo: 'string',
      category: 'string',
      clientToken: 'string',
      coldDataEnabled: 'boolean',
      connectionMode: 'string',
      connectionString: 'string',
      createStrategy: 'string',
      customExtraInfo: 'string',
      DBInstanceClass: 'string',
      DBInstanceDescription: 'string',
      DBInstanceNetType: 'string',
      DBInstanceStorage: 'number',
      DBInstanceStorageType: 'string',
      DBIsIgnoreCase: 'string',
      DBParamGroupId: 'string',
      DBTimeZone: 'string',
      dedicatedHostGroupId: 'string',
      deletionProtection: 'boolean',
      dryRun: 'boolean',
      enableLakehouse: 'boolean',
      encryptionKey: 'string',
      engine: 'string',
      engineVersion: 'string',
      externalReplication: 'boolean',
      instanceNetworkType: 'string',
      ioAccelerationEnabled: 'string',
      optimizedWrites: 'string',
      payType: 'string',
      period: 'string',
      port: 'string',
      privateIpAddress: 'string',
      promotionCode: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceOwnerId: 'number',
      roleARN: 'string',
      securityIPList: 'string',
      serverlessConfig: CreateDBInstanceRequestServerlessConfig,
      storageAutoScale: 'string',
      storageThreshold: 'number',
      storageUpperBound: 'number',
      systemDBCharset: 'string',
      tag: { 'type': 'array', 'itemType': CreateDBInstanceRequestTag },
      targetDedicatedHostIdForLog: 'string',
      targetDedicatedHostIdForMaster: 'string',
      targetDedicatedHostIdForSlave: 'string',
      targetMinorVersion: 'string',
      usedTime: 'string',
      userBackupId: 'string',
      VPCId: 'string',
      vSwitchId: 'string',
      whitelistTemplateList: 'string',
      zoneId: 'string',
      zoneIdSlave1: 'string',
      zoneIdSlave2: 'string',
    };
  }

  validate() {
    if(this.serverlessConfig && typeof (this.serverlessConfig as any).validate === 'function') {
      (this.serverlessConfig as any).validate();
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

