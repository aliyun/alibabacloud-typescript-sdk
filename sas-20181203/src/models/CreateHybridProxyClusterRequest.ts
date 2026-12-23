// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateHybridProxyClusterRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster name.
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
   * @example
   * 117.71.xx.xx
   */
  ip?: string;
  /**
   * @remarks
   * The cluster remark.
   * 
   * @example
   * testRemark
   */
  remark?: string;
  /**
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

