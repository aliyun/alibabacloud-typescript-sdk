// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateServerGroupAttributeRequestConnectionDrainConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable connection draining.
   * 
   * - **true**: enables connection draining.
   * - **false**: disables connection draining.
   * 
   * @example
   * false
   */
  connectionDrainEnabled?: boolean;
  /**
   * @remarks
   * The connection draining timeout period.
   * 
   * Valid values: **0** to **900**.
   * 
   * @example
   * 300
   */
  connectionDrainTimeout?: number;
  static names(): { [key: string]: string } {
    return {
      connectionDrainEnabled: 'ConnectionDrainEnabled',
      connectionDrainTimeout: 'ConnectionDrainTimeout',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionDrainEnabled: 'boolean',
      connectionDrainTimeout: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateServerGroupAttributeRequestConnectionSettings extends $dara.Model {
  /**
   * @remarks
   * The name of the supported setting. Maximum length: 256 characters. Valid values: 
   * - **RequestTimeout**: The request timeout period. This specifies the timeout period for Application Load Balancer (ALB) to read a response from the backend server. This timeout period applies only between two consecutive read operations, not the entire response transmission procedure. If the backend server does not respond within the timeout period, the load balancer stops waiting and returns an HTTP 504 error code to the client.
   * 
   * > You can apply for a quota increase to extend the request timeout period to a maximum of 3,600 seconds.
   * 
   * @example
   * RequestTimeout
   */
  key?: string;
  /**
   * @remarks
   * The value of the setting. Maximum length: 1,024 characters. Valid values: 
   * - **RequestTimeout**: 1 to 600. Unit: seconds. Default value: the request timeout period at the listener level.
   * 
   * @example
   * 600
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateServerGroupAttributeRequestHealthCheckConfig extends $dara.Model {
  /**
   * @remarks
   * The list of normal status codes for health checks.
   */
  healthCheckCodes?: string[];
  /**
   * @remarks
   * The port of the backend server for the health check.
   * 
   * Valid values: **0** to **65535**.
   * 
   * A value of **0** indicates that the port of the backend server is used for the health check.
   * 
   * > The parameter settings take effect only when **HealthCheckEnabled** is **true** for the current server group.
   * 
   * @example
   * 80
   */
  healthCheckConnectPort?: number;
  /**
   * @remarks
   * Specifies whether to enable health checks. Valid values:
   * - **true**: enables health checks.
   * - **false**: disables health checks.
   * 
   * @example
   * true
   */
  healthCheckEnabled?: boolean;
  /**
   * @remarks
   * The domain name that is used for health checks.
   * 
   * - **Use the internal IP address of the backend server** (default): The internal IP address of the backend server is used as the domain name for health checks.
   * 
   * - **Specify a domain name**: Enter a domain name.
   * 
   *   - The domain name must be 1 to 80 characters in length.
   * 
   *   - It can contain lowercase letters, digits, hyphens (-), and periods (.).
   * 
   *   - It must contain at least one period (.), and cannot start or end with a period (.).
   * 
   *   - The rightmost domain label can contain only letters, and cannot contain digits or hyphens (-).
   * 
   *   - It cannot start or end with a hyphen (-).
   * 
   * > This parameter takes effect only when **HealthCheckProtocol** is set to **HTTP**, **HTTPS**, or **gRPC**.
   * 
   * @example
   * example.com
   */
  healthCheckHost?: string;
  /**
   * @remarks
   * The HTTP version for health checks. Valid values:
   * 
   * - **HTTP1.0**
   * - **HTTP1.1**
   * 
   * > This parameter takes effect only when **HealthCheckEnabled** is set to true and **HealthCheckProtocol** is set to **HTTP** or **HTTPS** for the server group.
   * 
   * @example
   * HTTP1.1
   */
  healthCheckHttpVersion?: string;
  /**
   * @remarks
   * The time interval for the health check. Unit: seconds. 
   * 
   * Valid values: **1** to **50**.
   * 
   * > The parameter settings take effect only when **HealthCheckEnabled** is **true** for the current server group.
   * 
   * @example
   * 5
   */
  healthCheckInterval?: number;
  /**
   * @remarks
   * The HTTP method that is used for health checks. Valid values:
   * 
   * - **GET**: If the length of the response packet exceeds 8 KB, the packet is truncated. However, the truncation does not affect the health check result.
   * 
   * - **POST**: By default, gRPC listeners use the POST method for health checks.
   * 
   * - **HEAD**: By default, HTTP and HTTPS listeners use the HEAD method for health checks.
   * 
   * > This parameter takes effect only when **HealthCheckEnabled** is set to true and **HealthCheckProtocol** is set to **HTTP**, **HTTPS**, or **gRPC** for the server group.
   * 
   * @example
   * HEAD
   */
  healthCheckMethod?: string;
  /**
   * @remarks
   * The path of the forwarding rule for the health check.
   * 
   * The value must be 1 to 80 characters in length and can contain only letters, digits, and the following special characters: `-/.%?#&=` and `_;~!()*[]@$^:\",+`. The URL must start with `/`.
   * 
   * > This parameter takes effect only when **HealthCheckEnabled** is **true** and **HealthCheckProtocol** is set to **HTTP** or **HTTPS** for the current server group.
   * 
   * @example
   * /test/index.html
   */
  healthCheckPath?: string;
  /**
   * @remarks
   * The health check protocol. Valid values:
   * 
   * - **HTTP**: sends HEAD or GET requests for impersonation of browser access behavior to check whether the server application is healthy.
   * 
   * - **HTTPS**: sends HEAD or GET requests for impersonation of browser access behavior to check whether the server application is healthy. (Data is encrypted, making it more secure than HTTP.)
   * 
   * - **TCP**: sends SYN handshake packets to check whether the server port is alive.
   * 
   * - **gRPC**: sends POST or GET requests to check whether the server application is healthy.
   * 
   * @example
   * HTTP
   */
  healthCheckProtocol?: string;
  /**
   * @remarks
   * The timeout period to accept a response from a health check. If the backend ECS instance does not respond correctly within the specified time, the health check is determined as failed. Unit: seconds.
   * 
   * Valid values: **1** to **300**.
   * 
   * > The parameter settings take effect only when **HealthCheckEnabled** is **true** for the current server group.
   * 
   * @example
   * 3
   */
  healthCheckTimeout?: number;
  /**
   * @remarks
   * The number of consecutive successful health checks that must occur before the health check status of a backend server changes from **fail** to **success**.
   * 
   * Valid values: **2** to **10**.
   * 
   * @example
   * 4
   */
  healthyThreshold?: number;
  /**
   * @remarks
   * The number of consecutive failed health checks that must occur before the health check status of a backend server changes from **success** to **fail**.
   * 
   * Valid values: **2** to **10**.
   * 
   * @example
   * 4
   */
  unhealthyThreshold?: number;
  static names(): { [key: string]: string } {
    return {
      healthCheckCodes: 'HealthCheckCodes',
      healthCheckConnectPort: 'HealthCheckConnectPort',
      healthCheckEnabled: 'HealthCheckEnabled',
      healthCheckHost: 'HealthCheckHost',
      healthCheckHttpVersion: 'HealthCheckHttpVersion',
      healthCheckInterval: 'HealthCheckInterval',
      healthCheckMethod: 'HealthCheckMethod',
      healthCheckPath: 'HealthCheckPath',
      healthCheckProtocol: 'HealthCheckProtocol',
      healthCheckTimeout: 'HealthCheckTimeout',
      healthyThreshold: 'HealthyThreshold',
      unhealthyThreshold: 'UnhealthyThreshold',
    };
  }

  static types(): { [key: string]: any } {
    return {
      healthCheckCodes: { 'type': 'array', 'itemType': 'string' },
      healthCheckConnectPort: 'number',
      healthCheckEnabled: 'boolean',
      healthCheckHost: 'string',
      healthCheckHttpVersion: 'string',
      healthCheckInterval: 'number',
      healthCheckMethod: 'string',
      healthCheckPath: 'string',
      healthCheckProtocol: 'string',
      healthCheckTimeout: 'number',
      healthyThreshold: 'number',
      unhealthyThreshold: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.healthCheckCodes)) {
      $dara.Model.validateArray(this.healthCheckCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateServerGroupAttributeRequestSlowStartConfig extends $dara.Model {
  /**
   * @remarks
   * The slow start duration.
   * 
   * Valid values: **30** to **900**.
   * 
   * @example
   * 30
   */
  slowStartDuration?: number;
  /**
   * @remarks
   * Specifies whether to enable slow start.
   * 
   * - **true**: enables slow start.
   * - **false**: disables slow start.
   * 
   * @example
   * false
   */
  slowStartEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      slowStartDuration: 'SlowStartDuration',
      slowStartEnabled: 'SlowStartEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      slowStartDuration: 'number',
      slowStartEnabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateServerGroupAttributeRequestStickySessionConfig extends $dara.Model {
  /**
   * @remarks
   * The cookie that is configured on the server.
   * 
   * The cookie must be 1 to 200 characters in length, and can contain only ASCII letters and digits. It cannot contain commas (,), semicolons (;), or spaces, and cannot start with a dollar sign ($).
   * 
   * > This parameter takes effect only when **StickySessionEnabled** is set to **true** and **StickySessionType** is set to **Server** for the server group.
   * 
   * @example
   * B490B5EBF6F3CD402E515D22B******
   */
  cookie?: string;
  /**
   * @remarks
   * The timeout period of the cookie. Unit: seconds.
   * 
   * Valid values: **1** to **86400**.
   * 
   * > This parameter takes effect only when **StickySessionEnabled** is set to **true** and **StickySessionType** is set to **Insert** for the server group.
   * 
   * @example
   * 1000
   */
  cookieTimeout?: number;
  /**
   * @remarks
   * Specifies whether to enable session persistence. Valid values:
   * 
   * - **true**: yes.
   * - **false**: no.
   * 
   * @example
   * false
   */
  stickySessionEnabled?: boolean;
  /**
   * @remarks
   * The processing method for the Cookie. Valid values:
   * 
   * - **Insert**: inserts a Cookie.
   * When a client accesses for the first time, load balancing inserts a Cookie into the returned request (that is, inserts SERVERID into the HTTP or HTTPS response packet). The next time the client accesses with this Cookie, load balancing forwards the request to the previously recorded backend server.
   * - **Server**: rewrites a Cookie.
   * When load balancing detects a user-defined Cookie, it rewrites the original Cookie. The next time the client accesses with the new Cookie, load balancing forwards the request to the previously recorded backend server.
   * 
   * > This parameter takes effect only when **StickySessionEnabled** is **true** for the current server group.
   * 
   * @example
   * Insert
   */
  stickySessionType?: string;
  static names(): { [key: string]: string } {
    return {
      cookie: 'Cookie',
      cookieTimeout: 'CookieTimeout',
      stickySessionEnabled: 'StickySessionEnabled',
      stickySessionType: 'StickySessionType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cookie: 'string',
      cookieTimeout: 'number',
      stickySessionEnabled: 'boolean',
      stickySessionType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateServerGroupAttributeRequestUchConfig extends $dara.Model {
  /**
   * @remarks
   * The parameter type. Only QueryString is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * QueryString
   */
  type?: string;
  /**
   * @remarks
   * The consistent hashing parameter value.
   * 
   * This parameter is required.
   * 
   * @example
   * abc
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateServerGroupAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value, but you must make sure that the value is unique among different requests. The client token can contain only ASCII characters.
   * 
   * > If you do not specify this parameter, the system automatically uses the RequestId of the API request as the client token. The RequestId of each API request may be different.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B3******
   */
  clientToken?: string;
  /**
   * @remarks
   * The connection draining configuration.
   * 
   * After you enable connection draining, load balancing enables normal transmission of existing connections within a specified period of time after a backend server is removed or a health check fails.
   * > 
   * > - Basic Edition instances do not support connection draining. Only Standard Edition and WAF-enhanced Edition instances support it.
   * > - Server groups of the server type and IP type support connection draining. Function Compute types do not support it.
   */
  connectionDrainConfig?: UpdateServerGroupAttributeRequestConnectionDrainConfig;
  /**
   * @remarks
   * The server group connection settings.
   */
  connectionSettings?: UpdateServerGroupAttributeRequestConnectionSettings[];
  /**
   * @remarks
   * Specifies whether to enable cross-AZ load balancing for the server group. Valid values:
   * 
   * - **true**: enables cross-AZ load balancing (default).
   * 
   * - **false**: disables cross-AZ load balancing.
   * 
   * > 
   * > - Basic Edition instances do not support attaching server groups with cross-AZ load balancing disabled. Only Standard Edition and WAF-enhanced Edition instances support it.
   * > - Server groups of the server type and IP type support disabling cross-AZ load balancing. Function Compute types do not support it.
   * > - When cross-AZ load balancing is disabled, session persistence cannot be enabled.
   * 
   * @example
   * true
   */
  crossZoneEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to only precheck the request. Valid values:
   * - **true**: prechecks the request without modifying the resources. The system checks whether the required parameters are specified, the request format, and the service limits. If the request fails the precheck, the corresponding error is returned. If the request passes the precheck, the `DryRunOperation` error code is returned.
   * - **false** (default): sends the request. If the request passes the precheck, the HTTP `2xx` status code is returned and the operation is performed.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The health check configuration struct.
   */
  healthCheckConfig?: UpdateServerGroupAttributeRequestHealthCheckConfig;
  /**
   * @remarks
   * The IP version affinity mode. Valid values:
   * - NonAffinity (default): non-affinity mode.
   * - Affinity: affinity mode.  
   * 
   * This parameter takes effect only when Ipv6Enabled is set to true.
   * 
   * @example
   * Affinity
   */
  ipVersionAffinityMode?: string;
  /**
   * @remarks
   * Specifies whether to enable IPv6.
   */
  ipv6Enabled?: boolean;
  /**
   * @remarks
   * The scheduling algorithm. Valid values:
   * 
   * - **Wrr**: weighted round-robin. Backend servers with higher weights receive more requests.
   * - **Wlc**: weighted least connections. Requests are distributed based on the weights and actual loads (number of connections) of backend servers. If the weights are the same, backend servers with fewer connections receive more requests.
   * - **Sch**: consistent hashing. Requests with the same hash factor are scheduled to the same backend server. If the UchConfig parameter is not configured, the default hash factor is the source IP address, and requests from the same source IP address are distributed to the same backend server. If the UchConfig parameter is configured, the hash factor is the URL parameter, and requests with the same URL parameter are distributed to the same backend server.
   * 
   * @example
   * Wrr
   */
  scheduler?: string;
  /**
   * @remarks
   * The ID of the server group.
   * 
   * This parameter is required.
   * 
   * @example
   * sgp-atstuj3rtop****
   */
  serverGroupId?: string;
  /**
   * @remarks
   * The name of the server group. The name must be 2 to 128 characters in length and can contain letters, digits, periods (.), underscores (_), hyphens (-), and spaces. It must start with a letter, a Chinese character, or a digit.
   * 
   * @example
   * test
   */
  serverGroupName?: string;
  /**
   * @remarks
   * The name of the `K8s Service` that corresponds to the server group. This parameter applies only to ALB Ingress scenarios.
   * 
   * @example
   * test2
   */
  serviceName?: string;
  /**
   * @remarks
   * The slow start configuration.
   * 
   * After you enable slow start, the number of requests forwarded to newly added backend servers in the backend server group linearly increases within the specified warm-up period.
   * >
   * > - Basic Edition instances do not support slow start. Only Standard Edition and WAF-enhanced Edition instances support it.
   * > - Server groups of the server type and IP type support slow start. Function Compute types do not support it.
   * > - Slow start can only be enabled when the backend scheduling algorithm is the weighted round-robin algorithm.
   */
  slowStartConfig?: UpdateServerGroupAttributeRequestSlowStartConfig;
  /**
   * @remarks
   * The session persistence configuration struct.
   */
  stickySessionConfig?: UpdateServerGroupAttributeRequestStickySessionConfig;
  /**
   * @remarks
   * The URL consistent hashing parameter settings.
   */
  uchConfig?: UpdateServerGroupAttributeRequestUchConfig;
  /**
   * @remarks
   * Specifies whether to enable backend keep-alive.
   * 
   * - **true**: enables backend keep-alive.
   * 
   * - **false**: disables backend keep-alive.
   * 
   * @example
   * false
   */
  upstreamKeepaliveEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      connectionDrainConfig: 'ConnectionDrainConfig',
      connectionSettings: 'ConnectionSettings',
      crossZoneEnabled: 'CrossZoneEnabled',
      dryRun: 'DryRun',
      healthCheckConfig: 'HealthCheckConfig',
      ipVersionAffinityMode: 'IpVersionAffinityMode',
      ipv6Enabled: 'Ipv6Enabled',
      scheduler: 'Scheduler',
      serverGroupId: 'ServerGroupId',
      serverGroupName: 'ServerGroupName',
      serviceName: 'ServiceName',
      slowStartConfig: 'SlowStartConfig',
      stickySessionConfig: 'StickySessionConfig',
      uchConfig: 'UchConfig',
      upstreamKeepaliveEnabled: 'UpstreamKeepaliveEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      connectionDrainConfig: UpdateServerGroupAttributeRequestConnectionDrainConfig,
      connectionSettings: { 'type': 'array', 'itemType': UpdateServerGroupAttributeRequestConnectionSettings },
      crossZoneEnabled: 'boolean',
      dryRun: 'boolean',
      healthCheckConfig: UpdateServerGroupAttributeRequestHealthCheckConfig,
      ipVersionAffinityMode: 'string',
      ipv6Enabled: 'boolean',
      scheduler: 'string',
      serverGroupId: 'string',
      serverGroupName: 'string',
      serviceName: 'string',
      slowStartConfig: UpdateServerGroupAttributeRequestSlowStartConfig,
      stickySessionConfig: UpdateServerGroupAttributeRequestStickySessionConfig,
      uchConfig: UpdateServerGroupAttributeRequestUchConfig,
      upstreamKeepaliveEnabled: 'boolean',
    };
  }

  validate() {
    if(this.connectionDrainConfig && typeof (this.connectionDrainConfig as any).validate === 'function') {
      (this.connectionDrainConfig as any).validate();
    }
    if(Array.isArray(this.connectionSettings)) {
      $dara.Model.validateArray(this.connectionSettings);
    }
    if(this.healthCheckConfig && typeof (this.healthCheckConfig as any).validate === 'function') {
      (this.healthCheckConfig as any).validate();
    }
    if(this.slowStartConfig && typeof (this.slowStartConfig as any).validate === 'function') {
      (this.slowStartConfig as any).validate();
    }
    if(this.stickySessionConfig && typeof (this.stickySessionConfig as any).validate === 'function') {
      (this.stickySessionConfig as any).validate();
    }
    if(this.uchConfig && typeof (this.uchConfig as any).validate === 'function') {
      (this.uchConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

