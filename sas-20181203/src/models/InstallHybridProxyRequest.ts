// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InstallHybridProxyRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the cluster.
   * 
   * This parameter is required. If it is not provided, the service returns HTTP 400 with the error message Illegal parameter.
   * 
   * @example
   * proxy-test
   */
  clusterName?: string;
  /**
   * @remarks
   * The client installation code.
   * 
   * This parameter is required. If it is not provided, the service returns HTTP 400 with the error message Illegal parameter.
   * 
   * @example
   * Z9c8SA
   */
  installCode?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of UUIDs for the proxy machines.
   * 
   * This parameter is required. If it is not provided, the service returns HTTP 400 with the error message Illegal parameter.
   */
  yundunUuids?: string[];
  static names(): { [key: string]: string } {
    return {
      clusterName: 'ClusterName',
      installCode: 'InstallCode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      yundunUuids: 'YundunUuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterName: 'string',
      installCode: 'string',
      resourceDirectoryAccountId: 'number',
      yundunUuids: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.yundunUuids)) {
      $dara.Model.validateArray(this.yundunUuids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

