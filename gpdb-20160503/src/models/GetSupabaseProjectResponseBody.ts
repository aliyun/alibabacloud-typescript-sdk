// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSupabaseProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The automatic pause time.
   * 
   * @example
   * 0.5
   */
  appliedIdleTimeHours?: string;
  /**
   * @remarks
   * Indicates whether the **auto-pause and resume** feature is enabled. Valid values:
   * - true: enabled. After this feature is enabled, Supabase automatically pauses and resumes the instance based on traffic.
   * - false: disabled. After this feature is disabled, the auto-pause and resume feature of Supabase is turned off.
   * 
   * @example
   * false
   */
  autoScale?: string;
  /**
   * @remarks
   * The time when the instance was created.
   * 
   * @example
   * 2019-09-08T16:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The database whitelist.
   * 
   * @example
   * 127.0.0.1,100.64.XX.XX/10
   */
  DBSecurityIpList?: string;
  /**
   * @remarks
   * The password for the Supabase Dashboard. This parameter is not used.
   * 
   * @example
   * xxpassword
   */
  dashboardPassword?: string;
  /**
   * @remarks
   * The username for the Supabase Dashboard. This parameter is not used.
   * 
   * @example
   * username
   */
  dashboardUserName?: string;
  /**
   * @remarks
   * The performance level (PL) of the cloud disk. Valid values:
   * - PL0
   * - PL1
   * 
   * @example
   * PL0
   */
  diskPerformanceLevel?: string;
  /**
   * @remarks
   * The upper limit of the dynamic elastic capacity. Unit: CU.
   * 
   * @example
   * 8
   */
  elasticMaxCu?: number;
  /**
   * @remarks
   * The lower limit of the dynamic elastic capacity. Unit: CU.
   * 
   * @example
   * 1.5
   */
  elasticMinCu?: number;
  /**
   * @remarks
   * Indicates whether dynamic elastic scaling is enabled for the instance. A value of true indicates that dynamic elastic scaling is enabled, and a value of false indicates that dynamic elastic scaling is disabled.
   * 
   * @example
   * true
   */
  enableDynamicElastic?: boolean;
  /**
   * @remarks
   * Indicates whether high availability is enabled for the instance. A value of true indicates that high availability is enabled, and a value of false indicates that high availability is disabled. This field is omitted when the status cannot be obtained.
   * 
   * @example
   * true
   */
  enableHA?: boolean;
  /**
   * @remarks
   * Indicates whether the multi-tenant mode is enabled for the instance. A value of true indicates that the mode is enabled, and a value of false indicates that the mode is disabled.
   * 
   * @example
   * true
   */
  enableMultiTenant?: boolean;
  /**
   * @remarks
   * The type of the database engine.
   * 
   * @example
   * postgres
   */
  engine?: string;
  /**
   * @remarks
   * The DPI engine version.
   * 
   * @example
   * 15
   */
  engineVersion?: string;
  /**
   * @remarks
   * The ID of the elastic network interface controller (NIC).
   * 
   * @example
   * eni-xxxxxx
   */
  eni?: string;
  /**
   * @remarks
   * The current version of the instance.
   * 
   * @example
   * v1.0.3
   */
  instanceVersion?: string;
  /**
   * @remarks
   * Indicates whether the project is a lightweight project.
   * 
   * @example
   * false
   */
  lightweight?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * - POSTPAY: pay-as-you-go.
   * - PREPAY: subscription.
   * 
   * @example
   * POSTPAY
   */
  payType?: string;
  /**
   * @remarks
   * The internal network connection string for the Supabase Dashboard.
   * 
   * @example
   * 192.168.0.11
   */
  privateConnectUrl?: string;
  /**
   * @remarks
   * The detailed description of the Supabase project.
   * 
   * @example
   * for-test-project
   */
  projectDescription?: string;
  /**
   * @remarks
   * The instance ID of the Supabase instance.
   * 
   * @example
   * sbp-545434
   */
  projectId?: string;
  /**
   * @remarks
   * The name of the Supabase project.
   * 
   * @example
   * supabase_project
   */
  projectName?: string;
  /**
   * @remarks
   * The specifications of the Supabase instance.
   * 
   * @example
   * 1C1G
   */
  projectSpec?: string;
  /**
   * @remarks
   * The public network connection string for the Supabase Dashboard.
   * 
   * @example
   * 10.154.11.10
   */
  publicConnectUrl?: string;
  /**
   * @remarks
   * The region ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/86912.html) operation to query available region IDs.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * ABB39CC3-4488-4857-905D-2E4A051D****
   */
  requestId?: string;
  /**
   * @remarks
   * The IP addresses in the IP whitelist, separated by commas.
   * 
   * @example
   * 127.0.0.1
   */
  securityIpList?: string;
  /**
   * @remarks
   * The status of the Supabase instance.
   * 
   * @example
   * running
   */
  status?: string;
  /**
   * @remarks
   * The size of the storage space. Unit: GB.
   * 
   * @example
   * 2
   */
  storageSize?: number;
  /**
   * @remarks
   * The storage type. Valid values:
   * - **cloud_essd_pl0**
   * - **cloud_essd_pl1**
   * - **cloud_essd_pl2**
   * - **cloud_essd_pl3**
   * 
   * @example
   * cloud_essd_pl0
   */
  storageType?: string;
  /**
   * @remarks
   * The vSwitch ID. This parameter is required if the VPC ID is specified.
   * 
   * @example
   * vsw-bp1cpq8mr64paltkb****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The VPC ID.
   * > - You can call the [DescribeRdsVpcs](https://help.aliyun.com/document_detail/208327.html) operation to query available VPC IDs.
   * > - This parameter is required.
   * 
   * @example
   * vpc-bp*******************
   */
  vpcId?: string;
  /**
   * @remarks
   * The zone ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/86912.html) operation to query available zone IDs.
   * 
   * @example
   * cn-hangzhou-i
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      appliedIdleTimeHours: 'AppliedIdleTimeHours',
      autoScale: 'AutoScale',
      createTime: 'CreateTime',
      DBSecurityIpList: 'DBSecurityIpList',
      dashboardPassword: 'DashboardPassword',
      dashboardUserName: 'DashboardUserName',
      diskPerformanceLevel: 'DiskPerformanceLevel',
      elasticMaxCu: 'ElasticMaxCu',
      elasticMinCu: 'ElasticMinCu',
      enableDynamicElastic: 'EnableDynamicElastic',
      enableHA: 'EnableHA',
      enableMultiTenant: 'EnableMultiTenant',
      engine: 'Engine',
      engineVersion: 'EngineVersion',
      eni: 'Eni',
      instanceVersion: 'InstanceVersion',
      lightweight: 'Lightweight',
      payType: 'PayType',
      privateConnectUrl: 'PrivateConnectUrl',
      projectDescription: 'ProjectDescription',
      projectId: 'ProjectId',
      projectName: 'ProjectName',
      projectSpec: 'ProjectSpec',
      publicConnectUrl: 'PublicConnectUrl',
      regionId: 'RegionId',
      requestId: 'RequestId',
      securityIpList: 'SecurityIpList',
      status: 'Status',
      storageSize: 'StorageSize',
      storageType: 'StorageType',
      vSwitchId: 'VSwitchId',
      vpcId: 'VpcId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appliedIdleTimeHours: 'string',
      autoScale: 'string',
      createTime: 'string',
      DBSecurityIpList: 'string',
      dashboardPassword: 'string',
      dashboardUserName: 'string',
      diskPerformanceLevel: 'string',
      elasticMaxCu: 'number',
      elasticMinCu: 'number',
      enableDynamicElastic: 'boolean',
      enableHA: 'boolean',
      enableMultiTenant: 'boolean',
      engine: 'string',
      engineVersion: 'string',
      eni: 'string',
      instanceVersion: 'string',
      lightweight: 'string',
      payType: 'string',
      privateConnectUrl: 'string',
      projectDescription: 'string',
      projectId: 'string',
      projectName: 'string',
      projectSpec: 'string',
      publicConnectUrl: 'string',
      regionId: 'string',
      requestId: 'string',
      securityIpList: 'string',
      status: 'string',
      storageSize: 'number',
      storageType: 'string',
      vSwitchId: 'string',
      vpcId: 'string',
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

