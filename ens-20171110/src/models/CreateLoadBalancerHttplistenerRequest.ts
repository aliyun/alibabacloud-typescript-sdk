// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLoadBalancerHTTPListenerRequest extends $dara.Model {
  /**
   * @remarks
   * The list of access control policy group IDs to be associated. This parameter is required when `AclStatus` is set to `on`. You must specify 1 to 3 different policy group IDs.
   * 
   * @example
   * ["lbacl-5l6z7htcvy5hjrrfap2gt9vxb"]
   */
  aclIds?: string[];
  /**
   * @remarks
   * Specifies whether to enable access control. `on`: enables access control. You must also specify `AclType` and `AclIds`. `off` (default): disables access control.
   * 
   * @example
   * on
   */
  aclStatus?: string;
  /**
   * @remarks
   * The access control type. `white`: whitelist. Only requests from sources that match the entries in the specified ACLs are allowed. `black`: blacklist. Requests from sources that match the entries in the specified ACLs are denied. This parameter is required when `AclStatus` is set to `on`.
   * 
   * @example
   * white
   */
  aclType?: string;
  /**
   * @remarks
   * The port used by the backend server of the load balancing instance. Valid values: **1** to **65535**.
   * 
   * @example
   * 8080
   */
  backendServerPort?: number;
  /**
   * @remarks
   * The name of the listener. The name must be **1** to **80** characters in length.
   * > The name cannot start with `http://` or `https://`.
   * 
   * @example
   * Listener description
   */
  description?: string;
  /**
   * @remarks
   * The forwarding port for HTTP-to-HTTPS listeners.
   * 
   * @example
   * 0
   */
  forwardPort?: number;
  /**
   * @remarks
   * Specifies whether to enable health checks. Valid values:
   * - **on**: enables health checks.
   * - **off**: disables health checks.
   * 
   * This parameter is required.
   * 
   * @example
   * on
   */
  healthCheck?: string;
  /**
   * @remarks
   * The port of the backend server used for health checks. Valid values: **1** to **65535**.
   * 
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * 30040
   */
  healthCheckConnectPort?: number;
  /**
   * @remarks
   * The domain name used for health checks.
   * 
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * www.aliyundoc.com
   */
  healthCheckDomain?: string;
  /**
   * @remarks
   * The HTTP status codes that indicate a successful health check. Valid values:
   * 
   * - **http_2xx** (default).
   * - **http_3xx**.
   * - **http_4xx**.
   * - **http_5xx**.
   * 
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * http_2xx
   */
  healthCheckHttpCode?: string;
  /**
   * @remarks
   * The interval between two consecutive health checks. Valid values: **1** to **50**. Default value: **2**. Unit: seconds.
   * 
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * 2
   */
  healthCheckInterval?: number;
  /**
   * @remarks
   * The health check method for HTTP listeners. Valid values:
   * 
   * - **head** (default).
   * - **get**.
   * 
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * head
   */
  healthCheckMethod?: string;
  /**
   * @remarks
   * The timeout period for a health check response. If a backend ENS instance does not respond within the specified timeout period, the health check fails.
   * - Default value: 5.
   * - Valid values: **1** to **300**.
   * - Unit: seconds.
   * > - This parameter takes effect only when HealthCheck is set to on.
   * > - If the value of HealthCheckTimeout is less than the value of HealthCheckInterval, HealthCheckTimeout is invalid and the timeout period is the value of HealthCheckInterval.
   * 
   * @example
   * 5
   */
  healthCheckTimeout?: number;
  /**
   * @remarks
   * The URI used for health checks. The URI must be **1** to **80** characters in length.
   * > - The URI cannot be only `/`, but must start with `/`.
   * > - This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * /checkpreload.htm
   */
  healthCheckURI?: string;
  /**
   * @remarks
   * The number of consecutive successful health checks required to change the health check status of a backend server from fail (unreachable) to success (reachable). Valid values: **2** to **10**. Default value: **3**.
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * 3
   */
  healthyThreshold?: number;
  /**
   * @remarks
   * The idle connection timeout period. Default value: 15. Valid values: **1** to **60**. Unit: seconds.
   * 
   * > If no access request is received within the timeout period, load balancing temporarily breaks the current connection and establishes a new connection when the next request arrives.
   * 
   * @example
   * 15
   */
  idleTimeout?: number;
  /**
   * @remarks
   * Specifies whether to enable HTTP-to-HTTPS forwarding. Valid values:
   * 
   * - **on**: enables HTTP-to-HTTPS forwarding.
   * - **off** (default): disables HTTP-to-HTTPS forwarding.
   * 
   * @example
   * off
   */
  listenerForward?: string;
  /**
   * @remarks
   * The listening port that receives requests and forwards them to backend servers. Valid values: **1** to **65535**.
   * > Port 80 is recommended for HTTP.
   * 
   * This parameter is required.
   * 
   * @example
   * 8080
   */
  listenerPort?: number;
  /**
   * @remarks
   * The ID of the load balancing instance.
   * 
   * This parameter is required.
   * 
   * @example
   * lb-5s7crik3yo3bp03gqrbp5****
   */
  loadBalancerId?: string;
  /**
   * @remarks
   * The request timeout period. Default value: 60. Valid values: **1** to **180**. Unit: seconds.
   * 
   * > If there is no response from the backend server within the timeout period, load balancing stops waiting and returns an HTTP 504 error code to the client.
   * 
   * @example
   * 60
   */
  requestTimeout?: number;
  /**
   * @remarks
   * The scheduling algorithm. Valid values:
   * - **wrr** (default): Backend servers with higher weights receive more requests.
   * - **wlc**: Requests are distributed based on the weights and actual loads (connections) of backend servers. If the weights are the same, backend servers with fewer connections receive more requests.
   * - **rr**: Requests are evenly distributed to backend servers in sequence.
   * - **sch**: Consistent hashing based on source IP addresses. Requests from the same source IP address are distributed to the same backend server.
   * - **qch**: Consistent hashing based on QUIC Connection IDs. Requests with the same QUIC Connection ID are distributed to the same backend server.
   * - **iqch**: Consistent hashing based on specific three bytes of the iQUIC CID. Requests with the same 2nd to 4th bytes are distributed to the same backend server.
   * 
   * @example
   * wrr
   */
  scheduler?: string;
  /**
   * @remarks
   * The number of consecutive failed health checks required to change the health check status of a backend server from success (reachable) to fail (unreachable). Valid values: **2** to **10**. Default value: **3**.
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * 3
   */
  unhealthyThreshold?: number;
  /**
   * @remarks
   * Specifies whether to use the X-Forwarded-For header to retrieve the originating IP address of the client. Valid values:
   * - **on**: enables the feature.
   * - **off** (default): disables the feature.
   * 
   * @example
   * off
   */
  XForwardedFor?: string;
  static names(): { [key: string]: string } {
    return {
      aclIds: 'AclIds',
      aclStatus: 'AclStatus',
      aclType: 'AclType',
      backendServerPort: 'BackendServerPort',
      description: 'Description',
      forwardPort: 'ForwardPort',
      healthCheck: 'HealthCheck',
      healthCheckConnectPort: 'HealthCheckConnectPort',
      healthCheckDomain: 'HealthCheckDomain',
      healthCheckHttpCode: 'HealthCheckHttpCode',
      healthCheckInterval: 'HealthCheckInterval',
      healthCheckMethod: 'HealthCheckMethod',
      healthCheckTimeout: 'HealthCheckTimeout',
      healthCheckURI: 'HealthCheckURI',
      healthyThreshold: 'HealthyThreshold',
      idleTimeout: 'IdleTimeout',
      listenerForward: 'ListenerForward',
      listenerPort: 'ListenerPort',
      loadBalancerId: 'LoadBalancerId',
      requestTimeout: 'RequestTimeout',
      scheduler: 'Scheduler',
      unhealthyThreshold: 'UnhealthyThreshold',
      XForwardedFor: 'XForwardedFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aclIds: { 'type': 'array', 'itemType': 'string' },
      aclStatus: 'string',
      aclType: 'string',
      backendServerPort: 'number',
      description: 'string',
      forwardPort: 'number',
      healthCheck: 'string',
      healthCheckConnectPort: 'number',
      healthCheckDomain: 'string',
      healthCheckHttpCode: 'string',
      healthCheckInterval: 'number',
      healthCheckMethod: 'string',
      healthCheckTimeout: 'number',
      healthCheckURI: 'string',
      healthyThreshold: 'number',
      idleTimeout: 'number',
      listenerForward: 'string',
      listenerPort: 'number',
      loadBalancerId: 'string',
      requestTimeout: 'number',
      scheduler: 'string',
      unhealthyThreshold: 'number',
      XForwardedFor: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.aclIds)) {
      $dara.Model.validateArray(this.aclIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

