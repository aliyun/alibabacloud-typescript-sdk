// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsDelegate extends $dara.Model {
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbortPercentage extends $dara.Model {
  /**
   * @remarks
   * The percentage of requests to abort with the specified error code, in decimals.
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbort extends $dara.Model {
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
   * The percentage of requests to abort with the specified error code.
   */
  percentage?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbortPercentage;
  static names(): { [key: string]: string } {
    return {
      httpStatus: 'HttpStatus',
      percentage: 'Percentage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      httpStatus: 'number',
      percentage: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbortPercentage,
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelayPercentage extends $dara.Model {
  /**
   * @remarks
   * The percentage of requests to which the delay is injected, in decimals.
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelay extends $dara.Model {
  /**
   * @remarks
   * The fixed delay duration.
   * 
   * @example
   * 5s
   */
  fixedDelay?: string;
  /**
   * @remarks
   * The percentage of requests to which the delay is injected.
   */
  percentage?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelayPercentage;
  static names(): { [key: string]: string } {
    return {
      fixedDelay: 'FixedDelay',
      percentage: 'Percentage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fixedDelay: 'string',
      percentage: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelayPercentage,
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFault extends $dara.Model {
  /**
   * @remarks
   * Aborts a request in advance with a specified error code.
   */
  abort?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbort;
  /**
   * @remarks
   * The delay settings.
   */
  delay?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelay;
  static names(): { [key: string]: string } {
    return {
      abort: 'Abort',
      delay: 'Delay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abort: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultAbort,
      delay: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFaultDelay,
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsHTTPRedirect extends $dara.Model {
  /**
   * @remarks
   * The value used to overwrite the `Authority/Host` part of the URL during redirection.
   * 
   * @example
   * newratings.default.svc.cluster.local
   */
  authority?: string;
  /**
   * @remarks
   * The HTTP status code to use in the redirection response. The default response code is 301.
   * 
   * @example
   * 301
   */
  redirectCode?: number;
  /**
   * @remarks
   * The value used to overwrite the path of the URL during redirection.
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirror extends $dara.Model {
  /**
   * @remarks
   * The name of the service in the service registry.
   * 
   * @example
   * reviews.default.svc.cluster.local
   */
  host?: string;
  /**
   * @remarks
   * The name of the subset in the service.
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirrorPercentage extends $dara.Model {
  /**
   * @remarks
   * The percentage of traffic to mirror, in decimals.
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetriesRetryRemoteLocalities extends $dara.Model {
  /**
   * @remarks
   * A flag that specifies whether to retry requests to other localities. Valid values:
   * 
   * - `true`: Retries requests to other localities.
   * 
   * - `false`: Does not retry requests to other localities.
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetries extends $dara.Model {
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
   * The timeout period for each retry of a given request. Example: `5s`.
   * 
   * @example
   * 5s
   */
  perTryTimeout?: string;
  /**
   * @remarks
   * The condition that triggers a retry. Example: `connect-failure,refused-stream,503`.
   * 
   * @example
   * connect-failure,refused-stream,503
   */
  retryOn?: string;
  /**
   * @remarks
   * A flag that specifies whether to retry requests to other localities.
   */
  retryRemoteLocalities?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetriesRetryRemoteLocalities;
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
      retryRemoteLocalities: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetriesRetryRemoteLocalities,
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRewrite extends $dara.Model {
  /**
   * @remarks
   * The value used to rewrite the Authority or Host header.
   * 
   * @example
   * newratings.default.svc.cluster.local
   */
  authority?: string;
  /**
   * @remarks
   * The value used to rewrite the path or prefix of the URI.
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

export class CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptions extends $dara.Model {
  /**
   * @remarks
   * The virtual service to which traffic is delegated.
   */
  delegate?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsDelegate;
  /**
   * @remarks
   * The fault injection settings.
   */
  fault?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFault;
  /**
   * @remarks
   * The HTTP redirection.
   */
  HTTPRedirect?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsHTTPRedirect;
  /**
   * @remarks
   * Mirrors HTTP traffic to another destination in addition to forwarding the requests to the intended destination.
   */
  mirror?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirror;
  /**
   * @remarks
   * The percentage of traffic to mirror.
   */
  mirrorPercentage?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirrorPercentage;
  /**
   * @remarks
   * The request retry configuration.
   */
  retries?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetries;
  /**
   * @remarks
   * The request rewrite rule.
   */
  rewrite?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRewrite;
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
      delegate: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsDelegate,
      fault: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsFault,
      HTTPRedirect: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsHTTPRedirect,
      mirror: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirror,
      mirrorPercentage: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsMirrorPercentage,
      retries: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRetries,
      rewrite: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptionsRewrite,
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

export class CreateIstioGatewayRoutesRequestGatewayRouteMatchRequestHeaders extends $dara.Model {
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

export class CreateIstioGatewayRoutesRequestGatewayRouteMatchRequestTLSMatchAttributes extends $dara.Model {
  /**
   * @remarks
   * The list of SNI values.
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

export class CreateIstioGatewayRoutesRequestGatewayRouteMatchRequestURI extends $dara.Model {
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
   * The matching mode for the route rule. Valid values:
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

export class CreateIstioGatewayRoutesRequestGatewayRouteMatchRequest extends $dara.Model {
  /**
   * @remarks
   * The list of request headers to match.
   */
  headers?: CreateIstioGatewayRoutesRequestGatewayRouteMatchRequestHeaders[];
  /**
   * @remarks
   * The list of Layer 4 destination ports.
   */
  ports?: number[];
  /**
   * @remarks
   * The list of TLS connection matching attributes.
   */
  TLSMatchAttributes?: CreateIstioGatewayRoutesRequestGatewayRouteMatchRequestTLSMatchAttributes[];
  /**
   * @remarks
   * The URI matching rule.
   */
  URI?: CreateIstioGatewayRoutesRequestGatewayRouteMatchRequestURI;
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
      headers: { 'type': 'array', 'itemType': CreateIstioGatewayRoutesRequestGatewayRouteMatchRequestHeaders },
      ports: { 'type': 'array', 'itemType': 'number' },
      TLSMatchAttributes: { 'type': 'array', 'itemType': CreateIstioGatewayRoutesRequestGatewayRouteMatchRequestTLSMatchAttributes },
      URI: CreateIstioGatewayRoutesRequestGatewayRouteMatchRequestURI,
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

export class CreateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestinationPort extends $dara.Model {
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

export class CreateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestination extends $dara.Model {
  /**
   * @remarks
   * The name of the service in the service registry.
   * 
   * @example
   * reviews
   */
  host?: string;
  /**
   * @remarks
   * The port.
   */
  port?: CreateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestinationPort;
  /**
   * @remarks
   * The name of the subset in the service.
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
      port: CreateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestinationPort,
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

export class CreateIstioGatewayRoutesRequestGatewayRouteRouteDestinations extends $dara.Model {
  /**
   * @remarks
   * The destination that uniquely identifies the service instance to which requests or connections are forwarded.
   */
  destination?: CreateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestination;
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
      destination: CreateIstioGatewayRoutesRequestGatewayRouteRouteDestinationsDestination,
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

export class CreateIstioGatewayRoutesRequestGatewayRoute extends $dara.Model {
  /**
   * @remarks
   * The list of requested domain names.
   */
  domains?: string[];
  /**
   * @remarks
   * The advanced options for HTTP routing.
   */
  HTTPAdvancedOptions?: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptions;
  /**
   * @remarks
   * The route matching rule.
   */
  matchRequest?: CreateIstioGatewayRoutesRequestGatewayRouteMatchRequest;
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
   * A JSON string that corresponds to the three route types in a virtual service. It provides an entry point for advanced configurations. These configurations overwrite the settings of RouteName, RouteType, MatchRequest, and HTTPAdvancedOptions.
   * 
   * @example
   * {
   *   "http": {
   *     "route": [
   *       {
   *         "destination": {
   *           "host": "httpbin"
   *         }
   *       }
   *     ],
   *     "name": "httpbin",
   *     "match": [
   *       {
   *         "uri": {
   *           "prefix": "/"
   *         }
   *       }
   *     ],
   *     "fault": {
   *       "delay": {
   *         "fixedDelay": "2s",
   *         "percentage": {
   *           "value": 70
   *         }
   *       }
   *     }
   *   }
   * }
   */
  rawVSRoute?: any;
  /**
   * @remarks
   * The list of weighted destinations for the Layer 4 routing rule.
   */
  routeDestinations?: CreateIstioGatewayRoutesRequestGatewayRouteRouteDestinations[];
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
      HTTPAdvancedOptions: CreateIstioGatewayRoutesRequestGatewayRouteHTTPAdvancedOptions,
      matchRequest: CreateIstioGatewayRoutesRequestGatewayRouteMatchRequest,
      namespace: 'string',
      rawVSRoute: 'any',
      routeDestinations: { 'type': 'array', 'itemType': CreateIstioGatewayRoutesRequestGatewayRouteRouteDestinations },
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

export class CreateIstioGatewayRoutesRequest extends $dara.Model {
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
  gatewayRoute?: CreateIstioGatewayRoutesRequestGatewayRoute;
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
   * The priority of the route. A smaller integer indicates a higher priority.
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
   * - `0`: online.
   * 
   * - `1`: offline.
   * 
   * - `2`: creation or update error.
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
      gatewayRoute: CreateIstioGatewayRoutesRequestGatewayRoute,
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

