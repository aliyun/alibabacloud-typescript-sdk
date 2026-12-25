// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListClusterInterceptionConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The status of the container firewall for the cluster. Valid values:
   * - **-1**: unknown
   * - **0**: abnormal
   * - **1**: normal
   * - **2**: normal and pending confirmation
   * 
   * @example
   * 1
   */
  clusterCNNFStatus?: number;
  /**
   * @remarks
   * The ID of the container cluster.
   * > You can call the [DescribeContainerInstances](~~DescribeContainerInstances~~) operation to query the value of this parameter.
   * 
   * @example
   * c22143730ab6e40b09ec7c1c51d4d****
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the cluster.
   * 
   * @example
   * sas
   */
  clusterName?: string;
  /**
   * @remarks
   * The number of the page to return. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The cluster types to exclude.
   */
  excludeClusterTypes?: string[];
  /**
   * @remarks
   * The maximum number of entries to return per page during paging in a paged query. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      clusterCNNFStatus: 'ClusterCNNFStatus',
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      currentPage: 'CurrentPage',
      excludeClusterTypes: 'ExcludeClusterTypes',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterCNNFStatus: 'number',
      clusterId: 'string',
      clusterName: 'string',
      currentPage: 'number',
      excludeClusterTypes: { 'type': 'array', 'itemType': 'string' },
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.excludeClusterTypes)) {
      $dara.Model.validateArray(this.excludeClusterTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

