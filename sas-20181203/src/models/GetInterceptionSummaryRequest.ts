// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInterceptionSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cluster to query. This parameter applies only to the InterceptionCountInDays response parameter. You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain the cluster ID.
   * 
   * @example
   * c2999***bb61b
   */
  clusterId?: string;
  /**
   * @remarks
   * The list of excluded cluster types.
   */
  excludeClusterTypes?: string[];
  /**
   * @remarks
   * The ID of the member accounts of the resource folder (Alibaba Cloud account). You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      excludeClusterTypes: 'ExcludeClusterTypes',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      excludeClusterTypes: { 'type': 'array', 'itemType': 'string' },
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

