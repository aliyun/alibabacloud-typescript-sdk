// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRegisteredServiceEndpointsRequest extends $dara.Model {
  /**
   * @remarks
   * A list of cluster IDs, separated by commas.
   * 
   * @example
   * c8b054ee8c3914d079b5ce9733328****,c58faedb8a78640d3aeb0372e4c02****
   */
  clusterIds?: string;
  /**
   * @remarks
   * The service name.
   * 
   * @example
   * reviews
   */
  name?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * @example
   * default
   */
  namespace?: string;
  /**
   * @remarks
   * The ID of the Service Mesh instance.
   * 
   * This parameter is required.
   * 
   * @example
   * c08ba3fd1e6484b0f8cc1ad8fe10d****
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * The type of the service. Valid values:
   * 
   * - `ServiceEntry`: a service registered in the Service Mesh by a service entry.
   * 
   * - `Kubernetes`: a service registered in a Kubernetes cluster on the data plane.
   * 
   * @example
   * Kubernetes
   */
  serviceType?: string;
  static names(): { [key: string]: string } {
    return {
      clusterIds: 'ClusterIds',
      name: 'Name',
      namespace: 'Namespace',
      serviceMeshId: 'ServiceMeshId',
      serviceType: 'ServiceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterIds: 'string',
      name: 'string',
      namespace: 'string',
      serviceMeshId: 'string',
      serviceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

