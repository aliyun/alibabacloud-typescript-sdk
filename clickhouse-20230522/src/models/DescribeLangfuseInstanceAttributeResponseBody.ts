// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeLangfuseInstanceAttributeResponseBodyDataMultiZones extends $dara.Model {
  /**
   * @remarks
   * The vSwitch ID.
   */
  vSwitchIds?: string[];
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      vSwitchIds: 'VSwitchIds',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vSwitchIds: { 'type': 'array', 'itemType': 'string' },
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.vSwitchIds)) {
      $dara.Model.validateArray(this.vSwitchIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeLangfuseInstanceAttributeResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The name of the associated AI gateway instance. The format is cgw- followed by 16 hexadecimal characters. If no AI gateway is associated, an empty value is returned.
   * 
   * @example
   * cgw-3f7a1c9e2b4d6058
   */
  aiGatewayInstanceName?: string;
  /**
   * @remarks
   * The billing method.
   * 
   * @example
   * POSTPAY
   */
  chargeType?: string;
  /**
   * @remarks
   * The name of the ApsaraDB for ClickHouse database used by Langfuse.
   * 
   * @example
   * langfuse
   */
  clickhouseDatabase?: string;
  /**
   * @remarks
   * The ID of the ApsaraDB for ClickHouse instance used by the Langfuse instance.
   * 
   * @example
   * cc-abcd1234
   */
  clickhouseInstanceId?: string;
  /**
   * @remarks
   * The type of the ApsaraDB for ClickHouse instance used by Langfuse, such as Enterprise Edition or Community Edition.
   * 
   * @example
   * enterprise
   */
  clickhouseInstanceType?: string;
  /**
   * @remarks
   * The creation time of the cluster. Format: yyyy-MM-ddTHH:mm:ssZ.
   * 
   * @example
   * 2023-09-14T08:14:48Z
   */
  createTime?: string;
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * cc-bp100p4q1g9z3****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The zone deployment status of the cluster. Valid values:
   * 
   * - single_az: The server is deployed to the primary zone specified by ZoneId.
   * - multi_az: The server is deployed to multiple zones specified by MultiZones.
   * 
   * The keeper is always deployed to multiple zones specified by MultiZones.
   * 
   * @example
   * single_az
   */
  deploySchema?: string;
  /**
   * @remarks
   * The cluster description.
   * 
   * @example
   * Cluster test
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether registration through the Langfuse UI is disabled. Valid values:
   * - true: Registration is disabled.
   * - false: Registration is allowed.
   * If this parameter is not specified, false is returned.
   */
  disableSignup?: boolean;
  /**
   * @remarks
   * Specifies whether logon with a username and password is disabled. Valid values:
   * - true: Logon with a username and password is disabled.
   * - false: Logon with a username and password is allowed.
   * If this parameter is not specified, false is returned. After logon with a username and password is disabled, users can only log on through SSO.
   */
  disableUsernamePassword?: boolean;
  /**
   * @remarks
   * The engine type.
   * 
   * @example
   * clickhouse
   */
  engine?: string;
  /**
   * @remarks
   * The DPI engine version.
   * 
   * @example
   * 23.8
   */
  engineVersion?: string;
  /**
   * @remarks
   * The expiration time of the cluster. Format: yyyy-MM-ddTHH:mm:ssZ.
   * > For pay-as-you-go clusters, no expiration time is available and an empty value is returned.
   * 
   * @example
   * 2024-04-17T08:14:48Z
   */
  expireTime?: string;
  /**
   * @remarks
   * The instance class. Valid values:
   * 
   * - enterprise: Enterprise Edition.
   * 
   * @example
   * enterprise
   */
  instanceClass?: string;
  /**
   * @remarks
   * The latest minor engine version.
   * 
   * @example
   * 23.8.1.41495_6
   */
  latestEngineMinorVersion?: string;
  /**
   * @remarks
   * The lock mode of the cluster.
   * 
   * @example
   * 0
   */
  lockMode?: string;
  /**
   * @remarks
   * The reason why the cluster is locked.
   * 
   * @example
   * nolock
   */
  lockReason?: string;
  /**
   * @remarks
   * The type of the logon access endpoint, which determines whether the public endpoint or the VPC internal endpoint is used as the base URL for SSO callbacks. Valid values:
   * - public: The public endpoint.
   * - vpc: The VPC internal endpoint.
   * If this parameter is not specified, public is returned.
   * 
   * @example
   * public
   */
  loginEndpointType?: string;
  /**
   * @remarks
   * The end time of the maintenance window.
   * 
   * @example
   * 12:00Z
   */
  maintainEndTime?: string;
  /**
   * @remarks
   * The start time of the maintenance window.
   * 
   * @example
   * 11:00Z
   */
  maintainStartTime?: string;
  /**
   * @remarks
   * The multi-zone information.
   */
  multiZones?: DescribeLangfuseInstanceAttributeResponseBodyDataMultiZones[];
  /**
   * @remarks
   * The number of nodes.
   * 
   * @example
   * 2
   */
  nodeCount?: number;
  /**
   * @remarks
   * The region ID.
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
   * rg-acfmzygvt54****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The instance status.
   * 
   * @example
   * ACTIVATION
   */
  status?: string;
  /**
   * @remarks
   * The scheduled switchover time for the upgrade last requested by calling UpgradeLangfuseMinorVersion. Format: yyyy-MM-ddTHH:mm:ssZ (UTC). If no upgrade is scheduled, an empty value is returned.
   * 
   * @example
   * 2026-05-10T05:00:00Z
   */
  upgradeSwitchTime?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-uf67ij56zm9x4uc6hmilg
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC).
   * 
   * @example
   * vpc-wz9duj8xd6r1gzhsg*****
   */
  vpcId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      aiGatewayInstanceName: 'AiGatewayInstanceName',
      chargeType: 'ChargeType',
      clickhouseDatabase: 'ClickhouseDatabase',
      clickhouseInstanceId: 'ClickhouseInstanceId',
      clickhouseInstanceType: 'ClickhouseInstanceType',
      createTime: 'CreateTime',
      DBInstanceId: 'DBInstanceId',
      deploySchema: 'DeploySchema',
      description: 'Description',
      disableSignup: 'DisableSignup',
      disableUsernamePassword: 'DisableUsernamePassword',
      engine: 'Engine',
      engineVersion: 'EngineVersion',
      expireTime: 'ExpireTime',
      instanceClass: 'InstanceClass',
      latestEngineMinorVersion: 'LatestEngineMinorVersion',
      lockMode: 'LockMode',
      lockReason: 'LockReason',
      loginEndpointType: 'LoginEndpointType',
      maintainEndTime: 'MaintainEndTime',
      maintainStartTime: 'MaintainStartTime',
      multiZones: 'MultiZones',
      nodeCount: 'NodeCount',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      status: 'Status',
      upgradeSwitchTime: 'UpgradeSwitchTime',
      vSwitchId: 'VSwitchId',
      vpcId: 'VpcId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aiGatewayInstanceName: 'string',
      chargeType: 'string',
      clickhouseDatabase: 'string',
      clickhouseInstanceId: 'string',
      clickhouseInstanceType: 'string',
      createTime: 'string',
      DBInstanceId: 'string',
      deploySchema: 'string',
      description: 'string',
      disableSignup: 'boolean',
      disableUsernamePassword: 'boolean',
      engine: 'string',
      engineVersion: 'string',
      expireTime: 'string',
      instanceClass: 'string',
      latestEngineMinorVersion: 'string',
      lockMode: 'string',
      lockReason: 'string',
      loginEndpointType: 'string',
      maintainEndTime: 'string',
      maintainStartTime: 'string',
      multiZones: { 'type': 'array', 'itemType': DescribeLangfuseInstanceAttributeResponseBodyDataMultiZones },
      nodeCount: 'number',
      regionId: 'string',
      resourceGroupId: 'string',
      status: 'string',
      upgradeSwitchTime: 'string',
      vSwitchId: 'string',
      vpcId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.multiZones)) {
      $dara.Model.validateArray(this.multiZones);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeLangfuseInstanceAttributeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: DescribeLangfuseInstanceAttributeResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 2FED790E-FB61-4721-8C1C-07C627FA5A19
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DescribeLangfuseInstanceAttributeResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

