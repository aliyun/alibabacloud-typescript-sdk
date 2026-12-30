// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Backend } from "./Backend";
import { HttpRouteMatch } from "./HttpRouteMatch";
import { HttpApiPolicyConfigs } from "./HttpApiPolicyConfigs";


export class HttpRouteDfpConfig extends $dara.Model {
  /**
   * @remarks
   * The ExtProc gRPC service ID.
   * 
   * @example
   * svc-cr8k0udlhtgt80sh7png
   */
  serviceId?: string;
  static names(): { [key: string]: string } {
    return {
      serviceId: 'serviceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      serviceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpRouteDomainInfos extends $dara.Model {
  /**
   * @remarks
   * The domain name ID.
   * 
   * @example
   * d-cr3v7dllhtgi9s***
   */
  domainId?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * itemcenter.dev
   */
  name?: string;
  /**
   * @remarks
   * The domain name protocol.
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      domainId: 'domainId',
      name: 'name',
      protocol: 'protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainId: 'string',
      name: 'string',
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

export class HttpRouteEnvironmentInfoGatewayInfo extends $dara.Model {
  /**
   * @remarks
   * The gateway instance edition. Valid values: Professional, Serverless, MultiTenantServerless, and Unknown.
   * 
   * @example
   * MultiTenantServerless
   */
  gatewayEdition?: string;
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * gw-cqoohqtlh***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The gateway name.
   * 
   * @example
   * itemcenter-gateway
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayEdition: 'gatewayEdition',
      gatewayId: 'gatewayId',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayEdition: 'string',
      gatewayId: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpRouteEnvironmentInfoPublishedDomains extends $dara.Model {
  /**
   * @remarks
   * The domain name ID. This field is not returned when it cannot be mapped to an existing domain name record.
   * 
   * @example
   * d-xxx
   */
  domainId?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * www.example.com
   */
  name?: string;
  /**
   * @remarks
   * The network type. Valid values: Internet and Intranet. This field is returned only for the default domain names of the environment.
   * 
   * @example
   * Internet
   */
  networkType?: string;
  /**
   * @remarks
   * The access protocol. Valid values: HTTP and HTTPS.
   * 
   * @example
   * HTTPS
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      domainId: 'domainId',
      name: 'name',
      networkType: 'networkType',
      protocol: 'protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainId: 'string',
      name: 'string',
      networkType: 'string',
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

export class HttpRouteEnvironmentInfoSubDomains extends $dara.Model {
  /**
   * @remarks
   * The domain name ID.
   * 
   * @example
   * d-cqu19hdlhtgjuv4***
   */
  domainId?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * env-crmic3llht***-cn-hangzhou-vpc.alicloudapi.com
   */
  name?: string;
  /**
   * @remarks
   * The domain name access type.
   * 
   * @example
   * Internet
   */
  networkType?: string;
  /**
   * @remarks
   * The domain name protocol.
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      domainId: 'domainId',
      name: 'name',
      networkType: 'networkType',
      protocol: 'protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainId: 'string',
      name: 'string',
      networkType: 'string',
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

export class HttpRouteEnvironmentInfo extends $dara.Model {
  /**
   * @remarks
   * The alias of the environment name.
   * 
   * @example
   * Product center staging environment
   */
  alias?: string;
  /**
   * @remarks
   * The environment ID.
   * 
   * @example
   * env-crhq1u5lhtgju***
   */
  environmentId?: string;
  /**
   * @remarks
   * The gateway information.
   */
  gatewayInfo?: HttpRouteEnvironmentInfoGatewayInfo;
  /**
   * @remarks
   * The environment name.
   * 
   * @example
   * itemcenter-pre
   */
  name?: string;
  /**
   * @remarks
   * The actually published domain names of the current route. This field is returned only for HTTP and WebSocket API routes. An empty array indicates that no domain names are published. If this field is not returned, it indicates that the information cannot be obtained.
   */
  publishedDomains?: HttpRouteEnvironmentInfoPublishedDomains[];
  /**
   * @remarks
   * The list of default second-level domain names of the environment.
   */
  subDomains?: HttpRouteEnvironmentInfoSubDomains[];
  /**
   * @remarks
   * Specifies whether to display only the successfully published default domain names of the environment. If set to true, the absence of a default domain name indicates that no default entry is currently published. If this field is not returned, the original semantics of environment candidate domain names apply.
   * 
   * @example
   * true
   */
  subDomainsPublished?: boolean;
  static names(): { [key: string]: string } {
    return {
      alias: 'alias',
      environmentId: 'environmentId',
      gatewayInfo: 'gatewayInfo',
      name: 'name',
      publishedDomains: 'publishedDomains',
      subDomains: 'subDomains',
      subDomainsPublished: 'subDomainsPublished',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      environmentId: 'string',
      gatewayInfo: HttpRouteEnvironmentInfoGatewayInfo,
      name: 'string',
      publishedDomains: { 'type': 'array', 'itemType': HttpRouteEnvironmentInfoPublishedDomains },
      subDomains: { 'type': 'array', 'itemType': HttpRouteEnvironmentInfoSubDomains },
      subDomainsPublished: 'boolean',
    };
  }

  validate() {
    if(this.gatewayInfo && typeof (this.gatewayInfo as any).validate === 'function') {
      (this.gatewayInfo as any).validate();
    }
    if(Array.isArray(this.publishedDomains)) {
      $dara.Model.validateArray(this.publishedDomains);
    }
    if(Array.isArray(this.subDomains)) {
      $dara.Model.validateArray(this.subDomains);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpRouteMcpServerInfoMcpRouteConfig extends $dara.Model {
  /**
   * @remarks
   * The URI path exposed by the MCP route.
   * 
   * @example
   * /mcp
   */
  exposedUriPath?: string;
  /**
   * @remarks
   * The MCP protocol type.
   * 
   * @example
   * SSE
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      exposedUriPath: 'exposedUriPath',
      protocol: 'protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exposedUriPath: 'string',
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

export class HttpRouteMcpServerInfo extends $dara.Model {
  /**
   * @remarks
   * The creation type.
   * 
   * @example
   * Nacos
   */
  createFromType?: string;
  /**
   * @remarks
   * The Nacos instance ID.
   * 
   * @example
   * import-001
   */
  importInstanceId?: string;
  /**
   * @remarks
   * The Nacos MCP server ID.
   * 
   * @example
   * mcp-002
   */
  importMcpServerId?: string;
  /**
   * @remarks
   * The Nacos namespace.
   * 
   * @example
   * default
   */
  importNamespace?: string;
  /**
   * @remarks
   * The MCP route information.
   */
  mcpRouteConfig?: HttpRouteMcpServerInfoMcpRouteConfig;
  /**
   * @remarks
   * The MCP server metadata configuration.
   * 
   * @example
   * {\"config\":{}}
   */
  mcpServerConfig?: string;
  static names(): { [key: string]: string } {
    return {
      createFromType: 'createFromType',
      importInstanceId: 'importInstanceId',
      importMcpServerId: 'importMcpServerId',
      importNamespace: 'importNamespace',
      mcpRouteConfig: 'mcpRouteConfig',
      mcpServerConfig: 'mcpServerConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createFromType: 'string',
      importInstanceId: 'string',
      importMcpServerId: 'string',
      importNamespace: 'string',
      mcpRouteConfig: HttpRouteMcpServerInfoMcpRouteConfig,
      mcpServerConfig: 'string',
    };
  }

  validate() {
    if(this.mcpRouteConfig && typeof (this.mcpRouteConfig as any).validate === 'function') {
      (this.mcpRouteConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HttpRoute extends $dara.Model {
  /**
   * @remarks
   * The backend service.
   */
  backend?: Backend;
  /**
   * @remarks
   * Specifies whether the route is a built-in system route.
   * 
   * @example
   * true
   */
  builtin?: string;
  /**
   * @remarks
   * The creation time, in milliseconds.
   * 
   * @example
   * 1726649310593
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The reason for the last deployment failure.
   * 
   * @example
   * service not found
   */
  deployErrorMessage?: string;
  /**
   * @remarks
   * The deployment status.
   * 
   * @example
   * Deployed
   */
  deployStatus?: string;
  /**
   * @remarks
   * The route description.
   * 
   * @example
   * Product center staging route
   */
  description?: string;
  /**
   * @remarks
   * The ExtProc service selection mounted to the fixed dynamic forwarding route. This field is not returned when there is no matching binding.
   */
  dfpConfig?: HttpRouteDfpConfig;
  /**
   * @remarks
   * The list of domain name information.
   */
  domainInfos?: HttpRouteDomainInfos[];
  /**
   * @remarks
   * The environment context of the routing.
   */
  environmentInfo?: HttpRouteEnvironmentInfo;
  /**
   * @remarks
   * The routing publish status.
   */
  gatewayStatus?: { [key: string]: string };
  /**
   * @remarks
   * The matching rules for the route.
   */
  match?: HttpRouteMatch;
  /**
   * @remarks
   * The MCP service information.
   */
  mcpServerInfo?: HttpRouteMcpServerInfo;
  /**
   * @remarks
   * The route name.
   * 
   * @example
   * itemcenter-pre-route
   */
  name?: string;
  /**
   * @remarks
   * The saved inline policies returned by GetHttpApiRoute and ListHttpApiRoutes. Draft modifications take effect after the next successful publication.
   */
  policyConfigs?: HttpApiPolicyConfigs[];
  /**
   * @remarks
   * The version of the current policy list returned by GetHttpApiRoute. Pass this value to expectedPolicyRevision when updating.
   * 
   * @example
   * 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
   */
  policyRevision?: string;
  /**
   * @remarks
   * The HTTP API route ID.
   * 
   * @example
   * hr-crf5l7tlhtgp91t***
   */
  routeId?: string;
  /**
   * @remarks
   * The update time, in milliseconds.
   * 
   * @example
   * 1726819895636
   */
  updateTimestamp?: number;
  static names(): { [key: string]: string } {
    return {
      backend: 'backend',
      builtin: 'builtin',
      createTimestamp: 'createTimestamp',
      deployErrorMessage: 'deployErrorMessage',
      deployStatus: 'deployStatus',
      description: 'description',
      dfpConfig: 'dfpConfig',
      domainInfos: 'domainInfos',
      environmentInfo: 'environmentInfo',
      gatewayStatus: 'gatewayStatus',
      match: 'match',
      mcpServerInfo: 'mcpServerInfo',
      name: 'name',
      policyConfigs: 'policyConfigs',
      policyRevision: 'policyRevision',
      routeId: 'routeId',
      updateTimestamp: 'updateTimestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backend: Backend,
      builtin: 'string',
      createTimestamp: 'number',
      deployErrorMessage: 'string',
      deployStatus: 'string',
      description: 'string',
      dfpConfig: HttpRouteDfpConfig,
      domainInfos: { 'type': 'array', 'itemType': HttpRouteDomainInfos },
      environmentInfo: HttpRouteEnvironmentInfo,
      gatewayStatus: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      match: HttpRouteMatch,
      mcpServerInfo: HttpRouteMcpServerInfo,
      name: 'string',
      policyConfigs: { 'type': 'array', 'itemType': HttpApiPolicyConfigs },
      policyRevision: 'string',
      routeId: 'string',
      updateTimestamp: 'number',
    };
  }

  validate() {
    if(this.backend && typeof (this.backend as any).validate === 'function') {
      (this.backend as any).validate();
    }
    if(this.dfpConfig && typeof (this.dfpConfig as any).validate === 'function') {
      (this.dfpConfig as any).validate();
    }
    if(Array.isArray(this.domainInfos)) {
      $dara.Model.validateArray(this.domainInfos);
    }
    if(this.environmentInfo && typeof (this.environmentInfo as any).validate === 'function') {
      (this.environmentInfo as any).validate();
    }
    if(this.gatewayStatus) {
      $dara.Model.validateMap(this.gatewayStatus);
    }
    if(this.match && typeof (this.match as any).validate === 'function') {
      (this.match as any).validate();
    }
    if(this.mcpServerInfo && typeof (this.mcpServerInfo as any).validate === 'function') {
      (this.mcpServerInfo as any).validate();
    }
    if(Array.isArray(this.policyConfigs)) {
      $dara.Model.validateArray(this.policyConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

