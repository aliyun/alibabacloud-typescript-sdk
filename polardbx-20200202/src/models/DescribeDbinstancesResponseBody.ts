// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDBInstancesResponseBodyDBInstancesNodes extends $dara.Model {
  /**
   * @remarks
   * The instance specifications.
   * 
   * @example
   * polarx.x4.large.2e
   */
  classCode?: string;
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * pxi-zd89wrzqh******
   */
  id?: string;
  /**
   * @remarks
   * The node name.
   * 
   * @example
   * pxc-bjryuycxlckxxxx-cn
   * 
   * **if can be null:**
   * true
   */
  name?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou-g-aliyun
   */
  regionId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-g
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      classCode: 'ClassCode',
      id: 'Id',
      name: 'Name',
      regionId: 'RegionId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      classCode: 'string',
      id: 'string',
      name: 'string',
      regionId: 'string',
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

export class DescribeDBInstancesResponseBodyDBInstancesServerlessSummary extends $dara.Model {
  /**
   * @remarks
   * The Serverless configuration version number. It increments after a configuration change.
   * 
   * @example
   * 1
   */
  configVersion?: number;
  /**
   * @remarks
   * The time when the current PCU was observed, in UTC format.
   * 
   * @example
   * 2026-12-10T00:00:00Z
   */
  currentObservedAt?: string;
  /**
   * @remarks
   * The most recently observed effective PCU for the DN.
   * 
   * @example
   * 2
   */
  currentPcu?: number;
  /**
   * @remarks
   * The baseline PCU for the DN. Valid values: 0 to 32, in increments of 0.5.
   * 
   * @example
   * 2
   */
  dnBaselinePcu?: number;
  /**
   * @remarks
   * The maximum PCU for the DN. Valid values: 0.5 to 32. The value must be greater than the baseline PCU.
   * 
   * @example
   * 4
   */
  dnMaxPcu?: number;
  /**
   * @remarks
   * The Serverless mode. Currently, only the sensitive mode for the Standard Edition is supported.
   * 
   * @example
   * SENSITIVE
   */
  serverlessMode?: string;
  /**
   * @remarks
   * The Serverless commercial type. The value for the sensitive mode is sensitive.
   * 
   * @example
   * sensitive
   */
  serverlessType?: string;
  /**
   * @remarks
   * The current status of the Serverless operation or configuration.
   * 
   * @example
   * ACTIVE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      configVersion: 'ConfigVersion',
      currentObservedAt: 'CurrentObservedAt',
      currentPcu: 'CurrentPcu',
      dnBaselinePcu: 'DnBaselinePcu',
      dnMaxPcu: 'DnMaxPcu',
      serverlessMode: 'ServerlessMode',
      serverlessType: 'ServerlessType',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configVersion: 'number',
      currentObservedAt: 'string',
      currentPcu: 'number',
      dnBaselinePcu: 'number',
      dnMaxPcu: 'number',
      serverlessMode: 'string',
      serverlessType: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDBInstancesResponseBodyDBInstancesTagSet extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * key1
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * value1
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

export class DescribeDBInstancesResponseBodyDBInstances extends $dara.Model {
  /**
   * @remarks
   * The name of the CDC node.
   * 
   * @example
   * pxc-c-dmlgit****
   */
  cdcInstanceName?: string;
  /**
   * @remarks
   * The CN node specifications. Valid values:
   * 
   * - **polarx.x4.medium.2e**: 2 cores, 8 GB.
   * - **polarx.x4.large.2e**: 4 cores, 16 GB.
   * - **polarx.x8.large.2e**: 4 cores, 32 GB.
   * - **polarx.x4.xlarge.2e**: 8 cores, 32 GB.
   * - **polarx.x8.xlarge.2e**: 8 cores, 64 GB.
   * - **polarx.x4.2xlarge.2e**: 16 cores, 64 GB.
   * - **polarx.x8.2xlarge.2e**: 16 cores, 128 GB.
   * - **polarx.x4.4xlarge.2e**: 32 cores, 128 GB.
   * - **polarx.x8.4xlarge.2e**: 32 cores, 256 GB.
   * - **polarx.st.8xlarge.2e**: 60 cores, 470 GB.
   * - **polarx.st.12xlarge.2e**: 90 cores, 720 GB.
   * 
   * @example
   * polarx.x4.large.2e
   */
  cnNodeClassCode?: string;
  /**
   * @remarks
   * The number of CN nodes.
   * 
   * @example
   * 2
   */
  cnNodeCount?: number;
  /**
   * @remarks
   * The name of the column store engine instance.
   * 
   * @example
   * pxc-columnar-demo****
   */
  columnarInstanceName?: string;
  /**
   * @remarks
   * The information about the column store read-only instance.
   */
  columnarReadDBInstances?: string[];
  /**
   * @remarks
   * The commodity code.
   * 
   * @example
   * drds_polarxpre_public_cn
   */
  commodityCode?: string;
  /**
   * @remarks
   * Indicates whether the multi-flow log service is included. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  containBinlogX?: boolean;
  /**
   * @remarks
   * The CPU architecture.
   * 
   * @example
   * x86
   */
  cpuType?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2021-11-01T03:49:50.000+0000
   */
  createTime?: string;
  /**
   * @remarks
   * The name of the database instance.
   * 
   * @example
   * pxc-xxxxx
   */
  DBInstanceName?: string;
  /**
   * @remarks
   * The database type.
   * 
   * @example
   * polarx
   */
  DBType?: string;
  /**
   * @remarks
   * The database version.
   * 
   * @example
   * 5.7
   */
  DBVersion?: string;
  /**
   * @remarks
   * The description of the instance.
   * 
   * @example
   * Test
   */
  description?: string;
  /**
   * @remarks
   * The DN node specifications. Valid values:
   * 
   * - **mysql.n2.medium.25**: 2 cores, 4 GB.
   * - **mysql.n4.medium.25**: 2 cores, 8 GB.
   * - **mysql.x8.medium.25**: 2 cores, 16 GB.
   * - **mysql.n2.large.25**: 4 cores, 8 GB.
   * - **mysql.n4.large.25**: 4 cores, 16 GB.
   * - **mysql.x8.large.25**: 4 cores, 32 GB.
   * - **mysql.n2.xlarge.25**: 8 cores, 16 GB.
   * - **mysql.n4.xlarge.25**: 8 cores, 32 GB.
   * - **mysql.x8.xlarge.25**: 8 cores, 64 GB.
   * - **mysql.n4.2xlarge.25**: 16 cores, 64 GB.
   * - **mysql.x8.2xlarge.25**: 16 cores, 128 GB.
   * - **mysql.x4.4xlarge.25**: 32 cores, 128 GB.
   * - **mysql.x8.4xlarge.25**: 32 cores, 256 GB.
   * - **mysql.st.8xlarge.25**: 60 cores, 470 GB.
   * - **mysql.st.12xlarge.25**: 90 cores, 720 GB.
   * 
   * @example
   * mysql.n4.medium.25
   */
  dnNodeClassCode?: string;
  /**
   * @remarks
   * The number of DN nodes.
   * 
   * @example
   * 2
   */
  dnNodeCount?: number;
  /**
   * @remarks
   * The database engine.
   * 
   * @example
   * polarx
   */
  engine?: string;
  /**
   * @remarks
   * The DPI engine version.
   * 
   * @example
   * 8.0
   */
  engineVersion?: string;
  /**
   * @remarks
   * The expiration time.
   * 
   * @example
   * 2021-12-01T16:00:00.000+0000
   */
  expireTime?: string;
  /**
   * @remarks
   * Indicates whether the instance has expired.
   * 
   * @example
   * false
   */
  expired?: boolean;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * pxc-hzr2yeov******
   */
  id?: string;
  /**
   * @remarks
   * Indicates whether the instance is locked.
   * 
   * @example
   * Unlock
   */
  lockMode?: string;
  /**
   * @remarks
   * The reason why the instance is locked.
   * 
   * @example
   * Overdue payments
   */
  lockReason?: string;
  /**
   * @remarks
   * The current Milvus version.
   * 
   * @example
   * polarx-kernel_5.4.12-16349923_xcluster-20210926
   */
  minorVersion?: string;
  /**
   * @remarks
   * The network type.
   * 
   * @example
   * VPC
   */
  network?: string;
  /**
   * @remarks
   * The node specifications.
   * 
   * @example
   * polarx.x4.large.2e
   */
  nodeClass?: string;
  /**
   * @remarks
   * The number of nodes.
   * 
   * @example
   * 5
   */
  nodeCount?: number;
  /**
   * @remarks
   * The list of nodes.
   */
  nodes?: DescribeDBInstancesResponseBodyDBInstancesNodes[];
  /**
   * @remarks
   * The billing method of the instance. Valid values:
   * 
   * - **Postpaid**: Pay-as-you-go.
   * - **Prepaid**: Subscription.
   * 
   * @example
   * Prepaid
   */
  payType?: string;
  /**
   * @remarks
   * The primary instance ID.
   * 
   * @example
   * pxc-hzrof9vitxxx
   */
  primaryInstanceId?: string;
  /**
   * @remarks
   * The primary zone.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou-j
   */
  primaryZone?: string;
  /**
   * @remarks
   * The list of read-only instances.
   */
  readDBInstances?: string[];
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
   * rg-xxxxxx
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The secondary zone.
   * 
   * @example
   * cn-hangzhou-l
   */
  secondaryZone?: string;
  /**
   * @remarks
   * The instance edition. Valid values:
   * 
   * - **enterprise**: Enterprise Edition
   * - **standard**: Standard Edition
   * 
   * @example
   * enterprise
   */
  series?: string;
  /**
   * @remarks
   * The Serverless configuration and current resource summary. This field is not returned for instances with defined specifications.
   */
  serverlessSummary?: DescribeDBInstancesResponseBodyDBInstancesServerlessSummary;
  /**
   * @remarks
   * The instance status. For more information, see the following description.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The storage type.
   * 
   * @example
   * custom_local_ssd | cloud_auto
   */
  storageType?: string;
  /**
   * @remarks
   * The used storage capacity.
   * 
   * @example
   * 40658534400
   */
  storageUsed?: number;
  /**
   * @remarks
   * Indicates whether the current instance supports multi-stream. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  supportBinlogX?: boolean;
  /**
   * @remarks
   * The tag set.
   */
  tagSet?: DescribeDBInstancesResponseBodyDBInstancesTagSet[];
  /**
   * @remarks
   * The tertiary zone in a Three-zone deployment when the instance is active.
   * 
   * @example
   * cn-hangzhou-k
   */
  tertiaryZone?: string;
  /**
   * @remarks
   * The topology type. Valid values:
   * 
   * - **3azones**: Three-zone deployment.
   * - **1azone**: Single-zone deployment.
   * 
   * This parameter is required.
   * 
   * @example
   * 3azones
   */
  topologyType?: string;
  /**
   * @remarks
   * The instance type. Valid values:
   * 
   * - **ReadWrite**: Primary instance.
   * - **ReadOnly**: Read-only instance.
   * 
   * @example
   * ReadWrite
   */
  type?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC).
   * 
   * @example
   * VPCID
   */
  VPCId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-g
   */
  zoneId?: string;
  /**
   * @remarks
   * The GDN role.
   * 
   * @example
   * master | standby
   */
  gdnRole?: string;
  /**
   * @remarks
   * Indicates whether the instance belongs to a global database network (GDN).
   * 
   * @example
   * false
   */
  isInGdn?: boolean;
  static names(): { [key: string]: string } {
    return {
      cdcInstanceName: 'CdcInstanceName',
      cnNodeClassCode: 'CnNodeClassCode',
      cnNodeCount: 'CnNodeCount',
      columnarInstanceName: 'ColumnarInstanceName',
      columnarReadDBInstances: 'ColumnarReadDBInstances',
      commodityCode: 'CommodityCode',
      containBinlogX: 'ContainBinlogX',
      cpuType: 'CpuType',
      createTime: 'CreateTime',
      DBInstanceName: 'DBInstanceName',
      DBType: 'DBType',
      DBVersion: 'DBVersion',
      description: 'Description',
      dnNodeClassCode: 'DnNodeClassCode',
      dnNodeCount: 'DnNodeCount',
      engine: 'Engine',
      engineVersion: 'EngineVersion',
      expireTime: 'ExpireTime',
      expired: 'Expired',
      id: 'Id',
      lockMode: 'LockMode',
      lockReason: 'LockReason',
      minorVersion: 'MinorVersion',
      network: 'Network',
      nodeClass: 'NodeClass',
      nodeCount: 'NodeCount',
      nodes: 'Nodes',
      payType: 'PayType',
      primaryInstanceId: 'PrimaryInstanceId',
      primaryZone: 'PrimaryZone',
      readDBInstances: 'ReadDBInstances',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      secondaryZone: 'SecondaryZone',
      series: 'Series',
      serverlessSummary: 'ServerlessSummary',
      status: 'Status',
      storageType: 'StorageType',
      storageUsed: 'StorageUsed',
      supportBinlogX: 'SupportBinlogX',
      tagSet: 'TagSet',
      tertiaryZone: 'TertiaryZone',
      topologyType: 'TopologyType',
      type: 'Type',
      VPCId: 'VPCId',
      zoneId: 'ZoneId',
      gdnRole: 'gdnRole',
      isInGdn: 'isInGdn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cdcInstanceName: 'string',
      cnNodeClassCode: 'string',
      cnNodeCount: 'number',
      columnarInstanceName: 'string',
      columnarReadDBInstances: { 'type': 'array', 'itemType': 'string' },
      commodityCode: 'string',
      containBinlogX: 'boolean',
      cpuType: 'string',
      createTime: 'string',
      DBInstanceName: 'string',
      DBType: 'string',
      DBVersion: 'string',
      description: 'string',
      dnNodeClassCode: 'string',
      dnNodeCount: 'number',
      engine: 'string',
      engineVersion: 'string',
      expireTime: 'string',
      expired: 'boolean',
      id: 'string',
      lockMode: 'string',
      lockReason: 'string',
      minorVersion: 'string',
      network: 'string',
      nodeClass: 'string',
      nodeCount: 'number',
      nodes: { 'type': 'array', 'itemType': DescribeDBInstancesResponseBodyDBInstancesNodes },
      payType: 'string',
      primaryInstanceId: 'string',
      primaryZone: 'string',
      readDBInstances: { 'type': 'array', 'itemType': 'string' },
      regionId: 'string',
      resourceGroupId: 'string',
      secondaryZone: 'string',
      series: 'string',
      serverlessSummary: DescribeDBInstancesResponseBodyDBInstancesServerlessSummary,
      status: 'string',
      storageType: 'string',
      storageUsed: 'number',
      supportBinlogX: 'boolean',
      tagSet: { 'type': 'array', 'itemType': DescribeDBInstancesResponseBodyDBInstancesTagSet },
      tertiaryZone: 'string',
      topologyType: 'string',
      type: 'string',
      VPCId: 'string',
      zoneId: 'string',
      gdnRole: 'string',
      isInGdn: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.columnarReadDBInstances)) {
      $dara.Model.validateArray(this.columnarReadDBInstances);
    }
    if(Array.isArray(this.nodes)) {
      $dara.Model.validateArray(this.nodes);
    }
    if(Array.isArray(this.readDBInstances)) {
      $dara.Model.validateArray(this.readDBInstances);
    }
    if(this.serverlessSummary && typeof (this.serverlessSummary as any).validate === 'function') {
      (this.serverlessSummary as any).validate();
    }
    if(Array.isArray(this.tagSet)) {
      $dara.Model.validateArray(this.tagSet);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDBInstancesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of instances.
   */
  DBInstances?: DescribeDBInstancesResponseBodyDBInstances[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * C458B1E8-1683-3645-B154-6BA32080EEA
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 30
   */
  totalNumber?: number;
  static names(): { [key: string]: string } {
    return {
      DBInstances: 'DBInstances',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalNumber: 'TotalNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstances: { 'type': 'array', 'itemType': DescribeDBInstancesResponseBodyDBInstances },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalNumber: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.DBInstances)) {
      $dara.Model.validateArray(this.DBInstances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

