// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyHybridProxyPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the proxy cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * sas-proxy
   */
  clusterName?: string;
  /**
   * @remarks
   * Specifies the policy information of the proxy cluster. The value must be a JSON string.
   * 
   * This parameter is required.
   * 
   * @example
   * [
   *     {
   *         "policyType": "limitFrequency",
   *         "info":
   *         [
   *             {
   *                 "type": "file",
   *                 "config": "10"
   *             }
   *         ]
   *     },
   *     {
   *         "policyType": "limitBandWidth",
   *         "info":
   *         [
   *             {
   *                 "type": "net"
   *             },
   *             {
   *                 "type": "process"
   *             }
   *         ]
   *     }
   * ]
   */
  policyInfo?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      clusterName: 'ClusterName',
      policyInfo: 'PolicyInfo',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterName: 'string',
      policyInfo: 'string',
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

