// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyClusterCnnfStatusUserConfirmRequest extends $dara.Model {
  /**
   * @remarks
   * The list of cluster IDs.
   */
  clusterIds?: string[];
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies whether to fix the cluster interception status. Valid values:
   * 
   * - true: Fix the cluster interception status.
   * 
   * - false: Do not fix the cluster interception status.
   * 
   * @example
   * true
   */
  userConfirm?: boolean;
  static names(): { [key: string]: string } {
    return {
      clusterIds: 'ClusterIds',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      userConfirm: 'UserConfirm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterIds: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      userConfirm: 'boolean',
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

