// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { HttpApiBackendMatchConditions } from "./HttpApiBackendMatchConditions";


export class DetectHttpApiConflictsRequestRestApiConfigServiceConfigs extends $dara.Model {
  /**
   * @remarks
   * The matching condition used to select the backend when traffic is distributed based on request content. For example, `{"default":true}` indicates that this backend is used when no other conditions are met.
   */
  match?: HttpApiBackendMatchConditions;
  /**
   * @remarks
   * The port number of the backend service. Omit this parameter when the service uses a dynamic port.
   * 
   * @example
   * 8080
   */
  port?: number;
  /**
   * @remarks
   * The protocol used to access the backend service. Valid values: HTTP and HTTPS.
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  /**
   * @remarks
   * The ID of the backend service.
   * 
   * @example
   * svc-cr6pk4tlhtgm58e***
   */
  serviceId?: string;
  /**
   * @remarks
   * The version identifier of the backend service.
   * 
   * @example
   * v1
   */
  version?: string;
  /**
   * @remarks
   * The weight of the service when traffic is distributed by ratio. Valid values: 1 to 100.
   * 
   * @example
   * 49
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      match: 'match',
      port: 'port',
      protocol: 'protocol',
      serviceId: 'serviceId',
      version: 'version',
      weight: 'weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      match: HttpApiBackendMatchConditions,
      port: 'number',
      protocol: 'string',
      serviceId: 'string',
      version: 'string',
      weight: 'number',
    };
  }

  validate() {
    if(this.match && typeof (this.match as any).validate === 'function') {
      (this.match as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DetectHttpApiConflictsRequestRestApiConfig extends $dara.Model {
  /**
   * @remarks
   * The backend service scenario. For example, SingleService indicates a single service. Route conflict dry runs are performed based on route matching rules. You do not need to pass the backend service scenario.
   * 
   * @example
   * SingleService
   */
  backendScene?: string;
  /**
   * @remarks
   * The list of custom domain name IDs. When using gatewayId for a dry run, you can omit this field. The server reads the domain name configuration saved for the API in the target environment.
   * 
   * @example
   * ["d-cr62ts5lhtglnum***"]
   */
  customDomainIds?: string[];
  /**
   * @remarks
   * The environment ID. When checking the current version, use gatewayId to locate the default environment of the gateway. Specifying only this environmentId cannot locate the detection target.
   * 
   * @example
   * env-cquqsollhtg***
   */
  environmentId?: string;
  /**
   * @remarks
   * The ID of the target gateway instance. If only the gateway ID is provided, the server uses the only valid default environment of the gateway. If the default environment cannot be found or multiple default environments exist, the request fails.
   * 
   * @example
   * gw-cr68g1dlhtgm31f***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The list of backend service configurations. You do not need to specify this list for a conflict dry run, and the backend services of the API are not modified through this list.
   * 
   * @example
   * [{"serviceId":"svc-cr6pk4tlhtgm58e***","protocol":"HTTP","port":8080,"match":{"default":true}}]
   */
  serviceConfigs?: DetectHttpApiConflictsRequestRestApiConfigServiceConfigs[];
  static names(): { [key: string]: string } {
    return {
      backendScene: 'backendScene',
      customDomainIds: 'customDomainIds',
      environmentId: 'environmentId',
      gatewayId: 'gatewayId',
      serviceConfigs: 'serviceConfigs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backendScene: 'string',
      customDomainIds: { 'type': 'array', 'itemType': 'string' },
      environmentId: 'string',
      gatewayId: 'string',
      serviceConfigs: { 'type': 'array', 'itemType': DetectHttpApiConflictsRequestRestApiConfigServiceConfigs },
    };
  }

  validate() {
    if(Array.isArray(this.customDomainIds)) {
      $dara.Model.validateArray(this.customDomainIds);
    }
    if(Array.isArray(this.serviceConfigs)) {
      $dara.Model.validateArray(this.serviceConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DetectHttpApiConflictsRequest extends $dara.Model {
  /**
   * @remarks
   * The conflict detection configuration before a REST API is published. When checking the current version, you can use gatewayId to specify the target gateway.
   * 
   * @example
   * {"gatewayId":"gw-cr68g1dlhtgm31f***"}
   */
  restApiConfig?: DetectHttpApiConflictsRequestRestApiConfig;
  /**
   * @remarks
   * The ID of the route to be checked. Specify this parameter when checking an HTTP or WebSocket route. The route must belong to the API specified by the httpApiId path parameter.
   * 
   * @example
   * hr-cr82undlhtgrlejg***
   */
  routeId?: string;
  static names(): { [key: string]: string } {
    return {
      restApiConfig: 'restApiConfig',
      routeId: 'routeId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      restApiConfig: DetectHttpApiConflictsRequestRestApiConfig,
      routeId: 'string',
    };
  }

  validate() {
    if(this.restApiConfig && typeof (this.restApiConfig as any).validate === 'function') {
      (this.restApiConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

