// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDBResourceGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must ensure that it is unique among different requests. The value is case-sensitive and can be up to 64 ASCII characters in length.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-t7241****
   */
  clientToken?: string;
  /**
   * @remarks
   * The resource group mode. Valid values:
   * 
   * - **Disable** (default): regular mode
   * - **AutoScale**: auto scaling mode
   * - **ServerlessAutoScale**: serverless auto scaling mode
   * > For more information about the ServerlessAutoScale mode, see [Overview of serverless auto-scaling resource groups](https://help.aliyun.com/document_detail/3024701.html).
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
   * - The name can be up to 255 characters in length.
   * - The name must start with a digit or an uppercase letter.
   * - The name can contain digits, uppercase letters, hyphens (-), and underscores (_).
   * 
   * This parameter is required.
   * 
   * @example
   * TEST_GROUP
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
   * The maximum number of clusters that can run in the resource group. The maximum value is 10.
   * 
   * @example
   * 2
   */
  maxClusterCount?: number;
  /**
   * @remarks
   * The maximum reserved compute resources, in ACUs.
   * - When the resource group type is Interactive, the maximum reserved compute resources is the currently unallocated resources of the cluster, and the step size is 16 ACUs.
   * - When the resource group type is Job, the maximum reserved compute resources is the currently unallocated resources of the cluster, and the step size is 8 ACUs.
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
   * The minimum reserved compute resources, in ACUs.
   * - When the resource group type is Interactive, the minimum reserved compute resources is 16 ACUs.
   * - When the resource group type is Job, the minimum reserved compute resources is 0 ACUs.
   * 
   * @example
   * 0ACU
   */
  minComputeResource?: string;
  /**
   * @remarks
   * The number of nodes. Default value: 0.
   * - Each node provides 16 cores and 64 GB of resources.
   * - The number of nodes cannot be excessively large. The total resources (number of nodes × 16 cores and 64 GB) must be less than or equal to the remaining available resources of the cluster.
   * 
   * @example
   * 2
   */
  nodeNum?: number;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      clusterMode: 'ClusterMode',
      clusterSizeResource: 'ClusterSizeResource',
      DBClusterId: 'DBClusterId',
      engine: 'Engine',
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
      engine: 'string',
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
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    if(this.engineParams) {
      $dara.Model.validateMap(this.engineParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

