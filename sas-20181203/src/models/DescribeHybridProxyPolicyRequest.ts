// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHybridProxyPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the proxy cluster. You can view the cluster name in the console.
   * 
   * This parameter is required.
   * 
   * @example
   * test-idc
   */
  clusterName?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      clusterName: 'ClusterName',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterName: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

