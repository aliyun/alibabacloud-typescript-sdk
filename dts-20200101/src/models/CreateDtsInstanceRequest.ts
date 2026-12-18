// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDtsInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable auto-renewal upon expiration. Valid values:
   * - **false**: no. This is the default value.
   * - **true**: yes.
   * 
   * @example
   * false
   */
  autoPay?: boolean;
  /**
   * @remarks
   * Specifies whether to automatically start the task after the purchase is completed. Valid values:
   * - **false**: no. This is the default value.
   * - **true**: yes.
   * 
   * > This parameter takes effect only when it is set to **true** and a valid task ID is specified for the **JobId** parameter.
   * 
   * @example
   * false
   */
  autoStart?: boolean;
  /**
   * @remarks
   * The specifications of the ETL task. Unit: compute unit (CU). 1 CU equals 1 vCPU and 4 GB of memory. The value must be an integer greater than or equal to 2.
   * <props="china">
   * > If you specify this parameter, the [ETL feature](https://help.aliyun.com/document_detail/212324.html) is enabled to perform data cleaning and transformation.
   * 
   * @example
   * 5
   */
  computeUnit?: number;
  /**
   * @remarks
   * The number of private custom ApsaraDB RDS instances under PolarDB-X. Default value: **1**.
   * > This parameter is required only when **SourceEndpointEngineName** is set to **drds**.
   * 
   * @example
   * 3
   */
  databaseCount?: number;
  /**
   * @remarks
   * The database engine type of the destination instance. Valid values:
   * - **MySQL**: MySQL database, including ApsaraDB RDS for MySQL and self-managed MySQL databases.
   * - **PolarDB**: PolarDB for MySQL cluster.
   * - **polardb_o**: PolarDB O engine.
   * - **polardb_pg**: PolarDB for PostgreSQL cluster.
   * - **Redis**: Redis database, including Tair (Redis® OSS-Compatible) and self-managed Redis databases.
   * - **DRDS**: cloud-native distributed database PolarDB-X 1.0.
   * - **PolarDBX20**: cloud-native distributed database PolarDB-X 2.0.
   * - **PostgreSQL**: self-managed PostgreSQL database.
   * - **odps**: MaxCompute.
   * - **oracle**: self-managed Oracle database.
   * - **mongodb**: MongoDB database, including ApsaraDB for MongoDB and self-managed MongoDB databases.
   * - **tidb**: TiDB database.
   * - **ADS**: cloud-native data warehouse AnalyticDB MySQL 2.0.
   * - **ADB30**: cloud-native data warehouse AnalyticDB MySQL 3.0.
   * - **Greenplum**: cloud-native data warehouse AnalyticDB PostgreSQL.
   * - **MSSQL**: SQL Server database, including ApsaraDB RDS for SQL Server and self-managed SQL Server databases.
   * - **kafka**: Kafka database, including MSMQ for Apache Kafka and self-managed Kafka clusters.
   * - **DataHub**: DataHub.
   * - **DB2**: self-managed Db2 for LUW database.
   * - **as400**: AS/400.
   * - **Tablestore**: Tablestore.
   * 
   * > - Default value: **MySQL**.
   * - For more information about the supported source and destination databases, see [Supported databases, initial synchronization types, and synchronization topology](https://help.aliyun.com/document_detail/130744.html) and [Supported databases and migration types](https://help.aliyun.com/document_detail/26618.html).
   * - You must specify this parameter or **JobId**.
   * 
   * @example
   * MySQL
   */
  destinationEndpointEngineName?: string;
  /**
   * @remarks
   * The region of the destination instance. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * > You must specify this parameter or **JobId**.
   * 
   * @example
   * cn-hangzhou
   */
  destinationRegion?: string;
  /**
   * @remarks
   * The region to which the instance belongs. The value must be the same as the value of **RegionId**.
   * 
   * @example
   * cn-hangzhou
   */
  dtsRegion?: string;
  /**
   * @remarks
   * The number of DU resources allocated to the DTS task in the dedicated DTS cluster. Valid values: **1** to **100**.
   * 
   * > - The specified value must be within the range of available DUs in the dedicated DTS cluster.
   * - For more information about dedicated DTS clusters, see [What is a dedicated DTS cluster?](https://help.aliyun.com/document_detail/417481.html).
   * 
   * @example
   * 30
   */
  du?: number;
  /**
   * @remarks
   * The billing type for change tracking. Valid values: **ONLY_CONFIGURATION_FEE** (only the configuration fee is charged and the data traffic fee is waived) and **CONFIGURATION_FEE_AND_DATA_FEE** (the data traffic fee is charged in addition to the configuration fee).
   * 
   * @example
   * ONLY_CONFIGURATION_FEE
   */
  feeType?: string;
  /**
   * @remarks
   * Specifies whether to enable the DTS Insight intelligent O&M module for the newly created DTS instance. For task types that support DTS Insight, enabling this module adds the Insight component to the purchase request. Valid values:
   * 
   * - true: yes.
   * - false: no.
   * 
   * @example
   * true
   */
  insightModule?: boolean;
  /**
   * @remarks
   * The specifications of the data migration or data synchronization instance.
   * 
   * - Supported specifications for data migration instances: **xxlarge**, **xlarge**, **large**, **medium**, and **small**.
   * - Supported specifications for data synchronization instances: **large**, **medium**, **small**, and **micro**.
   * 
   * > For more information about the performance of different specifications, see [Specifications of data migration instances](https://help.aliyun.com/document_detail/26606.html) and [Specifications of data synchronization instances](https://help.aliyun.com/document_detail/26605.html).
   * 
   * @example
   * xxlarge
   */
  instanceClass?: string;
  /**
   * @remarks
   * The task ID (**DtsJobId**) returned by the **ConfigureDtsJob** operation.
   * > If you specify this parameter, you do not need to specify the **SourceRegion**, **DestinationRegion**, **Type**, **SourceEndpointEngineName**, or **DestinationEndpointEngineName** parameters. Even if you specify them, the configurations in **JobId** prevail.
   * 
   * @example
   * bi6e22ay243****
   */
  jobId?: string;
  /**
   * @remarks
   * The maximum number of DUs.
   * 
   * > This parameter is supported only for serverless instances.
   * 
   * @example
   * 16
   */
  maxDu?: number;
  /**
   * @remarks
   * The minimum number of DUs.
   * 
   * > This parameter is supported only for serverless instances.
   * 
   * @example
   * 1
   */
  minDu?: number;
  /**
   * @remarks
   * The billing method. Valid values:
   * - **PrePaid**: subscription.
   * - **PostPaid**: pay-as-you-go.
   * 
   * > Note: This parameter is required.
   * 
   * @example
   * PrePaid
   */
  payType?: string;
  /**
   * @remarks
   * The billing method of the subscription instance. Valid values: **Year** and **Month**.
   * > This parameter is valid and required only when **PayType** is set to **PrePaid** (subscription).
   * 
   * @example
   * Month
   */
  period?: string;
  /**
   * @remarks
   * The number of instances that you want to purchase.
   * > You can purchase only one instance in a single call.
   * 
   * @example
   * 1
   */
  quantity?: number;
  /**
   * @remarks
   * The region of the instance. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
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
  /**
   * @remarks
   * The database engine type of the source instance. Valid values:
   * - **MySQL**: MySQL database, including ApsaraDB RDS for MySQL and self-managed MySQL databases.
   * - **PolarDB**: PolarDB for MySQL cluster.
   * - **polardb_o**: PolarDB O engine.
   * - **polardb_pg**: PolarDB for PostgreSQL cluster.
   * - **Redis**: Redis database, including Tair (Redis® OSS-Compatible) and self-managed Redis databases.
   * - **DRDS**: cloud-native distributed database PolarDB-X 1.0.
   * - **PolarDBX20**: cloud-native distributed database PolarDB-X 2.0.
   * - **PostgreSQL**: self-managed PostgreSQL database.
   * - **odps**: MaxCompute.
   * - **oracle**: self-managed Oracle database.
   * - **mongodb**: MongoDB database, including ApsaraDB for MongoDB and self-managed MongoDB databases.
   * - **tidb**: TiDB database.
   * - **ADS**: cloud-native data warehouse AnalyticDB MySQL 2.0.
   * - **ADB30**: cloud-native data warehouse AnalyticDB MySQL 3.0.
   * - **Greenplum**: cloud-native data warehouse AnalyticDB PostgreSQL.
   * - **MSSQL**: SQL Server database, including ApsaraDB RDS for SQL Server and self-managed SQL Server databases.
   * - **kafka**: Kafka database, including MSMQ for Apache Kafka and self-managed Kafka clusters.
   * - **DataHub**: DataHub.
   * - **DB2**: self-managed Db2 for LUW database.
   * - **as400**: AS/400.
   * - **Tablestore**: Tablestore.
   * - **OceanBase**: OceanBase (MySQL mode). This engine is supported only for data migration instances.
   * 
   * > - Default value: **MySQL**.
   * - For more information about the supported source and destination databases, see [Supported databases, initial synchronization types, and synchronization topology](https://help.aliyun.com/document_detail/130744.html) and [Supported databases and migration types](https://help.aliyun.com/document_detail/26618.html).
   * - You must specify this parameter or **JobId**.
   * 
   * @example
   * MySQL
   */
  sourceEndpointEngineName?: string;
  /**
   * @remarks
   * The region of the source instance. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * > You must specify this parameter or **JobId**.
   * 
   * @example
   * cn-hangzhou
   */
  sourceRegion?: string;
  /**
   * @remarks
   * The synchronization topology. Valid values:
   * 
   * - **oneway**: one-way synchronization. This is the default value.
   * - **bidirectional**: two-way synchronization.
   * 
   * @example
   * oneway
   */
  syncArchitecture?: string;
  /**
   * @remarks
   * The instance type. Valid values:
   * 
   * - **MIGRATION**: data migration.
   * - **SYNC**: data synchronization.
   * - **SUBSCRIBE**: change tracking.
   * > You must specify this parameter or **JobId**.
   * 
   * @example
   * SYNC
   */
  type?: string;
  /**
   * @remarks
   * The purchase duration of the subscription instance.
   * - Valid values when **Period** is set to **Month**: 1, 2, 3, 4, 5, 6, 7, 8, and 9.
   * - Valid values when **Period** is set to **Year**: 1, 2, 3, and 5.
   * > - This parameter is valid and required only when **PayType** is set to **PrePaid** (subscription).
   * - You can specify the billing method of the subscription instance in the **Period** parameter.
   * 
   * @example
   * 5
   */
  usedTime?: number;
  static names(): { [key: string]: string } {
    return {
      autoPay: 'AutoPay',
      autoStart: 'AutoStart',
      computeUnit: 'ComputeUnit',
      databaseCount: 'DatabaseCount',
      destinationEndpointEngineName: 'DestinationEndpointEngineName',
      destinationRegion: 'DestinationRegion',
      dtsRegion: 'DtsRegion',
      du: 'Du',
      feeType: 'FeeType',
      insightModule: 'InsightModule',
      instanceClass: 'InstanceClass',
      jobId: 'JobId',
      maxDu: 'MaxDu',
      minDu: 'MinDu',
      payType: 'PayType',
      period: 'Period',
      quantity: 'Quantity',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      sourceEndpointEngineName: 'SourceEndpointEngineName',
      sourceRegion: 'SourceRegion',
      syncArchitecture: 'SyncArchitecture',
      type: 'Type',
      usedTime: 'UsedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPay: 'boolean',
      autoStart: 'boolean',
      computeUnit: 'number',
      databaseCount: 'number',
      destinationEndpointEngineName: 'string',
      destinationRegion: 'string',
      dtsRegion: 'string',
      du: 'number',
      feeType: 'string',
      insightModule: 'boolean',
      instanceClass: 'string',
      jobId: 'string',
      maxDu: 'number',
      minDu: 'number',
      payType: 'string',
      period: 'string',
      quantity: 'number',
      regionId: 'string',
      resourceGroupId: 'string',
      sourceEndpointEngineName: 'string',
      sourceRegion: 'string',
      syncArchitecture: 'string',
      type: 'string',
      usedTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

