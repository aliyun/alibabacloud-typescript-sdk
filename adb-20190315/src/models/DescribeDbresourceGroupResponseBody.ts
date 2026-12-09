// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDBResourceGroupResponseBodyGroupsInfo extends $dara.Model {
  /**
   * @remarks
   * The resource group mode. Valid values:
   * 
   * - **Disable** (default): standard mode
   * - **AutoScale**: auto scaling mode
   * 
   * @example
   * AutoScale
   */
  clusterMode?: string;
  /**
   * @remarks
   * The resource specifications of a single cluster, in ACUs.
   * 
   * @example
   * 16ACU
   */
  clusterSizeResource?: string;
  /**
   * @remarks
   * The endpoint of the resource group.
   * 
   * > This parameter is returned only when Engine is set to SparkWarehouse.
   * 
   * @example
   * amv-bp1nw64y******.ads.aliyuncs.com
   */
  connectionString?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2022-10-09 16:57:35.241
   */
  createTime?: string;
  /**
   * @remarks
   * The minimum elastic computing resources, in ACUs.
   * 
   * @example
   * 16ACU
   */
  elasticMinComputeResource?: string;
  /**
   * @remarks
   * The resource group engine. Valid values:
   * 
   * - **AnalyticDB** (default): AnalyticDB for MySQL engine
   * - **SparkWarehouse**: SparkWarehouse engine
   * 
   * @example
   * AnalyticDB
   */
  engine?: string;
  /**
   * @remarks
   * The configuration parameters for Spark applications, which apply to all Spark jobs executed in this resource group. To configure parameters for a specific Spark job, you can set them in the code when submitting the job.
   * 
   * @example
   * {"spark.adb.version":"3.5"}
   */
  engineParams?: { [key: string]: any };
  /**
   * @remarks
   * The name of the resource group.
   * 
   * @example
   * USER_DEFAULT
   */
  groupName?: string;
  /**
   * @remarks
   * The query type. Valid values:
   * - **interactive** (default): interactive query mode
   * - **batch**: batch query mode
   * - **Job**: offline query mode
   * 
   * @example
   * interactive
   */
  groupType?: string;
  /**
   * @remarks
   * The list of database accounts bound to the resource group.
   */
  groupUserList?: string[];
  /**
   * @remarks
   * The list of database accounts bound to the resource group. Multiple accounts are separated by commas (,).
   * 
   * @example
   * testb,testc
   */
  groupUsers?: string;
  /**
   * @remarks
   * The maximum number of clusters that can run in the resource group. The maximum value is 10.
   * 
   * @example
   * 4
   */
  maxClusterCount?: number;
  /**
   * @remarks
   * The maximum reserved computing resources, in ACUs.
   * - When GroupType is set to **Interactive**, the maximum reserved computing resources is the currently unallocated resources of the cluster, and the step size is 16 ACUs.
   * - When GroupType is set to **Job**, the maximum reserved computing resources is the currently unallocated resources of the cluster, and the step size is 8 ACUs.
   * 
   * @example
   * 32ACU
   */
  maxComputeResource?: string;
  /**
   * @remarks
   * The minimum number of clusters that must run in the resource group. The minimum value is 1.
   * 
   * @example
   * 1
   */
  minClusterCount?: number;
  /**
   * @remarks
   * The minimum reserved computing resources, in ACUs.
   * - When GroupType is set to **Interactive**, the minimum reserved computing resources is 16 ACUs.
   * - When GroupType is set to **Job**, the minimum reserved computing resources is 0 ACUs.
   * 
   * @example
   * 0ACU
   */
  minComputeResource?: string;
  /**
   * @remarks
   * The number of nodes. Each node provides 16 cores and 64 GB of resources.
   * 
   * @example
   * 2
   */
  nodeNum?: number;
  /**
   * @remarks
   * The port number of the resource group.
   * 
   * > This parameter is returned only when Engine is set to SparkWarehouse.
   * 
   * @example
   * 3306
   */
  port?: string;
  /**
   * @remarks
   * The number of running clusters in the resource group.
   * 
   * @example
   * 2
   */
  runningClusterCount?: number;
  /**
   * @remarks
   * The status of the resource group. Valid values:
   * - **Pending**: creating
   * - **Running**: running
   * - **Scaling**: scaling
   * - **Deleting**: deleting
   * - **Deleted**: deleted
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 2022-11-09 16:57:35.241
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      clusterMode: 'ClusterMode',
      clusterSizeResource: 'ClusterSizeResource',
      connectionString: 'ConnectionString',
      createTime: 'CreateTime',
      elasticMinComputeResource: 'ElasticMinComputeResource',
      engine: 'Engine',
      engineParams: 'EngineParams',
      groupName: 'GroupName',
      groupType: 'GroupType',
      groupUserList: 'GroupUserList',
      groupUsers: 'GroupUsers',
      maxClusterCount: 'MaxClusterCount',
      maxComputeResource: 'MaxComputeResource',
      minClusterCount: 'MinClusterCount',
      minComputeResource: 'MinComputeResource',
      nodeNum: 'NodeNum',
      port: 'Port',
      runningClusterCount: 'RunningClusterCount',
      status: 'Status',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterMode: 'string',
      clusterSizeResource: 'string',
      connectionString: 'string',
      createTime: 'string',
      elasticMinComputeResource: 'string',
      engine: 'string',
      engineParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      groupName: 'string',
      groupType: 'string',
      groupUserList: { 'type': 'array', 'itemType': 'string' },
      groupUsers: 'string',
      maxClusterCount: 'number',
      maxComputeResource: 'string',
      minClusterCount: 'number',
      minComputeResource: 'string',
      nodeNum: 'number',
      port: 'string',
      runningClusterCount: 'number',
      status: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    if(this.engineParams) {
      $dara.Model.validateMap(this.engineParams);
    }
    if(Array.isArray(this.groupUserList)) {
      $dara.Model.validateArray(this.groupUserList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDBResourceGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * am-bp1ub9grke1****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The list of resource group information.
   */
  groupsInfo?: DescribeDBResourceGroupResponseBodyGroupsInfo[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      groupsInfo: 'GroupsInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      groupsInfo: { 'type': 'array', 'itemType': DescribeDBResourceGroupResponseBodyGroupsInfo },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.groupsInfo)) {
      $dara.Model.validateArray(this.groupsInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

