// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsDelegate extends $dara.Model {
  /**
   * @remarks
   * The name.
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
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      namespace: 'Namespace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      namespace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbortPercentage extends $dara.Model {
  /**
   * @remarks
   * The percentage of requests to be aborted with the specified error code. The value is a decimal.
   * 
   * @example
   * 0.1
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbort extends $dara.Model {
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 400
   */
  httpStatus?: number;
  /**
   * @remarks
   * The percentage of requests to be aborted with the specified error code.
   */
  percentage?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbortPercentage;
  static names(): { [key: string]: string } {
    return {
      httpStatus: 'HttpStatus',
      percentage: 'Percentage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      httpStatus: 'number',
      percentage: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbortPercentage,
    };
  }

  validate() {
    if(this.percentage && typeof (this.percentage as any).validate === 'function') {
      (this.percentage as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelayPercentage extends $dara.Model {
  /**
   * @remarks
   * The percentage of requests to which the delay is injected. The value is a decimal.
   * 
   * @example
   * 0.1
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelay extends $dara.Model {
  /**
   * @remarks
   * The fixed delay time.
   * 
   * @example
   * 5s
   */
  fixedDelay?: string;
  /**
   * @remarks
   * The percentage of requests to which the delay is injected.
   */
  percentage?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelayPercentage;
  static names(): { [key: string]: string } {
    return {
      fixedDelay: 'FixedDelay',
      percentage: 'Percentage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fixedDelay: 'string',
      percentage: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelayPercentage,
    };
  }

  validate() {
    if(this.percentage && typeof (this.percentage as any).validate === 'function') {
      (this.percentage as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFault extends $dara.Model {
  /**
   * @remarks
   * Aborts a request with a specified error code in advance.
   */
  abort?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbort;
  /**
   * @remarks
   * The delay settings.
   */
  delay?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelay;
  static names(): { [key: string]: string } {
    return {
      abort: 'Abort',
      delay: 'Delay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abort: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbort,
      delay: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelay,
    };
  }

  validate() {
    if(this.abort && typeof (this.abort as any).validate === 'function') {
      (this.abort as any).validate();
    }
    if(this.delay && typeof (this.delay as any).validate === 'function') {
      (this.delay as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsHTTPRedirect extends $dara.Model {
  /**
   * @remarks
   * The value to be used to overwrite the authority or host of the URL during redirection.
   * 
   * @example
   * newratings.default.svc.cluster.local
   */
  authority?: string;
  /**
   * @remarks
   * The HTTP status code to be used in the redirection response. The default status code is 301.
   * 
   * @example
   * 301
   */
  redirectCode?: number;
  /**
   * @remarks
   * The value to be used to overwrite the path of the URL during redirection.
   * 
   * @example
   * /v1/getProductRatings
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      authority: 'Authority',
      redirectCode: 'RedirectCode',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authority: 'string',
      redirectCode: 'number',
      uri: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirror extends $dara.Model {
  /**
   * @remarks
   * The name of the service in the registry.
   * 
   * @example
   * reviews.default.svc.cluster.local
   */
  host?: string;
  /**
   * @remarks
   * The name of the subset of the service.
   * 
   * @example
   * v1
   */
  subset?: string;
  static names(): { [key: string]: string } {
    return {
      host: 'Host',
      subset: 'Subset',
    };
  }

  static types(): { [key: string]: any } {
    return {
      host: 'string',
      subset: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirrorPercentage extends $dara.Model {
  /**
   * @remarks
   * The percentage of traffic to be mirrored. The value is a decimal.
   * 
   * @example
   * 0.2
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetriesRetryRemoteLocalities extends $dara.Model {
  /**
   * @remarks
   * The flag that specifies whether to retry the request to other locations. Valid values:
   * 
   * - `true`: Retries the request to other locations.
   * 
   * - `false`: Does not retry the request to other locations.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  value?: boolean;
  static names(): { [key: string]: string } {
    return {
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      value: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetries extends $dara.Model {
  /**
   * @remarks
   * The number of retries allowed for a given request.
   * 
   * @example
   * 3
   */
  attempts?: number;
  /**
   * @remarks
   * The timeout period for each retry.
   * 
   * @example
   * 2s
   */
  perTryTimeout?: string;
  /**
   * @remarks
   * The flag that specifies whether to retry the request to other locations. Example: `connect-failure,refused-stream,503`.
   * 
   * @example
   * connect-failure,refused-stream,503
   */
  retryOn?: string;
  /**
   * @remarks
   * The flag that specifies whether to retry the request to other locations.
   */
  retryRemoteLocalities?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetriesRetryRemoteLocalities;
  static names(): { [key: string]: string } {
    return {
      attempts: 'Attempts',
      perTryTimeout: 'PerTryTimeout',
      retryOn: 'RetryOn',
      retryRemoteLocalities: 'RetryRemoteLocalities',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attempts: 'number',
      perTryTimeout: 'string',
      retryOn: 'string',
      retryRemoteLocalities: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetriesRetryRemoteLocalities,
    };
  }

  validate() {
    if(this.retryRemoteLocalities && typeof (this.retryRemoteLocalities as any).validate === 'function') {
      (this.retryRemoteLocalities as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRewrite extends $dara.Model {
  /**
   * @remarks
   * The value to be used to overwrite the authority or host header.
   * 
   * @example
   * newratings.default.svc.cluster.local
   */
  authority?: string;
  /**
   * @remarks
   * The value to be used to overwrite the path or prefix of the URI.
   * 
   * @example
   * /v1/getProductRatings
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      authority: 'Authority',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authority: 'string',
      uri: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptions extends $dara.Model {
  /**
   * @remarks
   * The delegate virtual service.
   */
  delegate?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsDelegate;
  /**
   * @remarks
   * The fault injection settings.
   */
  fault?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFault;
  /**
   * @remarks
   * The HTTP redirection.
   */
  HTTPRedirect?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsHTTPRedirect;
  /**
   * @remarks
   * Mirrors HTTP traffic to another destination in addition to forwarding the requests to the intended destination.
   */
  mirror?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirror;
  /**
   * @remarks
   * The percentage of traffic to be mirrored.
   */
  mirrorPercentage?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirrorPercentage;
  /**
   * @remarks
   * The configurations for request retries.
   */
  retries?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetries;
  /**
   * @remarks
   * The virtual service to be rewritten.
   */
  rewrite?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRewrite;
  /**
   * @remarks
   * The timeout period.
   * 
   * @example
   * 5s
   */
  timeout?: string;
  static names(): { [key: string]: string } {
    return {
      delegate: 'Delegate',
      fault: 'Fault',
      HTTPRedirect: 'HTTPRedirect',
      mirror: 'Mirror',
      mirrorPercentage: 'MirrorPercentage',
      retries: 'Retries',
      rewrite: 'Rewrite',
      timeout: 'Timeout',
    };
  }

  static types(): { [key: string]: any } {
    return {
      delegate: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsDelegate,
      fault: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFault,
      HTTPRedirect: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsHTTPRedirect,
      mirror: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirror,
      mirrorPercentage: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirrorPercentage,
      retries: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetries,
      rewrite: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRewrite,
      timeout: 'string',
    };
  }

  validate() {
    if(this.delegate && typeof (this.delegate as any).validate === 'function') {
      (this.delegate as any).validate();
    }
    if(this.fault && typeof (this.fault as any).validate === 'function') {
      (this.fault as any).validate();
    }
    if(this.HTTPRedirect && typeof (this.HTTPRedirect as any).validate === 'function') {
      (this.HTTPRedirect as any).validate();
    }
    if(this.mirror && typeof (this.mirror as any).validate === 'function') {
      (this.mirror as any).validate();
    }
    if(this.mirrorPercentage && typeof (this.mirrorPercentage as any).validate === 'function') {
      (this.mirrorPercentage as any).validate();
    }
    if(this.retries && typeof (this.retries as any).validate === 'function') {
      (this.retries as any).validate();
    }
    if(this.rewrite && typeof (this.rewrite as any).validate === 'function') {
      (this.rewrite as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequestHeaders extends $dara.Model {
  /**
   * @remarks
   * The content to match in the header.
   * 
   * @example
   * v1
   */
  matchingContent?: string;
  /**
   * @remarks
   * The matching mode for the header value. Valid values:
   * 
   * - `exact`: exact match.
   * 
   * - `prefix`: prefix match.
   * 
   * - `regex`: regular expression match.
   * 
   * @example
   * exact
   */
  matchingMode?: string;
  /**
   * @remarks
   * The key of the header to match.
   * 
   * @example
   * x-request-id
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      matchingContent: 'MatchingContent',
      matchingMode: 'MatchingMode',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      matchingContent: 'string',
      matchingMode: 'string',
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

export class UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequestTLSMatchAttributes extends $dara.Model {
  /**
   * @remarks
   * The list of Server Name Indication (SNI) values.
   */
  SNIHosts?: string[];
  /**
   * @remarks
   * The TLS port.
   * 
   * @example
   * 443
   */
  TLSPort?: number;
  static names(): { [key: string]: string } {
    return {
      SNIHosts: 'SNIHosts',
      TLSPort: 'TLSPort',
    };
  }

  static types(): { [key: string]: any } {
    return {
      SNIHosts: { 'type': 'array', 'itemType': 'string' },
      TLSPort: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.SNIHosts)) {
      $dara.Model.validateArray(this.SNIHosts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequestURI extends $dara.Model {
  /**
   * @remarks
   * The content to match.
   * 
   * @example
   * /ratings/v2/
   */
  matchingContent?: string;
  /**
   * @remarks
   * The matching mode for the routing rule. Valid values:
   * 
   * - `exact`: exact match.
   * 
   * - `prefix`: prefix match.
   * 
   * - `regex`: regular expression match.
   * 
   * @example
   * prefix
   */
  matchingMode?: string;
  static names(): { [key: string]: string } {
    return {
      matchingContent: 'MatchingContent',
      matchingMode: 'MatchingMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      matchingContent: 'string',
      matchingMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequest extends $dara.Model {
  /**
   * @remarks
   * The list of request headers to match.
   */
  headers?: UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequestHeaders[];
  /**
   * @remarks
   * The list of ports.
   */
  ports?: number[];
  /**
   * @remarks
   * The list of Transport Layer Security (TLS) connection matching attributes.
   */
  TLSMatchAttributes?: UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequestTLSMatchAttributes[];
  /**
   * @remarks
   * The URI matching rules.
   */
  URI?: UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequestURI;
  static names(): { [key: string]: string } {
    return {
      headers: 'Headers',
      ports: 'Ports',
      TLSMatchAttributes: 'TLSMatchAttributes',
      URI: 'URI',
    };
  }

  static types(): { [key: string]: any } {
    return {
      headers: { 'type': 'array', 'itemType': UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequestHeaders },
      ports: { 'type': 'array', 'itemType': 'number' },
      TLSMatchAttributes: { 'type': 'array', 'itemType': UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequestTLSMatchAttributes },
      URI: UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequestURI,
    };
  }

  validate() {
    if(Array.isArray(this.headers)) {
      $dara.Model.validateArray(this.headers);
    }
    if(Array.isArray(this.ports)) {
      $dara.Model.validateArray(this.ports);
    }
    if(Array.isArray(this.TLSMatchAttributes)) {
      $dara.Model.validateArray(this.TLSMatchAttributes);
    }
    if(this.URI && typeof (this.URI as any).validate === 'function') {
      (this.URI as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestinationPort extends $dara.Model {
  /**
   * @remarks
   * The port number.
   * 
   * @example
   * 80
   */
  number?: number;
  static names(): { [key: string]: string } {
    return {
      number: 'Number',
    };
  }

  static types(): { [key: string]: any } {
    return {
      number: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestination extends $dara.Model {
  /**
   * @remarks
   * The name of the service in the registry.
   * 
   * @example
   * reviews
   */
  host?: string;
  /**
   * @remarks
   * The port of the destination service.
   * 
   * > You do not need to specify this parameter if the destination service has only one port. If the destination service has multiple ports, you must specify a port number.
   */
  port?: UpdateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestinationPort;
  /**
   * @remarks
   * The name of the subset of the service.
   * 
   * @example
   * v1
   */
  subset?: string;
  static names(): { [key: string]: string } {
    return {
      host: 'Host',
      port: 'Port',
      subset: 'Subset',
    };
  }

  static types(): { [key: string]: any } {
    return {
      host: 'string',
      port: UpdateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestinationPort,
      subset: 'string',
    };
  }

  validate() {
    if(this.port && typeof (this.port as any).validate === 'function') {
      (this.port as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRouteRouteDestinations extends $dara.Model {
  /**
   * @remarks
   * The destination that uniquely identifies the service instance to which requests or connections are forwarded.
   */
  destination?: UpdateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestination;
  /**
   * @remarks
   * The weight of the service subset.
   * 
   * @example
   * 80
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      destination: 'Destination',
      weight: 'Weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      destination: UpdateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestination,
      weight: 'number',
    };
  }

  validate() {
    if(this.destination && typeof (this.destination as any).validate === 'function') {
      (this.destination as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequestGatewayRoute extends $dara.Model {
  /**
   * @remarks
   * The list of domain names for the request.
   */
  domains?: string[];
  /**
   * @remarks
   * The advanced settings for HTTP routing.
   */
  HTTPAdvancedOptions?: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptions;
  /**
   * @remarks
   * The route matching rules.
   */
  matchRequest?: UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequest;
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
   * The raw YAML of the virtual service, which is serialized into a JSON string.
   * 
   * @example
   * {}
   */
  rawVSRoute?: any;
  /**
   * @remarks
   * The list of weighted destinations for the Layer 4 routing rule.
   */
  routeDestinations?: UpdateIstioGatewayRoutesRequestGatewayRouteRouteDestinations[];
  /**
   * @remarks
   * The name of the route.
   * 
   * @example
   * reviews-v2-routes
   */
  routeName?: string;
  /**
   * @remarks
   * The route type. Valid values: `HTTP`, `TLS`, and `TCP`.
   * 
   * @example
   * HTTP
   */
  routeType?: string;
  static names(): { [key: string]: string } {
    return {
      domains: 'Domains',
      HTTPAdvancedOptions: 'HTTPAdvancedOptions',
      matchRequest: 'MatchRequest',
      namespace: 'Namespace',
      rawVSRoute: 'RawVSRoute',
      routeDestinations: 'RouteDestinations',
      routeName: 'RouteName',
      routeType: 'RouteType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domains: { 'type': 'array', 'itemType': 'string' },
      HTTPAdvancedOptions: UpdateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptions,
      matchRequest: UpdateIstioGatewayRoutesRequestGatewayRouteMatchRequest,
      namespace: 'string',
      rawVSRoute: 'any',
      routeDestinations: { 'type': 'array', 'itemType': UpdateIstioGatewayRoutesRequestGatewayRouteRouteDestinations },
      routeName: 'string',
      routeType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.domains)) {
      $dara.Model.validateArray(this.domains);
    }
    if(this.HTTPAdvancedOptions && typeof (this.HTTPAdvancedOptions as any).validate === 'function') {
      (this.HTTPAdvancedOptions as any).validate();
    }
    if(this.matchRequest && typeof (this.matchRequest as any).validate === 'function') {
      (this.matchRequest as any).validate();
    }
    if(Array.isArray(this.routeDestinations)) {
      $dara.Model.validateArray(this.routeDestinations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIstioGatewayRoutesRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the route.
   * 
   * @example
   * demo route
   */
  description?: string;
  /**
   * @remarks
   * The information about the gateway route.
   */
  gatewayRoute?: UpdateIstioGatewayRoutesRequestGatewayRoute;
  /**
   * @remarks
   * The name of the ASM gateway.
   * 
   * @example
   * ingressgateway
   */
  istioGatewayName?: string;
  /**
   * @remarks
   * The route priority. The value is an integer. A smaller value indicates a higher priority.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The ID of the ASM instance.
   * 
   * This parameter is required.
   * 
   * @example
   * c08ba3fd1e6484b0f8cc1ad8fe10d****
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * The status of the gateway route. Valid values:
   * 
   * - `0`: The gateway route is in service.
   * 
   * - `1`: The gateway route is unpublished.
   * 
   * - `2`: An error occurred when the gateway route was created or updated.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      gatewayRoute: 'GatewayRoute',
      istioGatewayName: 'IstioGatewayName',
      priority: 'Priority',
      serviceMeshId: 'ServiceMeshId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      gatewayRoute: UpdateIstioGatewayRoutesRequestGatewayRoute,
      istioGatewayName: 'string',
      priority: 'number',
      serviceMeshId: 'string',
      status: 'number',
    };
  }

  validate() {
    if(this.gatewayRoute && typeof (this.gatewayRoute as any).validate === 'function') {
      (this.gatewayRoute as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

