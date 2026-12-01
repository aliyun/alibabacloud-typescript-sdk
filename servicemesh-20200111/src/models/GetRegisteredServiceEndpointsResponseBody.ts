// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRegisteredServiceEndpointsResponseBodyEndPointSliceEndpointsDetails extends $dara.Model {
  /**
   * @remarks
   * The endpoint of the service.
   * 
   * @example
   * `127.2.**.**`
   */
  address?: string;
  /**
   * @remarks
   * The endpoint of the service.
   * 
   * @example
   * www.demo.com
   */
  hostname?: string;
  /**
   * @remarks
   * The pod name.
   * 
   * @example
   * provider-v1-8c86b6898-h***
   */
  podName?: string;
  /**
   * @remarks
   * A list of ports.
   */
  ports?: number[];
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * Indicates whether a sidecar proxy is injected. Valid values:
   * 
   * - `true`: A sidecar proxy is injected.
   * 
   * - `false`: A sidecar proxy is not injected.
   * 
   * @example
   * false
   */
  sidecarInjected?: boolean;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      hostname: 'Hostname',
      podName: 'PodName',
      ports: 'Ports',
      region: 'Region',
      sidecarInjected: 'SidecarInjected',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      hostname: 'string',
      podName: 'string',
      ports: { 'type': 'array', 'itemType': 'number' },
      region: 'string',
      sidecarInjected: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.ports)) {
      $dara.Model.validateArray(this.ports);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRegisteredServiceEndpointsResponseBodyEndPointSlice extends $dara.Model {
  /**
   * @remarks
   * A list of detailed information about the service endpoints.
   */
  endpointsDetails?: GetRegisteredServiceEndpointsResponseBodyEndPointSliceEndpointsDetails[];
  /**
   * @remarks
   * The location of the service. Valid values:
   * 
   * - `MESH_INTERNAL`: The service is inside the mesh.
   * 
   * - `MESH_EXTERNAL`: The service is outside the mesh.
   * 
   * @example
   * MESH_INTERNAL
   */
  location?: string;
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
   * The service name.
   * 
   * @example
   * reviews
   */
  serviceName?: string;
  static names(): { [key: string]: string } {
    return {
      endpointsDetails: 'EndpointsDetails',
      location: 'Location',
      namespace: 'Namespace',
      serviceName: 'ServiceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpointsDetails: { 'type': 'array', 'itemType': GetRegisteredServiceEndpointsResponseBodyEndPointSliceEndpointsDetails },
      location: 'string',
      namespace: 'string',
      serviceName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.endpointsDetails)) {
      $dara.Model.validateArray(this.endpointsDetails);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRegisteredServiceEndpointsResponseBodyServiceEndpoints extends $dara.Model {
  /**
   * @remarks
   * The endpoint of the service.
   * 
   * @example
   * 192.168.25.153
   */
  address?: string;
  /**
   * @remarks
   * The ID of the cluster on the data plane.
   * 
   * @example
   * c80f45444b3da447da60a911390c2****
   */
  clusterId?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      clusterId: 'ClusterId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      clusterId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRegisteredServiceEndpointsResponseBody extends $dara.Model {
  /**
   * @remarks
   * A list of detailed information about the service endpoints.
   */
  endPointSlice?: GetRegisteredServiceEndpointsResponseBodyEndPointSlice;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 31d3a0f0-07ed-4f6e-9004-1804498c****
   */
  requestId?: string;
  /**
   * @remarks
   * A list of service endpoint information.
   */
  serviceEndpoints?: GetRegisteredServiceEndpointsResponseBodyServiceEndpoints[];
  static names(): { [key: string]: string } {
    return {
      endPointSlice: 'EndPointSlice',
      requestId: 'RequestId',
      serviceEndpoints: 'ServiceEndpoints',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endPointSlice: GetRegisteredServiceEndpointsResponseBodyEndPointSlice,
      requestId: 'string',
      serviceEndpoints: { 'type': 'array', 'itemType': GetRegisteredServiceEndpointsResponseBodyServiceEndpoints },
    };
  }

  validate() {
    if(this.endPointSlice && typeof (this.endPointSlice as any).validate === 'function') {
      (this.endPointSlice as any).validate();
    }
    if(Array.isArray(this.serviceEndpoints)) {
      $dara.Model.validateArray(this.serviceEndpoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

