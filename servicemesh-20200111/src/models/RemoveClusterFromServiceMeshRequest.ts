// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveClusterFromServiceMeshRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cluster to delete.
   * 
   * This parameter is required.
   * 
   * @example
   * cb8963379255149cb98c8686f274x****
   */
  clusterId?: string;
  /**
   * @remarks
   * Specifies whether to retain the istio-system namespace when the cluster is removed.
   * 
   * @example
   * false
   */
  reserveNamespace?: boolean;
  /**
   * @remarks
   * The service mesh ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ce3c25e247da24f3aab9b7edfae83****
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      reserveNamespace: 'ReserveNamespace',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      reserveNamespace: 'boolean',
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

