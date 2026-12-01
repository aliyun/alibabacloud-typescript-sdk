// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RevokeKubeconfigRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to return a Kubeconfig for internal access. Valid values:
   * 
   * - `true`: Returns the Kubeconfig for internal access.
   * 
   * - `false`: Returns the Kubeconfig for Internet access.
   * 
   * @example
   * false
   */
  privateIpAddress?: boolean;
  /**
   * @remarks
   * The ID of the Service Mesh instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cf08a11940e8c46c48bc791fcdb3****
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      privateIpAddress: 'PrivateIpAddress',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      privateIpAddress: 'boolean',
      serviceMeshId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

