// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateHybridProxyClusterRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the cluster. This parameter is required. The cluster name must be unique within the same account. If a duplicate name is used, DataExists is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * hybrid-proxy-cluster-01
   */
  clusterName?: string;
  /**
   * @remarks
   * The access address of the cluster.
   * > The access IP address or domain name.
   * 
   * This parameter is required. If it is not provided, ILLEGAL_PARAM is returned.
   * 
   * @example
   * 117.71.xx.xx
   */
  ip?: string;
  /**
   * @remarks
   * The description of the cluster.
   * 
   * @example
   * testRemark
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      clusterName: 'ClusterName',
      ip: 'Ip',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterName: 'string',
      ip: 'string',
      remark: 'string',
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

