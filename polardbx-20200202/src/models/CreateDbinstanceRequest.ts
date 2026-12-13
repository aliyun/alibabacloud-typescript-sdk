// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDBInstanceRequestServerlessConfigurationRulesMetricExpressions extends $dara.Model {
  /**
   * @remarks
   * The name of the metric, such as cpu_usage.
   * 
   * @example
   * cpu_usage
   */
  metric?: string;
  /**
   * @remarks
   * The comparison operator for the metric.
   * 
   * @example
   * >
   */
  operator?: string;
  /**
   * @remarks
   * The threshold that triggers the metric. The CPU utilization is expressed as a percentage.
   * 
   * @example
   * 80
   */
  threshold?: number;
  static names(): { [key: string]: string } {
    return {
      metric: 'Metric',
      operator: 'Operator',
      threshold: 'Threshold',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metric: 'string',
      operator: 'string',
      threshold: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDBInstanceRequestServerlessConfigurationRules extends $dara.Model {
  /**
   * @remarks
   * The category of the elastic scaling rule. Valid values:
   * - enlarge: scale-out.
   * - shrink: scale-in.
   * 
   * @example
   * enlarge
   */
  category?: string;
  /**
   * @remarks
   * The list of metric expressions that trigger the rule.
   */
  metricExpressions?: CreateDBInstanceRequestServerlessConfigurationRulesMetricExpressions[];
  /**
   * @remarks
   * The rule number, which must be a positive integer.
   * 
   * @example
   * 1
   */
  ruleNum?: number;
  /**
   * @remarks
   * The silence period after the rule is triggered, in seconds.
   * 
   * @example
   * 10
   */
  silencePeriod?: number;
  /**
   * @remarks
   * The size of the calculation window for the rule.
   * 
   * @example
   * 3
   */
  window?: number;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      metricExpressions: 'MetricExpressions',
      ruleNum: 'RuleNum',
      silencePeriod: 'SilencePeriod',
      window: 'Window',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      metricExpressions: { 'type': 'array', 'itemType': CreateDBInstanceRequestServerlessConfigurationRulesMetricExpressions },
      ruleNum: 'number',
      silencePeriod: 'number',
      window: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.metricExpressions)) {
      $dara.Model.validateArray(this.metricExpressions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDBInstanceRequestServerlessConfiguration extends $dara.Model {
  /**
   * @remarks
   * The baseline PCU for the data node (DN). Valid values: 0.5 to 32, in increments of 0.5. The value is strictly verified by the backend. The agile mode only supports DN elastic scaling, and scale-to-zero is not available.
   * 
   * @example
   * 2
   */
  dnBaselinePcu?: number;
  /**
   * @remarks
   * The maximum PCU for the DN. Valid values: 0.5 to 32, in increments of 0.5. The value must be greater than DnBaselinePcu and is strictly verified by the backend.
   * 
   * @example
   * 4
   */
  dnMaxPcu?: number;
  /**
   * @remarks
   * The version of the elastic scaling rule template. This parameter must be provided together with a non-empty Rules list.
   * 
   * @example
   * standard-sensitive-v1
   */
  ruleTemplateVersion?: string;
  /**
   * @remarks
   * The list of elastic scaling rules. You must specify at least one valid rule.
   */
  rules?: CreateDBInstanceRequestServerlessConfigurationRules[];
  /**
   * @remarks
   * The Serverless mode. Currently, only SENSITIVE for the Standard Edition agile mode is supported.
   * 
   * @example
   * SENSITIVE
   */
  serverlessMode?: string;
  static names(): { [key: string]: string } {
    return {
      dnBaselinePcu: 'DnBaselinePcu',
      dnMaxPcu: 'DnMaxPcu',
      ruleTemplateVersion: 'RuleTemplateVersion',
      rules: 'Rules',
      serverlessMode: 'ServerlessMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dnBaselinePcu: 'number',
      dnMaxPcu: 'number',
      ruleTemplateVersion: 'string',
      rules: { 'type': 'array', 'itemType': CreateDBInstanceRequestServerlessConfigurationRules },
      serverlessMode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDBInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable auto-renewal. Default value: true. Valid values:
   * - **true**: Enables auto-renewal.
   * - **false**: Disables auto-renewal.
   * 
   * @example
   * true
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * The number of compute nodes.
   * 
   * @example
   * 2
   */
  CNNodeCount?: number;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can specify a unique value for each request.
   * 
   * @example
   * xxxxxx-xxx
   */
  clientToken?: string;
  /**
   * @remarks
   * The compute node class. This parameter is required when you create an Enterprise Edition instance and is not required for a Standard Edition instance.
   * 
   * Enterprise Edition local node specifications:
   * 
   * - **polarx.x4.medium.2e**: 2 vCPUs, 8 GB (general-purpose)
   * - **polarx.x4.large.2e**: 4 vCPUs, 16 GB (general-purpose)
   * - **polarx.x4.xlarge.2e**: 8 vCPUs, 32 GB (general-purpose)
   * - **polarx.x4.2xlarge.2e**: 16 vCPUs, 64 GB (general-purpose)
   * - **polarx.x8.large.2e**: 4 vCPUs, 32 GB (dedicated)
   * - **polarx.x2.large.2x**: 8 vCPUs, 16 GB (dedicated)
   * - **polarx.x4.xlarge.2x**: 8 vCPUs, 32 GB (dedicated)
   * - **polarx.x8.xlarge.2e**: 8 vCPUs, 64 GB (dedicated)
   * - **polarx.x8.2xlarge.2e**: 16 vCPUs, 128 GB (dedicated)
   * - **polarx.x4.4xlarge.2e**: 32 vCPUs, 128 GB (dedicated)
   * - **polarx.x8.4xlarge.2e**: 32 vCPUs, 256 GB (dedicated)
   * - **polarx.st.8xlarge.2e**: 60 vCPUs, 470 GB (dedicated)
   * - **polarx.st.12xlarge.2e**: 90 vCPUs, 720 GB (dedicated)
   * 
   * 
   * Enterprise Edition cloud node specifications:
   * - **polarx.x4.medium.c2e**: 2 vCPUs, 8 GB (general-purpose)
   * - **polarx.x4.large.c2e**: 4 vCPUs, 16 GB (general-purpose)
   * - **polarx.x4.xlarge.c2e**: 8 vCPUs, 32 GB (general-purpose)
   * - **polarx.x4.2xlarge.c2e**: 16 vCPUs, 64 GB (general-purpose)
   * - **polarx.x8.large.c2e**: 4 vCPUs, 32 GB (dedicated)
   * - **polarx.x2.large.c2x**: 8 vCPUs, 16 GB (dedicated)
   * - **polarx.x4.xlarge.c2x**: 8 vCPUs, 32 GB (dedicated)
   * - **polarx.x8.xlarge.c2e**: 8 vCPUs, 64 GB (dedicated)
   * - **polarx.x8.2xlarge.c2e**: 16 vCPUs, 128 GB (dedicated)
   * - **polarx.x4.4xlarge.c2e**: 32 vCPUs, 128 GB (dedicated)
   * - **polarx.x8.4xlarge.c2e**: 32 vCPUs, 256 GB (dedicated)
   * - **polarx.st.8xlarge.c2e**: 60 vCPUs, 470 GB (dedicated)
   * - **polarx.st.12xlarge.c2e**: 90 vCPUs, 720 GB (dedicated)
   * 
   * @example
   * polarx.x4.medium.2e
   */
  cnClass?: string;
  /**
   * @remarks
   * The CPU architecture type.
   * 
   * @example
   * x86
   */
  cpuType?: string;
  /**
   * @remarks
   * The node class for the Standard Edition. This parameter is required when you create a Standard Edition instance and is not required for an Enterprise Edition instance.
   * 
   * Standard Edition local disk specifications:
   * - **mysql.n8.small.25**: 1 vCPU, 8 GB (general-purpose)
   * - **mysql.n2.medium.25**: 2 vCPUs, 4 GB (general-purpose)
   * - **mysql.n4.medium.25**: 2 vCPUs, 8 GB (general-purpose)
   * - **mysql.n8.medium.25**: 2 vCPUs, 16 GB (general-purpose)
   * - **mysql.n2.large.25**: 4 vCPUs, 8 GB (general-purpose)
   * - **mysql.n4.large.25**: 4 vCPUs, 16 GB (general-purpose)
   * - **mysql.n8.large.25**: 4 vCPUs, 32 GB (general-purpose)
   * - **mysql.n2.xlarge.25**: 8 vCPUs, 16 GB (general-purpose)
   * - **mysql.n4.xlarge.25**: 8 vCPUs, 32 GB (general-purpose)
   * - **mysql.n8.xlarge.25**: 8 vCPUs, 64 GB (general-purpose)
   * - **mysql.n2.2xlarge.25**: 16 vCPUs, 32 GB (general-purpose)
   * - **mysql.n4.2xlarge.25**: 16 vCPUs, 64 GB (general-purpose)
   * - **mysql.n8.2xlarge.25**: 16 vCPUs, 128 GB (general-purpose)
   * - **mysql.x2.medium.25**: 2 vCPUs, 4 GB (dedicated)
   * - **mysql.x4.medium.25**: 2 vCPUs, 8 GB (dedicated)
   * - **mysql.x8.medium.25**: 2 vCPUs, 16 GB (dedicated)
   * - **mysql.x2.large.25**: 4 vCPUs, 8 GB (dedicated)
   * - **mysql.x4.large.25**: 4 vCPUs, 16 GB (dedicated)
   * - **mysql.x8.large.25**: 4 vCPUs, 32 GB (dedicated)
   * - **mysql.x2.xlarge.25**: 8 vCPUs, 16 GB (dedicated)
   * - **mysql.x4.xlarge.25**: 8 vCPUs, 32 GB (dedicated)
   * - **mysql.x8.xlarge.25**: 8 vCPUs, 64 GB (dedicated)
   * - **mysql.x2.2xlarge.25**: 16 vCPUs, 32 GB (dedicated)
   * - **mysql.x4.2xlarge.25**: 16 vCPUs, 64 GB (dedicated)
   * - **mysql.x8.2xlarge.25**: 16 vCPUs, 128 GB (dedicated)
   * - **mysql.x4.4xlarge.25**: 32 vCPUs, 128 GB (dedicated)
   * - **mysql.x8.4xlarge.25**: 32 vCPUs, 256 GB (dedicated)
   * - **mysql.x4.8xlarge.25**: 64 vCPUs, 256 GB (dedicated)
   * - **mysql.x8.8xlarge.25**: 64 vCPUs, 512 GB (dedicated)
   * - **mysql.st.12xlarge.25**: 90 vCPUs, 720 GB (dedicated)
   * 
   * Standard Edition cloud disk specifications:
   * - **polarx.mysql.n2.medium.c25**: 2 vCPUs, 4 GB (general-purpose)
   * - **polarx.mysql.n4.medium.c25**: 2 vCPUs, 8 GB (general-purpose)
   * - **polarx.mysql.n8.medium.c25**: 2 vCPUs, 16 GB (general-purpose)
   * - **polarx.mysql.n2.large.c25**: 4 vCPUs, 8 GB (general-purpose)
   * - **polarx.mysql.n4.large.c25**: 4 vCPUs, 16 GB (general-purpose)
   * - **polarx.mysql.n8.large.c25**: 4 vCPUs, 32 GB (general-purpose)
   * - **polarx.mysql.n2.xlarge.c25**: 8 vCPUs, 16 GB (general-purpose)
   * - **polarx.mysql.n4.xlarge.c25**: 8 vCPUs, 32 GB (general-purpose)
   * - **polarx.mysql.n8.xlarge.c25**: 8 vCPUs, 64 GB (general-purpose)
   * - **polarx.mysql.x2.medium.c25**: 2 vCPUs, 4 GB (dedicated)
   * - **polarx.mysql.x4.medium.c25**: 2 vCPUs, 8 GB (dedicated)
   * - **polarx.mysql.x8.medium.c25**: 2 vCPUs, 16 GB (dedicated)
   * - **polarx.mysql.x2.large.c25**: 4 vCPUs, 8 GB (dedicated)
   * - **polarx.mysql.x4.large.c25**: 4 vCPUs, 16 GB (dedicated)
   * - **polarx.mysql.x8.large.c25**: 4 vCPUs, 32 GB (dedicated)
   * - **polarx.mysql.x2.xlarge.c25**: 8 vCPUs, 16 GB (dedicated)
   * - **polarx.mysql.x4.xlarge.c25**: 8 vCPUs, 32 GB (dedicated)
   * - **polarx.mysql.x8.xlarge.c25**: 8 vCPUs, 64 GB (dedicated)
   * - **polarx.mysql.x2.2xlarge.c25**: 16 vCPUs, 32 GB (dedicated)
   * - **polarx.mysql.x4.2xlarge.c25**: 16 vCPUs, 64 GB (dedicated)
   * - **polarx.mysql.x8.2xlarge.c25**: 16 vCPUs, 128 GB (dedicated)
   * - **polarx.mysql.x2.4xlarge.c25**: 32 vCPUs, 64 GB (dedicated)
   * - **polarx.mysql.x4.4xlarge.c25**: 32 vCPUs, 128 GB (dedicated)
   * - **polarx.mysql.x8.4xlarge.c25**: 32 vCPUs, 256 GB (dedicated)
   * - **polarx.mysql.x2.8xlarge.c25**: 64 vCPUs, 128 GB (dedicated)
   * - **polarx.mysql.x4.8xlarge.c25**: 64 vCPUs, 256 GB (dedicated)
   * - **polarx.mysql.x8.8xlarge.c25**: 64 vCPUs, 512 GB (dedicated)
   * 
   * @example
   * polarx.x4.2xlarge.2d
   */
  DBNodeClass?: string;
  /**
   * @remarks
   * The number of nodes in the instance. Valid values:
   * - Standard Edition: 1.
   * - Enterprise Edition: A value greater than or equal to 2.
   * 
   * @example
   * 3
   */
  DBNodeCount?: number;
  /**
   * @remarks
   * The number of storage nodes.
   * 
   * @example
   * 2
   */
  DNNodeCount?: number;
  /**
   * @remarks
   * The description of the database.
   * 
   * @example
   * ods_api_apidata_mobilegame_pay_api_di
   */
  description?: string;
  /**
   * @remarks
   * The storage node class. This parameter is required when you create an Enterprise Edition instance and is not required for a Standard Edition instance.
   * 
   * Enterprise Edition local node specifications:
   * 
   * - **mysql.n2.medium.25**: 2 vCPUs, 4 GB (general-purpose)
   * - **mysql.n4.medium.25**: 2 vCPUs, 8 GB (general-purpose)
   * - **mysql.n2.large.25**: 4 vCPUs, 8 GB (general-purpose)
   * - **mysql.n4.large.25**: 4 vCPUs, 16 GB (general-purpose)
   * - **mysql.n4.xlarge.25**: 8 vCPUs, 32 GB (general-purpose)
   * - **mysql.n4.2xlarge.25**: 16 vCPUs, 64 GB (general-purpose)
   * - **mysql.x4.large.25**: 4 vCPUs, 16 GB (dedicated)
   * - **mysql.x8.large.25**: 4 vCPUs, 32 GB (dedicated)
   * - **mysql.x2.xlarge.25**: 8 vCPUs, 16 GB (dedicated)
   * - **mysql.x8.xlarge.25**: 8 vCPUs, 64 GB (dedicated)
   * - **mysql.x8.2xlarge.25**: 16 vCPUs, 128 GB (dedicated)
   * - **mysql.x4.4xlarge.25**: 32 vCPUs, 128 GB (dedicated)
   * - **mysql.x8.4xlarge.25**: 32 vCPUs, 256 GB (dedicated)
   * - **mysql.st.8xlarge.25**: 60 vCPUs, 470 GB (dedicated)
   * - **mysql.st.12xlarge.25**: 90 vCPUs, 720 GB (dedicated)
   * - **mysql.x8.45xlarge.25**: 180 vCPUs, 1440 GB (dedicated)
   * - **mysql.x8.60xlarge.25**: 240 vCPUs, 1920 GB (dedicated)
   * 
   * 
   * Enterprise Edition cloud node specifications:
   * 
   * - **polarx.mysql.n2.medium.c25**: 2 vCPUs, 4 GB (general-purpose)
   * - **polarx.mysql.n4.medium.c25**: 2 vCPUs, 8 GB (general-purpose)
   * - **polarx.mysql.n2.large.c25**: 4 vCPUs, 8 GB (general-purpose)
   * - **polarx.mysql.n4.large.c25**: 4 vCPUs, 16 GB (general-purpose)
   * - **polarx.mysql.n4.xlarge.c25**: 8 vCPUs, 32 GB (general-purpose)
   * - **polarx.mysql.n4.2xlarge.c25**: 16 vCPUs, 64 GB (general-purpose)
   * - **polarx.mysql.x4.large.c25**: 4 vCPUs, 16 GB (dedicated)
   * - **polarx.mysql.x8.large.c25**: 4 vCPUs, 32 GB (dedicated)
   * - **polarx.mysql.x2.xlarge.c25**: 8 vCPUs, 16 GB (dedicated)
   * - **polarx.mysql.x8.xlarge.c25**: 8 vCPUs, 64 GB (dedicated)
   * - **polarx.mysql.x8.2xlarge.c25**: 16 vCPUs, 128 GB (dedicated)
   * - **polarx.mysql.x4.4xlarge.c25**: 32 vCPUs, 128 GB (dedicated)
   * - **polarx.mysql.x8.4xlarge.c25**: 32 vCPUs, 256 GB (dedicated)
   * - **polarx.mysql.st.8xlarge.c25**: 60 vCPUs, 470 GB (dedicated)
   * - **polarx.mysql.st.12xlarge.c25**: 90 vCPUs, 720 GB (dedicated)
   * - **polarx.mysql.x8.45xlarge.c25**: 180 vCPUs, 1440 GB (dedicated)
   * - **polarx.mysql.x8.60xlarge.c25**: 240 vCPUs, 1920 GB (dedicated)
   * 
   * @example
   * mysql.n4.medium.25
   */
  dnClass?: string;
  /**
   * @remarks
   * The disk space size of the storage node.
   * 
   * @example
   * 1500
   */
  dnStorageSpace?: string;
  /**
   * @remarks
   * The MySQL DPI engine version. Valid values: 5.7 and 8.0.
   * 
   * This parameter is required.
   * 
   * @example
   * 5.7
   */
  engineVersion?: string;
  /**
   * @remarks
   * The extra parameters.
   * 
   * @example
   * {}
   */
  extraParams?: { [key: string]: string };
  /**
   * @remarks
   * Specifies whether the created instance is a column store read-only instance.
   * 
   * @example
   * true
   */
  isColumnarReadDBInstance?: boolean;
  /**
   * @remarks
   * Specifies whether the instance is a read-only instance. Valid values:
   * - **true**: The instance is a read-only instance.
   * - **false**: The instance is not a read-only instance.
   * 
   * @example
   * false
   */
  isReadDBInstance?: boolean;
  /**
   * @remarks
   * The network type. Only VPC is supported.
   * 
   * @example
   * vpc
   */
  networkType?: string;
  /**
   * @remarks
   * The minor version number. This parameter is generally not required.
   * 
   * @example
   * polardb-2.4.0_standard_xcluster8.4.20-20260331
   */
  originMinorVersion?: string;
  /**
   * @remarks
   * The billing method of the instance. Valid values:
   * - **PREPAY**: Subscription.
   * - **POSTPAY**: Pay-as-you-go.
   * 
   * This parameter is required.
   * 
   * @example
   * PREPAY
   */
  payType?: string;
  /**
   * @remarks
   * The billing cycle. For subscription instances, valid values are Year and Month. For pay-as-you-go instances, the default value is Hour.
   * 
   * @example
   * Month
   */
  period?: string;
  /**
   * @remarks
   * The name of the primary instance. This parameter is required if the instance is a read-only instance.
   * 
   * @example
   * pxc-*********
   */
  primaryDBInstanceName?: string;
  /**
   * @remarks
   * The primary zone.
   * 
   * @example
   * cn-shenzhen-e
   */
  primaryZone?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group ID. This parameter can be left empty and is currently not supported.
   * 
   * @example
   * null
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The secondary zone.
   * 
   * @example
   * cn-shenzhen-a
   */
  secondaryZone?: string;
  /**
   * @remarks
   * The edition of the instance. Valid values:
   * - enterprise: Enterprise Edition.
   * - standard: Standard Edition.
   * 
   * @example
   * enterprise
   */
  series?: string;
  /**
   * @remarks
   * The Serverless configuration. This parameter is required when PayType is set to Serverless. Only the Standard Edition with agile DN Serverless is supported. The CN PCU field is not supported. The classCode uses 1 PCU as the resource unit. DnBaselinePcu is configured independently, and the initial resources are calculated by multiplying the unit resources by DnBaselinePcu. The valid range for users is 0.5 to 32 PCUs. The scale-to-zero feature is not available.
   * 
   * @example
   * {"ServerlessMode":"SENSITIVE","DnBaselinePcu":2,"DnMaxPcu":4,"RuleTemplateVersion":"standard-sensitive-v1","Rules":[{"category":"enlarge","rule_num":1,"window":3,"silence_period":10,"metric_expressions":[{"metric":"cpu_usage","operator":">","threshold":80}]}]}
   */
  serverlessConfiguration?: CreateDBInstanceRequestServerlessConfiguration;
  /**
   * @remarks
   * The specification category. Valid values: general, exclusive, col_general, and col_exclusive. This parameter is required when SpecificationComplete is set to true.
   * 
   * @example
   * general
   */
  specCategory?: string;
  /**
   * @remarks
   * Specifies whether to enable the complete specification selection mode. If this parameter is set to true, the backend uses the SpecCategory and all specification parameters provided by the caller, and no longer performs server-side specification inference.
   */
  specificationComplete?: boolean;
  /**
   * @remarks
   * The storage type. Valid values:
   * - custom_local_ssd: Local disk.
   * - cloud_auto: Cloud disk.
   * 
   * @example
   * cloud_auto
   */
  storageType?: string;
  /**
   * @remarks
   * The tertiary active zone in a Three-zone deployment.
   * 
   * @example
   * cn-shenzhen-e
   */
  tertiaryZone?: string;
  /**
   * @remarks
   * The topology type. Valid values:
   * - **3azones**: Three-zone deployment (three active zones).
   * - **1azone**: Single-zone deployment (one active zone).
   * 
   * This parameter is required.
   * 
   * @example
   * 3azones
   */
  topologyType?: string;
  /**
   * @remarks
   * The subscription duration when the billing method is subscription. You can specify a duration in months or years.
   * 
   * > If Period is set to Year, valid values are 1, 2, and 3.
   * 
   * @example
   * 1
   */
  usedTime?: number;
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-*****
   */
  VPCId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-*********
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The zone ID of the instance.
   * 
   * @example
   * cn-hangzhou-a
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      autoRenew: 'AutoRenew',
      CNNodeCount: 'CNNodeCount',
      clientToken: 'ClientToken',
      cnClass: 'CnClass',
      cpuType: 'CpuType',
      DBNodeClass: 'DBNodeClass',
      DBNodeCount: 'DBNodeCount',
      DNNodeCount: 'DNNodeCount',
      description: 'Description',
      dnClass: 'DnClass',
      dnStorageSpace: 'DnStorageSpace',
      engineVersion: 'EngineVersion',
      extraParams: 'ExtraParams',
      isColumnarReadDBInstance: 'IsColumnarReadDBInstance',
      isReadDBInstance: 'IsReadDBInstance',
      networkType: 'NetworkType',
      originMinorVersion: 'OriginMinorVersion',
      payType: 'PayType',
      period: 'Period',
      primaryDBInstanceName: 'PrimaryDBInstanceName',
      primaryZone: 'PrimaryZone',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      secondaryZone: 'SecondaryZone',
      series: 'Series',
      serverlessConfiguration: 'ServerlessConfiguration',
      specCategory: 'SpecCategory',
      specificationComplete: 'SpecificationComplete',
      storageType: 'StorageType',
      tertiaryZone: 'TertiaryZone',
      topologyType: 'TopologyType',
      usedTime: 'UsedTime',
      VPCId: 'VPCId',
      vSwitchId: 'VSwitchId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenew: 'boolean',
      CNNodeCount: 'number',
      clientToken: 'string',
      cnClass: 'string',
      cpuType: 'string',
      DBNodeClass: 'string',
      DBNodeCount: 'number',
      DNNodeCount: 'number',
      description: 'string',
      dnClass: 'string',
      dnStorageSpace: 'string',
      engineVersion: 'string',
      extraParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      isColumnarReadDBInstance: 'boolean',
      isReadDBInstance: 'boolean',
      networkType: 'string',
      originMinorVersion: 'string',
      payType: 'string',
      period: 'string',
      primaryDBInstanceName: 'string',
      primaryZone: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      secondaryZone: 'string',
      series: 'string',
      serverlessConfiguration: CreateDBInstanceRequestServerlessConfiguration,
      specCategory: 'string',
      specificationComplete: 'boolean',
      storageType: 'string',
      tertiaryZone: 'string',
      topologyType: 'string',
      usedTime: 'number',
      VPCId: 'string',
      vSwitchId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(this.extraParams) {
      $dara.Model.validateMap(this.extraParams);
    }
    if(this.serverlessConfiguration && typeof (this.serverlessConfiguration as any).validate === 'function') {
      (this.serverlessConfiguration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

