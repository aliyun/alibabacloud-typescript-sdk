// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ForceDeleteSourceResponseBodyDataRemainingSources extends $dara.Model {
  /**
   * @remarks
   * The ID of the ACK cluster to which the target service source belongs.
   * 
   * @example
   * c00000000000000000000000000000001
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the target ACK service source in the gateway.
   * 
   * @example
   * ack-source-a
   */
  name?: string;
  /**
   * @remarks
   * The ID of the target ACK service source.
   * 
   * @example
   * src-dc000000000000000001
   */
  sourceId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'clusterId',
      name: 'name',
      sourceId: 'sourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      name: 'string',
      sourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ForceDeleteSourceResponseBodyDataRoutes extends $dara.Model {
  /**
   * @remarks
   * The deployment status. Valid values: NotDeployed, Deploying, Deployed, and DeployFailed.
   * 
   * @example
   * Deployed
   */
  deployStatus?: string;
  /**
   * @remarks
   * The ID of the environment where the route resides. This field is not returned when kind is GatewayRoute.
   * 
   * @example
   * env-xxx
   */
  environmentId?: string;
  /**
   * @remarks
   * The ID of the HTTP API to which the route belongs. This field is not returned when kind is GatewayRoute.
   * 
   * @example
   * api-xxx
   */
  httpApiId?: string;
  /**
   * @remarks
   * The route type. Valid values: GatewayRoute, HttpApiRoute, HttpApiOperation, and HttpApiEnvironment.
   * 
   * @example
   * GatewayRoute
   */
  kind?: string;
  /**
   * @remarks
   * The name of the affected route.
   * 
   * @example
   * httpbin
   */
  name?: string;
  /**
   * @remarks
   * The ID of the affected route or HTTP API published route. The specific type is indicated by the kind field.
   * 
   * @example
   * gr-dc000000000000000001
   */
  routeId?: string;
  /**
   * @remarks
   * The list of IDs of the affected services referenced by the route.
   */
  serviceIds?: string[];
  static names(): { [key: string]: string } {
    return {
      deployStatus: 'deployStatus',
      environmentId: 'environmentId',
      httpApiId: 'httpApiId',
      kind: 'kind',
      name: 'name',
      routeId: 'routeId',
      serviceIds: 'serviceIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deployStatus: 'string',
      environmentId: 'string',
      httpApiId: 'string',
      kind: 'string',
      name: 'string',
      routeId: 'string',
      serviceIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.serviceIds)) {
      $dara.Model.validateArray(this.serviceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ForceDeleteSourceResponseBodyDataServicesPorts extends $dara.Model {
  /**
   * @remarks
   * The name of the service port, such as http.
   * 
   * @example
   * http
   */
  name?: string;
  /**
   * @remarks
   * The port number listened to by the service.
   * 
   * @example
   * 80
   */
  port?: number;
  /**
   * @remarks
   * The service protocol. Valid values: HTTP, HTTPS, TCP, UDP, GRPC, and DUBBO.
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      port: 'port',
      protocol: 'protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      port: 'number',
      protocol: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ForceDeleteSourceResponseBodyDataServices extends $dara.Model {
  /**
   * @remarks
   * The name of the Kubernetes service.
   * 
   * @example
   * httpbin
   */
  name?: string;
  /**
   * @remarks
   * The namespace of the Kubernetes service.
   * 
   * @example
   * default
   */
  namespace?: string;
  /**
   * @remarks
   * The list of ports listened to by the service.
   */
  ports?: ForceDeleteSourceResponseBodyDataServicesPorts[];
  /**
   * @remarks
   * Indicates whether a reference to the target source is recorded. A value of false indicates that the service may be affected.
   */
  referencesSource?: boolean;
  /**
   * @remarks
   * The ID of the gateway service, which corresponds to the affected service to be verified.
   * 
   * @example
   * svc-dc000000000000000001
   */
  serviceId?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      namespace: 'namespace',
      ports: 'ports',
      referencesSource: 'referencesSource',
      serviceId: 'serviceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      namespace: 'string',
      ports: { 'type': 'array', 'itemType': ForceDeleteSourceResponseBodyDataServicesPorts },
      referencesSource: 'boolean',
      serviceId: 'string',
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

export class ForceDeleteSourceResponseBodyDataSource extends $dara.Model {
  /**
   * @remarks
   * The ID of the ACK cluster to which the target service source belongs.
   * 
   * @example
   * c00000000000000000000000000000001
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the target ACK service source in the gateway.
   * 
   * @example
   * ack-source-a
   */
  name?: string;
  /**
   * @remarks
   * The ID of the target ACK service source.
   * 
   * @example
   * src-dc000000000000000001
   */
  sourceId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'clusterId',
      name: 'name',
      sourceId: 'sourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      name: 'string',
      sourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ForceDeleteSourceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The business reason that prevents a force delete. The confirmation token is not returned when a blocker exists.
   * 
   * @example
   * LastMountedACKSource
   */
  blocker?: string;
  /**
   * @remarks
   * The short-lived confirmation token for the user, source, and impact list.
   * 
   * @example
   * Zm9yY2UgZGVsZXRlIGRvY3VtZW50YXRpb24gdG9rZW4
   */
  confirmationToken?: string;
  /**
   * @remarks
   * Other mounted ACK sources on the same gateway. A maximum of one item is returned for each cluster. You must verify whether these clusters can provide services with the same name, namespace, and port, and whether the backend instances are available.
   * 
   * @example
   * [{"sourceId":"src-dc000000000000000002","name":"ack-source-b","clusterId":"c00000000000000000000000000000002"}]
   */
  remainingSources?: ForceDeleteSourceResponseBodyDataRemainingSources[];
  /**
   * @remarks
   * The routes or HTTP API publishing environments that reference the affected services, including saved or published backend references. The serviceIds field lists the IDs of the associated affected services.
   * 
   * @example
   * [{"routeId":"gr-dc000000000000000001","name":"httpbin","kind":"GatewayRoute","serviceIds":["svc-dc000000000000000001"]}]
   */
  routes?: ForceDeleteSourceResponseBodyDataRoutes[];
  /**
   * @remarks
   * The gateway services to be verified, including services that have recorded references to the target source and Kubernetes services that may be affected in the same gateway. The referencesSource field indicates whether a reference to the target source is recorded.
   * 
   * @example
   * [{"serviceId":"svc-dc000000000000000001","name":"httpbin","namespace":"default","ports":[{"name":"http","port":80,"protocol":"HTTP"}],"referencesSource":true}]
   */
  services?: ForceDeleteSourceResponseBodyDataServices[];
  /**
   * @remarks
   * The target ACK source.
   */
  source?: ForceDeleteSourceResponseBodyDataSource;
  /**
   * @remarks
   * The traffic interruption risks and the items to be verified by the user.
   * 
   * @example
   * The gateway services and routes will be retained. Verify the remaining ACK clusters provide Services with the same names, namespaces, and ports and have available backends. Affected routes may lose traffic or return 503.
   */
  warning?: string;
  static names(): { [key: string]: string } {
    return {
      blocker: 'blocker',
      confirmationToken: 'confirmationToken',
      remainingSources: 'remainingSources',
      routes: 'routes',
      services: 'services',
      source: 'source',
      warning: 'warning',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blocker: 'string',
      confirmationToken: 'string',
      remainingSources: { 'type': 'array', 'itemType': ForceDeleteSourceResponseBodyDataRemainingSources },
      routes: { 'type': 'array', 'itemType': ForceDeleteSourceResponseBodyDataRoutes },
      services: { 'type': 'array', 'itemType': ForceDeleteSourceResponseBodyDataServices },
      source: ForceDeleteSourceResponseBodyDataSource,
      warning: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.remainingSources)) {
      $dara.Model.validateArray(this.remainingSources);
    }
    if(Array.isArray(this.routes)) {
      $dara.Model.validateArray(this.routes);
    }
    if(Array.isArray(this.services)) {
      $dara.Model.validateArray(this.services);
    }
    if(this.source && typeof (this.source as any).validate === 'function') {
      (this.source as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ForceDeleteSourceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. Ok is returned when the request is successful. When the preview is successful, you must also check data.blocker.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The impact preview for a force delete. This field is empty when the confirmation is successful.
   */
  data?: ForceDeleteSourceResponseBodyData;
  /**
   * @remarks
   * The error message returned when the request fails. This field can be omitted when the request is successful.
   * 
   * @example
   * preview the current impact and confirm it before force deleting the ACK source.
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A28C95D0-073A-4E5E-A601-82283F4DB922
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ForceDeleteSourceResponseBodyData,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

