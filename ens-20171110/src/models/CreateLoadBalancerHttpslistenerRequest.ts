// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLoadBalancerHTTPSListenerRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the access control policy groups to be associated. This parameter is required when AclStatus is set to on. You must specify 1 to 3 different policy group IDs.
   * 
   * @example
   * ["lbacl-5l6z7htcvy5hjrrfap2gt9vxb"]
   */
  aclIds?: string[];
  /**
   * @remarks
   * Specifies whether to enable access control. Valid values: on: enables access control. You must also specify AclType and AclIds. off: disables access control. This is the default value.
   * 
   * @example
   * on
   */
  aclStatus?: string;
  /**
   * @remarks
   * The type of access control. Valid values: white: whitelist. Only requests from sources that match the entries in the policy group are allowed. black: blacklist. Requests from sources that match the entries in the policy group are denied. This parameter is required when AclStatus is set to on.
   * 
   * @example
   * white
   */
  aclType?: string;
  /**
   * @remarks
   * The backend port used by the load balancing instance. Valid values: **1** to **65535**.
   * 
   * @example
   * 8080
   */
  backendServerPort?: number;
  /**
   * @remarks
   * The cookie configured on the server. The cookie must be **1** to **200** characters in length and can contain only ASCII letters and digits.
   * > This parameter is required when StickySession is set to on and StickySessionType is set to server.
   * 
   * @example
   * example
   */
  cookie?: string;
  /**
   * @remarks
   * The timeout period of the cookie. Valid values: **1** to **86400**. Unit: seconds.
   * > This parameter is required when StickySession is set to on and StickySessionType is set to insert.
   * 
   * @example
   * 100
   */
  cookieTimeout?: number;
  /**
   * @remarks
   * The description of the listener. The description must be **1** to **80** characters in length.
   * > The description cannot start with `http://` or `https://`.
   * 
   * @example
   * Listener description
   */
  description?: string;
  /**
   * @remarks
   * The redirection port used to forward HTTP requests to HTTPS.
   * 
   * @example
   * 443
   */
  forwardPort?: number;
  /**
   * @remarks
   * Specifies whether to enable the health check. Valid values:
   * - **on**: enables the health check.
   * - **off**: disables the health check.
   * 
   * This parameter is required.
   * 
   * @example
   * on
   */
  healthCheck?: string;
  /**
   * @remarks
   * The port used for the health check. Valid values: **1** to **65535**. If you do not set this parameter, the backend service port (BackendServerPort) is used.
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * 11
   */
  healthCheckConnectPort?: number;
  /**
   * @remarks
   * The domain name used for the health check.
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * example.com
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
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * 2
   */
  healthCheckInterval?: number;
  /**
   * @remarks
   * The health check method used for HTTP health checks. Valid values:
   * 
   * - **head**: requests only the header of the page. This is the default value.
   * - **get**: requests the specified page information and returns the entity body.
   * 
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * head
   */
  healthCheckMethod?: string;
  /**
   * @remarks
   * The timeout period for receiving a response from a health check. If a backend ENS instance does not respond within the specified timeout period, the health check fails.
   * - Default value: 5 seconds.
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
   * The URI used for the health check. The URI must be **1** to **80** characters in length.
   * > The URI cannot be only `/`, but must start with `/`.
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
   * The idle connection timeout period. Default value: 15 seconds. Valid values: **1** to **60**. Unit: seconds.
   * > If there is no access request within the timeout period, load balancing temporarily breaks the current connection and establishes a new connection when the next request arrives.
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
   * - **off**: disables HTTP-to-HTTPS forwarding. This is the default value.
   * 
   * @example
   * off
   */
  listenerForward?: string;
  /**
   * @remarks
   * The listening port that receives requests and forwards them to backend servers. Valid values: **1** to **65535**.
   * > Port 443 is recommended for HTTPS.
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
   * lb-5s8w63yydi59w7klaikam****
   */
  loadBalancerId?: string;
  /**
   * @remarks
   * The request timeout period. Default value: 60 seconds. Valid values: **1** to **180**. Unit: seconds.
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
   * - **wlc**: Requests are distributed based on the weights and actual loads (connections) of backend servers. If weights are the same, backend servers with fewer connections receive more requests.
   * - **rr**: Requests are evenly and sequentially distributed to backend servers.
   * - **sch**: Consistent hashing based on source IP addresses. Requests from the same source IP address are distributed to the same backend server.
   * - **qch**: Consistent hashing based on QUIC Connection IDs. Requests with the same QUIC Connection ID are distributed to the same backend server.
   * - **iqch**: Consistent hashing based on specific three bytes of the iQUIC CID. Requests with the same second to fourth bytes are distributed to the same backend server.
   * 
   * @example
   * wrr
   */
  scheduler?: string;
  /**
   * @remarks
   * The ID of the server certificate.
   * 
   * The certificate must be uploaded to a service that supports certificate management to obtain the ID. You can upload the server certificate by calling UploadServerCertificate in the load balancing (SLB) console, or upload the certificate in Certificate Management Service (CAS) to obtain the CertId. ENS does not provide certificate management operations.
   * 
   * This parameter is required.
   * 
   * @example
   * 60276**
   */
  serverCertificateId?: string;
  /**
   * @remarks
   * The method used to handle cookies. Valid values:
   * 
   * - **insert**: inserts a cookie. When a client accesses load balancing for the first time, load balancing inserts a cookie (SERVERID) into the HTTP or HTTPS response. When the client accesses load balancing again with this cookie, load balancing forwards the request to the previously recorded backend server.
   * - **server**: rewrites a cookie. When load balancing detects a user-defined cookie, it rewrites the original cookie. When the client accesses load balancing again with the new cookie, load balancing forwards the request to the previously recorded backend server.
   * 
   * > This parameter is required when StickySession is set to on.
   * 
   * @example
   * insert
   */
  stickySessionType?: string;
  /**
   * @remarks
   * The number of consecutive failed health checks required to change the health check status of a backend server from success (reachable) to fail (unreachable). Valid values: **2** to **10**. Default value: **3**.
   * > This parameter takes effect only when HealthCheck is set to on.
   * 
   * @example
   * 3
   */
  unhealthyThreshold?: number;
  static names(): { [key: string]: string } {
    return {
      aclIds: 'AclIds',
      aclStatus: 'AclStatus',
      aclType: 'AclType',
      backendServerPort: 'BackendServerPort',
      cookie: 'Cookie',
      cookieTimeout: 'CookieTimeout',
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
      serverCertificateId: 'ServerCertificateId',
      stickySessionType: 'StickySessionType',
      unhealthyThreshold: 'UnhealthyThreshold',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aclIds: { 'type': 'array', 'itemType': 'string' },
      aclStatus: 'string',
      aclType: 'string',
      backendServerPort: 'number',
      cookie: 'string',
      cookieTimeout: 'number',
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
      serverCertificateId: 'string',
      stickySessionType: 'string',
      unhealthyThreshold: 'number',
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

