// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MultiClusterNetworksValue } from "./MultiClusterNetworksValue";


export class UpdateMeshMultiClusterNetworkRequest extends $dara.Model {
  /**
   * @remarks
   * A map that contains the network partition configurations for multiple Kubernetes clusters. The key is the cluster ID and the value is the network partition configuration.
   */
  multiClusterNetworks?: { [key: string]: MultiClusterNetworksValue };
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
      multiClusterNetworks: 'MultiClusterNetworks',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      multiClusterNetworks: { 'type': 'map', 'keyType': 'string', 'valueType': MultiClusterNetworksValue },
      serviceMeshId: 'string',
    };
  }

  validate() {
    if(this.multiClusterNetworks) {
      $dara.Model.validateMap(this.multiClusterNetworks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

