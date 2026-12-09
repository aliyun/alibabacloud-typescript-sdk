// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBResourceGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, and you must ensure that the value is unique among different requests. The value is case-sensitive and can be up to 64 ASCII characters in length.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-t7241****
   */
  clientToken?: string;
  /**
   * @remarks
   * The resource group mode. Valid values:
   * 
   * - **Disable** (default): Regular mode.
   * - **AutoScale**: Auto scaling mode.
   * 
   * @example
   * AutoScale
   */
  clusterMode?: string;
  /**
   * @remarks
   * The resource specification of a single cluster, in ACUs.
   * 
   * @example
   * 16ACU
   */
  clusterSizeResource?: string;
  /**
   * @remarks
   * The cluster ID.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/129857.html) operation to query the IDs of all Data Warehouse Edition clusters in the specified region.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp1ub9grke1****
   */
  DBClusterId?: string;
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
   * This parameter is required.
   * 
   * @example
   * test_group
   */
  groupName?: string;
  /**
   * @remarks
   * The query type. Valid values:
   * - **interactive** (default): Interactive query mode.
   * - **batch**: Batch query mode.
   * - **Job**: Offline query mode.
   * 
   * > For more information, see [Query execution modes](https://help.aliyun.com/document_detail/189502.html).
   * 
   * @example
   * batch
   */
  groupType?: string;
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
   * The maximum reserved computing resources.
   * - If the resource group type is Interactive, the maximum reserved computing resources are the currently unallocated resources of the cluster, and the step size is 16 ACUs.
   * - If the resource group type is Job, the maximum reserved computing resources are the currently unallocated resources of the cluster, and the step size is 8 ACUs.
   * 
   * @example
   * 48ACU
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
   * The minimum reserved computing resources.
   * - If the resource group type is Interactive, the minimum reserved computing resources are 16 ACUs.
   * - If the resource group type is Job, the minimum reserved computing resources are 0 ACUs.
   * 
   * @example
   * 0ACU
   */
  minComputeResource?: string;
  /**
   * @remarks
   * The number of nodes. Default value: 0.
   * - The resources of one node are 16 cores and 64 GB.
   * - The number of nodes cannot be too large. The total resources of the nodes (number of nodes × 16 cores and 64 GB per node) must be less than or equal to the remaining available resources of the cluster.
   * 
   * @example
   * 1
   */
  nodeNum?: number;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The list of database accounts to bind. You can bind both regular and privileged database accounts.
   */
  poolUserList?: string[];
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      clusterMode: 'ClusterMode',
      clusterSizeResource: 'ClusterSizeResource',
      DBClusterId: 'DBClusterId',
      engineParams: 'EngineParams',
      groupName: 'GroupName',
      groupType: 'GroupType',
      maxClusterCount: 'MaxClusterCount',
      maxComputeResource: 'MaxComputeResource',
      minClusterCount: 'MinClusterCount',
      minComputeResource: 'MinComputeResource',
      nodeNum: 'NodeNum',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      poolUserList: 'PoolUserList',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      clusterMode: 'string',
      clusterSizeResource: 'string',
      DBClusterId: 'string',
      engineParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      groupName: 'string',
      groupType: 'string',
      maxClusterCount: 'number',
      maxComputeResource: 'string',
      minClusterCount: 'number',
      minComputeResource: 'string',
      nodeNum: 'number',
      ownerAccount: 'string',
      ownerId: 'number',
      poolUserList: { 'type': 'array', 'itemType': 'string' },
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    if(this.engineParams) {
      $dara.Model.validateMap(this.engineParams);
    }
    if(Array.isArray(this.poolUserList)) {
      $dara.Model.validateArray(this.poolUserList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

