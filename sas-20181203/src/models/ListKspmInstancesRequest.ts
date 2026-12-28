// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListKspmInstancesRequestCloudAssetTypes extends $dara.Model {
  /**
   * @remarks
   * The subtype of the asset. Valid values:
   * 
   * - **0**: Workload
   *     *  **0**: Pod
   *     *  **1**: DaemonSet
   *     *  **2**: StatefulSet
   * - **1**: Service
   *     *  **0**: Service
   * - **2**: Namespace
   *     *  **0**: Namespace
   * - **3**: Authorization
   *     *  **0**: Role
   *     *  **1**: ClusterRole
   *     *  **2**: ClusterRoleBinding
   *     *  **3**: RoleBinding
   *     *  **4**: ServiceAccount
   * - **4**: Storage
   *     *  **0**: PersistentVolume
   *     *  **1**: PersistentVolumeClaim
   *     *  **2**: StorageClass
   * - **5**: Container
   *     *  **0**: Image
   * - **6**: Network
   *     *  **0**: Route
   *     *  **0**: Ingress
   * - **7**: Configuration
   *     *  **0**: ConfigMap
   * - **8**: Policies
   *     *  **0**: LimitRanges
   *     *  **1**: ResourceQuota
   * 
   * @example
   * 0
   */
  assetSubType?: number;
  /**
   * @remarks
   * The type of the asset. Valid values:
   * 
   * - **0**: Workload
   * - **1**: Service
   * - **2**: Namespace
   * - **3**: Authorization
   * - **4**: Storage
   * - **5**: Container
   * - **6**: Network
   * - **7**: Configuration
   * - **8**: Policies
   * 
   * @example
   * 0
   */
  assetType?: number;
  /**
   * @remarks
   * The vendor of the asset. Set the value to **200**.
   * 
   * @example
   * 200
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      assetSubType: 'AssetSubType',
      assetType: 'AssetType',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetSubType: 'number',
      assetType: 'number',
      vendor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListKspmInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The list of asset type information for Kubernetes assets.
   */
  cloudAssetTypes?: ListKspmInstancesRequestCloudAssetTypes[];
  /**
   * @remarks
   * Sets the conditions for searching assets. This parameter is in JSON format and is case-sensitive. It includes the following fields:
   * 
   * - **name**: the search field.
   * - **value**: the value of the search field.
   * - **logicalExp**: the logical relationship between multiple search conditions. Valid values:
   *     - **OR**: The conditions are connected by the OR operator.
   *     - **AND**: The conditions are connected by the AND operator.
   * > You can search for assets by region, instance name, instance ID, alert status, risk status, and tag.
   * 
   * @example
   * [{"name":"vulStatus","value":"YES","logicalExp":"AND"}]
   */
  criteria?: string;
  /**
   * @remarks
   * The page number of the page to return. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Sets the logical relationship between multiple search conditions. Valid values:
   * 
   * - **OR**: The conditions are connected by the OR operator.
   * - **AND**: The conditions are connected by the AND operator.
   * 
   * @example
   * OR
   */
  logicalExp?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page for paging in a paged query. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the region where the instance resides.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the member accounts of the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      cloudAssetTypes: 'CloudAssetTypes',
      criteria: 'Criteria',
      currentPage: 'CurrentPage',
      logicalExp: 'LogicalExp',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudAssetTypes: { 'type': 'array', 'itemType': ListKspmInstancesRequestCloudAssetTypes },
      criteria: 'string',
      currentPage: 'number',
      logicalExp: 'string',
      pageSize: 'number',
      regionId: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.cloudAssetTypes)) {
      $dara.Model.validateArray(this.cloudAssetTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

