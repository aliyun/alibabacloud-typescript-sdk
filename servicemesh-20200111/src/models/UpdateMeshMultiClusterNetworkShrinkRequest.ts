// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMeshMultiClusterNetworkShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * A map that contains the network partition configurations for multiple Kubernetes clusters. The key is the cluster ID and the value is the network partition configuration.
   */
  multiClusterNetworksShrink?: string;
  /**
   * @remarks
   * The ID of the Service Mesh instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cb8963379255149cb98c8686f274x****
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      multiClusterNetworksShrink: 'MultiClusterNetworks',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      multiClusterNetworksShrink: 'string',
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

