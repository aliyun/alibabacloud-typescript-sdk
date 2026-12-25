// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOpaPluginStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The list of cluster IDs. You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to query this value.
   * 
   * This parameter is required.
   */
  clusterIds?: string[];
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      clusterIds: 'ClusterIds',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterIds: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.clusterIds)) {
      $dara.Model.validateArray(this.clusterIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

