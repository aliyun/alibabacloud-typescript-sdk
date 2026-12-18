// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigureSubscriptionRequest extends $dara.Model {
  /**
   * @remarks
   * The start time of the change tracking task. The value is a UNIX timestamp in seconds.
   * > You can use a search engine to obtain a UNIX timestamp converter.
   * 
   * @example
   * 1616902385
   */
  checkpoint?: string;
  /**
   * @remarks
   * The objects to track, in JSON format. For more information, see [Objects for data migration, synchronization, and change tracking](https://help.aliyun.com/document_detail/209545.html).
   * 
   * This parameter is required.
   * 
   * @example
   * {"dtstest":{"name":"dtstest","all":true}}
   */
  dbList?: string;
  /**
   * @remarks
   * The ID of the DTS dedicated cluster. This parameter is used to schedule the change tracking task to a specified DTS dedicated cluster.
   * 
   * @example
   * dtscluster_atyl3b5214uk***
   */
  dedicatedClusterId?: string;
  /**
   * @remarks
   * Specifies whether to monitor the latency status. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  delayNotice?: boolean;
  /**
   * @remarks
   * The mobile phone numbers of the contacts to receive latency alerts. Separate multiple mobile phone numbers with commas (,).
   * > - This parameter is supported only on the Alibaba Cloud China site. Only mobile phone numbers in the Chinese mainland are supported, and you can specify up to 10 mobile phone numbers.
   * - The Alibaba Cloud International site does not support SMS alerts. You can only [configure alert rules for DTS tasks by using CloudMonitor](https://help.aliyun.com/document_detail/175876.html).
   * 
   * @example
   * 1361234****,1371234****
   */
  delayPhone?: string;
  /**
   * @remarks
   * The threshold that triggers latency alerts. The value must be an integer in seconds. Set the threshold based on your business requirements. Set the threshold to 10 seconds or more to prevent false alerts caused by latency fluctuations due to network or database loads.
   * > This parameter is required if the **DelayNotice** parameter is set to **true**.
   * 
   * @example
   * 10
   */
  delayRuleTime?: number;
  /**
   * @remarks
   * The environment tag of the DTS instance. Valid values:
   * 
   * - **normal**: Normal
   * - **online**: Online
   * 
   * @example
   * normal
   */
  dtsBisLabel?: string;
  /**
   * @remarks
   * The ID of the change tracking instance. You can call the [DescribeDtsJobs](https://help.aliyun.com/document_detail/209702.html) operation to query the instance ID.
   * 
   * @example
   * dtsy0zz3t13h7d****
   */
  dtsInstanceId?: string;
  /**
   * @remarks
   * The ID of the change tracking task. You can call the [DescribeDtsJobs](https://help.aliyun.com/document_detail/209702.html) operation to query the task ID.
   * 
   * @example
   * y0zz3t13h7d****
   */
  dtsJobId?: string;
  /**
   * @remarks
   * The name of the change tracking task.
   * > Specify a descriptive name that reflects the business purpose for easier identification. The name does not need to be unique.
   * 
   * This parameter is required.
   * 
   * @example
   * MySQL change tracking
   */
  dtsJobName?: string;
  /**
   * @remarks
   * Specifies whether to monitor the exception status. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  errorNotice?: boolean;
  /**
   * @remarks
   * The mobile phone numbers of the contacts to receive exception alerts. Separate multiple mobile phone numbers with commas (,).
   * > - This parameter is supported only on the Alibaba Cloud China site. Only mobile phone numbers in the Chinese mainland are supported, and you can specify up to 10 mobile phone numbers.
   * - The Alibaba Cloud International site does not support SMS alerts. You can only [configure alert rules for DTS tasks by using CloudMonitor](https://help.aliyun.com/document_detail/175876.html).
   * 
   * @example
   * 1361234****,1371234****
   */
  errorPhone?: string;
  /**
   * @remarks
   * The maximum number of DUs for the serverless instance. Valid values: 2, 4, 8, and 16.
   * <props="intl">
   * > This feature is not supported. Do not specify this parameter.
   * 
   * @example
   * 16
   */
  maxDu?: number;
  /**
   * @remarks
   * The minimum number of DUs for the serverless instance. Valid values: 1, 2, 4, 8, and 16.
   * <props="intl">
   * > This feature is not supported. Do not specify this parameter.
   * 
   * @example
   * 1
   */
  minDu?: number;
  /**
   * @remarks
   * The region where the change tracking instance resides. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The reserved parameters of DTS, in JSON format. You can specify this parameter to supplement the information about the source and destination databases, such as the data storage format of the destination Kafka database and the CEN instance ID. For more information, see the [Reserve metric description](https://help.aliyun.com/document_detail/176470.html) metric description.
   * 
   * @example
   * {      "srcInstanceId": "cen-9kqshqum*******"  }
   */
  reserve?: string;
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
   * The name of the database to track.
   * 
   * @example
   * dtstestdata
   */
  sourceEndpointDatabaseName?: string;
  /**
   * @remarks
   * The engine type of the source database. Valid values: **MySQL**, **PostgreSQL**, and **Oracle**.
   * 
   * > This parameter is required if the source database is a self-managed database.
   * 
   * @example
   * PostgreSQL
   */
  sourceEndpointEngineName?: string;
  /**
   * @remarks
   * The endpoint of the source database.
   * > This parameter is available and required only if the source database is a self-managed database.
   * 
   * @example
   * 172.16.8*.***
   */
  sourceEndpointIP?: string;
  /**
   * @remarks
   * The source instance ID.
   * > This parameter is active and required only if the instance type of the source database is ApsaraDB RDS for MySQL, PolarDB-X 1.0, or PolarDB for MySQL.
   * 
   * @example
   * rm-bp1zc3iyqe3qw****
   */
  sourceEndpointInstanceID?: string;
  /**
   * @remarks
   * The instance type of the source database. Valid values:
   * 
   * - **RDS**: ApsaraDB RDS.
   * - **PolarDB**: PolarDB for MySQL.
   * - **DRDS**: PolarDB-X 1.0.
   * - **LocalInstance**: A self-managed database with a public IP address.
   * - **ECS**: A self-managed database hosted on an ECS instance.
   * - **Express**: A self-managed database connected over an Express Connect circuit.
   * - **CEN**: A self-managed database connected over a Cloud Enterprise Network (CEN) instance.
   * - **dg**: A self-managed database connected over a database gateway.
   * 
   * @example
   * RDS
   */
  sourceEndpointInstanceType?: string;
  /**
   * @remarks
   * The system ID (SID) of the Oracle database.
   * > This parameter is available and required only if the source database is a self-managed Oracle database and the Oracle database is not a Real Application Cluster (RAC) instance.
   * 
   * @example
   * testsid
   */
  sourceEndpointOracleSID?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID to which the source instance belongs.
   * > This parameter is available and required only when you configure change tracking across Alibaba Cloud accounts.
   * 
   * @example
   * 140692647406****
   */
  sourceEndpointOwnerID?: string;
  /**
   * @remarks
   * The password of the database account for the source instance.
   * 
   * @example
   * Test123456
   */
  sourceEndpointPassword?: string;
  /**
   * @remarks
   * The service port number of the source database.
   * > This parameter is available and required only if the source database is a self-managed database.
   * 
   * @example
   * 3306
   */
  sourceEndpointPort?: string;
  /**
   * @remarks
   * The region where the source instance resides. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * > If the source instance is a self-managed database with a public IP address, you can set this parameter to **cn-hangzhou** or the ID of the region that is closest to the self-managed database.
   * 
   * @example
   * cn-hangzhou
   */
  sourceEndpointRegion?: string;
  /**
   * @remarks
   * The authorized RAM role of the source instance. If the source instance and the change tracking task belong to different Alibaba Cloud accounts, you must specify this parameter to authorize the Alibaba Cloud account that owns the change tracking task to access the source instance.
   * > For more information about the required permissions and authorization methods, see [Configure RAM authorization for cross-account data migration or synchronization](https://help.aliyun.com/document_detail/48468.html).
   * 
   * @example
   * ram-for-dts
   */
  sourceEndpointRole?: string;
  /**
   * @remarks
   * The database account of the source instance.
   * > The required permissions vary based on the database to track. For more information, see the "Permissions" section in [Prepare the database accounts for change tracking](https://help.aliyun.com/document_detail/212653.html).
   * 
   * @example
   * dtstest
   */
  sourceEndpointUserName?: string;
  /**
   * @remarks
   * The path of the CA certificate when the source database is connected over SSL.
   * 
   * > This feature is not supported. Do not specify this parameter.
   * 
   * @example
   * https://dts-example.oss-cn-hangzhou.aliyuncs.com/ca-cert.pem
   */
  srcCaCertificateOssUrl?: string;
  /**
   * @remarks
   * The password of the CA certificate when the source database is connected over SSL.
   * 
   * > This feature is not supported. Do not specify this parameter.
   * 
   * @example
   * DtsCert****2026
   */
  srcCaCertificatePassword?: string;
  /**
   * @remarks
   * The path of the client certificate when the source database is connected over SSL.
   * 
   * > This feature is not supported. Do not specify this parameter.
   * 
   * @example
   * https://dts-example.oss-cn-hangzhou.aliyuncs.com/client-cert.pem
   */
  srcClientCertOssUrl?: string;
  /**
   * @remarks
   * The path of the private key of the client certificate when the source database is connected over SSL.
   * 
   * > This feature is not supported. Do not specify this parameter.
   * 
   * @example
   * https://dts-example.oss-cn-hangzhou.aliyuncs.com/client-key.pem
   */
  srcClientKeyOssUrl?: string;
  /**
   * @remarks
   * The password of the private key of the client certificate when the source database is connected over SSL.
   * 
   * > This feature is not supported. Do not specify this parameter.
   * 
   * @example
   * DtsCert****2026
   */
  srcClientPassword?: string;
  /**
   * @remarks
   * Specifies whether to track data definition language (DDL) operations. Valid values:
   * 
   * - **true**: Yes. This is the default value.
   * - **false**: No.
   * 
   * @example
   * true
   */
  subscriptionDataTypeDDL?: boolean;
  /**
   * @remarks
   * Specifies whether to track data manipulation language (DML) operations. Valid values:
   * - **true**: Yes. This is the default value.
   * - **false**: No.
   * 
   * @example
   * true
   */
  subscriptionDataTypeDML?: boolean;
  /**
   * @remarks
   * The network type of the change tracking task. Set the value to **vpc**, which specifies a virtual private cloud (VPC).
   * 
   * > - If you specify this parameter, the change tracking task is defined as a new-version task. You must also correctly set the **SubscriptionInstanceVPCId** and **SubscriptionInstanceVSwitchID** parameters. If you do not specify this parameter, the change tracking task is defined as a legacy task.
   * - Legacy change tracking tasks support tracking data from self-managed MySQL databases, ApsaraDB RDS for MySQL instances, and PolarDB-X 1.0 instances. New-version change tracking tasks support tracking data from self-managed MySQL databases, ApsaraDB RDS for MySQL instances, PolarDB for MySQL clusters, and Oracle databases.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc
   */
  subscriptionInstanceNetworkType?: string;
  /**
   * @remarks
   * The ID of the VPC where the change tracking instance resides.
   * > This parameter is available and required only if the **SubscriptionInstanceNetworkType** parameter is set to **vpc**.
   * 
   * @example
   * vpc-bp1vwnn14rqpyiczj****
   */
  subscriptionInstanceVPCId?: string;
  /**
   * @remarks
   * The ID of the vSwitch where the change tracking instance resides.
   * > This parameter is available and required only if the **SubscriptionInstanceNetworkType** parameter is set to **vpc**.
   * 
   * @example
   * vsw-bp10df3mxae6lpmku****
   */
  subscriptionInstanceVSwitchId?: string;
  static names(): { [key: string]: string } {
    return {
      checkpoint: 'Checkpoint',
      dbList: 'DbList',
      dedicatedClusterId: 'DedicatedClusterId',
      delayNotice: 'DelayNotice',
      delayPhone: 'DelayPhone',
      delayRuleTime: 'DelayRuleTime',
      dtsBisLabel: 'DtsBisLabel',
      dtsInstanceId: 'DtsInstanceId',
      dtsJobId: 'DtsJobId',
      dtsJobName: 'DtsJobName',
      errorNotice: 'ErrorNotice',
      errorPhone: 'ErrorPhone',
      maxDu: 'MaxDu',
      minDu: 'MinDu',
      regionId: 'RegionId',
      reserve: 'Reserve',
      resourceGroupId: 'ResourceGroupId',
      sourceEndpointDatabaseName: 'SourceEndpointDatabaseName',
      sourceEndpointEngineName: 'SourceEndpointEngineName',
      sourceEndpointIP: 'SourceEndpointIP',
      sourceEndpointInstanceID: 'SourceEndpointInstanceID',
      sourceEndpointInstanceType: 'SourceEndpointInstanceType',
      sourceEndpointOracleSID: 'SourceEndpointOracleSID',
      sourceEndpointOwnerID: 'SourceEndpointOwnerID',
      sourceEndpointPassword: 'SourceEndpointPassword',
      sourceEndpointPort: 'SourceEndpointPort',
      sourceEndpointRegion: 'SourceEndpointRegion',
      sourceEndpointRole: 'SourceEndpointRole',
      sourceEndpointUserName: 'SourceEndpointUserName',
      srcCaCertificateOssUrl: 'SrcCaCertificateOssUrl',
      srcCaCertificatePassword: 'SrcCaCertificatePassword',
      srcClientCertOssUrl: 'SrcClientCertOssUrl',
      srcClientKeyOssUrl: 'SrcClientKeyOssUrl',
      srcClientPassword: 'SrcClientPassword',
      subscriptionDataTypeDDL: 'SubscriptionDataTypeDDL',
      subscriptionDataTypeDML: 'SubscriptionDataTypeDML',
      subscriptionInstanceNetworkType: 'SubscriptionInstanceNetworkType',
      subscriptionInstanceVPCId: 'SubscriptionInstanceVPCId',
      subscriptionInstanceVSwitchId: 'SubscriptionInstanceVSwitchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkpoint: 'string',
      dbList: 'string',
      dedicatedClusterId: 'string',
      delayNotice: 'boolean',
      delayPhone: 'string',
      delayRuleTime: 'number',
      dtsBisLabel: 'string',
      dtsInstanceId: 'string',
      dtsJobId: 'string',
      dtsJobName: 'string',
      errorNotice: 'boolean',
      errorPhone: 'string',
      maxDu: 'number',
      minDu: 'number',
      regionId: 'string',
      reserve: 'string',
      resourceGroupId: 'string',
      sourceEndpointDatabaseName: 'string',
      sourceEndpointEngineName: 'string',
      sourceEndpointIP: 'string',
      sourceEndpointInstanceID: 'string',
      sourceEndpointInstanceType: 'string',
      sourceEndpointOracleSID: 'string',
      sourceEndpointOwnerID: 'string',
      sourceEndpointPassword: 'string',
      sourceEndpointPort: 'string',
      sourceEndpointRegion: 'string',
      sourceEndpointRole: 'string',
      sourceEndpointUserName: 'string',
      srcCaCertificateOssUrl: 'string',
      srcCaCertificatePassword: 'string',
      srcClientCertOssUrl: 'string',
      srcClientKeyOssUrl: 'string',
      srcClientPassword: 'string',
      subscriptionDataTypeDDL: 'boolean',
      subscriptionDataTypeDML: 'boolean',
      subscriptionInstanceNetworkType: 'string',
      subscriptionInstanceVPCId: 'string',
      subscriptionInstanceVSwitchId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

