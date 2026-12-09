// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeElasticPlanRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Data Warehouse Edition cluster.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/129857.html) operation to query the IDs of all Data Warehouse Edition clusters in the specified region.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp278jg9****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Specifies whether the elastic plan is enabled. Valid values:
   * - **true** (default): The elastic plan is enabled.
   * - **false**: The elastic plan is disabled.
   * 
   * @example
   * true
   */
  elasticPlanEnable?: boolean;
  /**
   * @remarks
   * The name of the elastic plan. Valid values:
   * - The name must be 2 to 30 characters in length.
   * - The name can contain uppercase letters, lowercase letters, digits, and underscores (_).
   * > If you do not specify this parameter, the details of all elastic plans in the specified cluster are returned.
   * 
   * @example
   * realtime
   */
  elasticPlanName?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The name of the resource group.
   * > - You can call the [DescribeDBResourceGroup](https://help.aliyun.com/document_detail/466685.html) operation to query the name of the resource group.
   * 
   * @example
   * USER_DEFAULT
   */
  resourcePoolName?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      elasticPlanEnable: 'ElasticPlanEnable',
      elasticPlanName: 'ElasticPlanName',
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
      elasticPlanName: 'string',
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

