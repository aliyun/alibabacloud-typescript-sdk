// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateElasticPlanRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Data Warehouse Edition cluster.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/129857.html) operation to query the IDs of all Data Warehouse Edition clusters in the specified region.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp1d8lbdj22rx****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Specifies whether the elastic plan takes effect. Valid values:
   * 
   * - **true** (default): The elastic plan takes effect.
   * 
   * - **false**: The elastic plan does not take effect.
   * 
   * @example
   * true
   */
  elasticPlanEnable?: boolean;
  /**
   * @remarks
   * The end date of the elastic plan. Format: yyyy-MM-dd.
   * 
   * @example
   * 2022-12-09
   */
  elasticPlanEndDay?: string;
  /**
   * @remarks
   * The monthly recurrence of the elastic plan. The value represents the day of the month. Separate multiple days with commas (,).
   * 
   * @example
   * 1,15,25
   */
  elasticPlanMonthlyRepeat?: string;
  /**
   * @remarks
   * The name of the elastic plan. Valid values:
   * - The name must be 2 to 30 characters in length.
   * - The name can contain uppercase letters, lowercase letters, digits, and underscores (_).
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  elasticPlanName?: string;
  /**
   * @remarks
   * The number of nodes in the elastic plan.
   * 
   * - If ElasticPlanType is set to **worker**, you can leave this parameter empty or set it to 0.
   * 
   * - If ElasticPlanType is set to **executorcombineworker** or **executor**, you must set this parameter to a value greater than 0.
   * 
   * @example
   * 0
   * 
   * **if can be null:**
   * false
   */
  elasticPlanNodeNum?: number;
  /**
   * @remarks
   * The start date of the elastic plan. Format: yyyy-MM-dd.
   * 
   * @example
   * 2022-12-02
   */
  elasticPlanStartDay?: string;
  /**
   * @remarks
   * The revert time of the elastic plan. Only time frame settings are supported. The interval between the scale-out time and the revert time cannot exceed 24 hours. Format: HH:mm:ss.
   * 
   * This parameter is required.
   * 
   * @example
   * 10:00:00
   */
  elasticPlanTimeEnd?: string;
  /**
   * @remarks
   * The start time of the scale-out for the elastic plan. Only time frame settings are supported. Format: HH:mm:ss.
   * 
   * This parameter is required.
   * 
   * @example
   * 08:00:00
   */
  elasticPlanTimeStart?: string;
  /**
   * @remarks
   * The resource type of the elastic plan. Valid values:
   * 
   * - **worker**: Independent scaling of elastic I/O resources.
   * - **executor**: Independent scaling of compute resources.
   * - **executorcombineworker** (default): Joint scaling of compute and elastic I/O resources at the default ratio.
   * 
   * > - To use **executorcombineworker**, the cluster Milvus version must be 3.1.3.2 or later.
   * > - To use **worker** or **executor**, the cluster Milvus version must be 3.1.6.1 or later, and you must submit a ticket to apply for the feature. You can use **worker** or **executor** only after the application is approved.
   * 
   * @example
   * worker
   */
  elasticPlanType?: string;
  /**
   * @remarks
   * The weekly recurrence of the elastic plan. Valid values: 0 to 6, which represent Sunday to Saturday. Separate multiple days with commas (,).
   * 
   * @example
   * 1,2,3,4,5
   */
  elasticPlanWeeklyRepeat?: string;
  /**
   * @remarks
   * The resource specification supported for scale-out in the elastic plan. Valid values:
   * - 8 cores, 64 GB (default)
   * - 16 cores, 64 GB
   * - 32 cores, 64 GB
   * - 64 cores, 128 GB
   * - 12 cores, 96 GB
   * - 24 cores, 96 GB
   * - 52 cores, 86 GB
   * 
   * @example
   * 32 Core 64 GB
   */
  elasticPlanWorkerSpec?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The name of the resource group.
   * > You can call the [DescribeDBResourceGroup](https://help.aliyun.com/document_detail/466685.html) operation to query the name of the resource group.
   * 
   * @example
   * realtime
   */
  resourcePoolName?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      elasticPlanEnable: 'ElasticPlanEnable',
      elasticPlanEndDay: 'ElasticPlanEndDay',
      elasticPlanMonthlyRepeat: 'ElasticPlanMonthlyRepeat',
      elasticPlanName: 'ElasticPlanName',
      elasticPlanNodeNum: 'ElasticPlanNodeNum',
      elasticPlanStartDay: 'ElasticPlanStartDay',
      elasticPlanTimeEnd: 'ElasticPlanTimeEnd',
      elasticPlanTimeStart: 'ElasticPlanTimeStart',
      elasticPlanType: 'ElasticPlanType',
      elasticPlanWeeklyRepeat: 'ElasticPlanWeeklyRepeat',
      elasticPlanWorkerSpec: 'ElasticPlanWorkerSpec',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      resourcePoolName: 'ResourcePoolName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      elasticPlanEnable: 'boolean',
      elasticPlanEndDay: 'string',
      elasticPlanMonthlyRepeat: 'string',
      elasticPlanName: 'string',
      elasticPlanNodeNum: 'number',
      elasticPlanStartDay: 'string',
      elasticPlanTimeEnd: 'string',
      elasticPlanTimeStart: 'string',
      elasticPlanType: 'string',
      elasticPlanWeeklyRepeat: 'string',
      elasticPlanWorkerSpec: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      resourcePoolName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

