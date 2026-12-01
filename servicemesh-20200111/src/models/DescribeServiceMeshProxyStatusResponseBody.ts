// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeServiceMeshProxyStatusResponseBodyProxyStatus extends $dara.Model {
  /**
   * @remarks
   * The status of the proxy. Valid values:
   * 
   * - `SYNCED`: The proxy status is synchronized.
   * 
   * - `NOT SENT`: The proxy status is not synchronized.
   * 
   * - `STALE (Never Acknowledged)`: Istiod sent a proxy status update to Envoy, but an acknowledgment was never received.
   * 
   * - `STALE`: Istiod sent a proxy status update to Envoy, but an acknowledgment has not been received.
   * 
   * @example
   * SYNCED
   */
  clusterSynced?: string;
  /**
   * @remarks
   * The percentage of endpoints.
   * 
   * @example
   * 1
   */
  endpointPercent?: string;
  /**
   * @remarks
   * The synchronization status of the endpoint. Valid values:
   * 
   * - `SYNCED`: The endpoint status is synchronized.
   * 
   * - `NOT SENT`: The endpoint status is not synchronized.
   * 
   * - `STALE (Never Acknowledged)`: Istiod sent an endpoint status update to Envoy, but an acknowledgment was never received.
   * 
   * - `STALE`: Istiod sent an endpoint status update to Envoy, but an acknowledgment has not been received.
   * 
   * @example
   * SYNCED
   */
  endpointSynced?: string;
  /**
   * @remarks
   * The version of Istiod.
   * 
   * @example
   * 1.9.7
   */
  istioVersion?: string;
  /**
   * @remarks
   * The synchronization status of the listener. Valid values:
   * 
   * - `SYNCED`: The listener status is synchronized.
   * 
   * - `NOT SENT`: The listener status is not synchronized.
   * 
   * - `STALE (Never Acknowledged)`: Istiod sent a listener status update to Envoy, but an acknowledgment was never received.
   * 
   * - `STALE`: Istiod sent a listener status update to Envoy, but an acknowledgment has not been received.
   * 
   * @example
   * SYNCED
   */
  listenerSynced?: string;
  /**
   * @remarks
   * The ID of the proxy.
   * 
   * @example
   * 119q****
   */
  proxyId?: string;
  /**
   * @remarks
   * The version of the proxy.
   * 
   * @example
   * 1.9.7
   */
  proxyVersion?: string;
  /**
   * @remarks
   * The synchronization status of the route. Valid values:
   * 
   * - `SYNCED`: The route status is synchronized.
   * 
   * - `NOT SENT`: The route status is not synchronized.
   * 
   * - `STALE (Never Acknowledged)`: Istiod sent a route status update to Envoy, but an acknowledgment was never received.
   * 
   * - `STALE`: Istiod sent a route status update to Envoy, but an acknowledgment has not been received.
   * 
   * @example
   * SYNCED
   */
  routeSynced?: string;
  static names(): { [key: string]: string } {
    return {
      clusterSynced: 'ClusterSynced',
      endpointPercent: 'EndpointPercent',
      endpointSynced: 'EndpointSynced',
      istioVersion: 'IstioVersion',
      listenerSynced: 'ListenerSynced',
      proxyId: 'ProxyId',
      proxyVersion: 'ProxyVersion',
      routeSynced: 'RouteSynced',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterSynced: 'string',
      endpointPercent: 'string',
      endpointSynced: 'string',
      istioVersion: 'string',
      listenerSynced: 'string',
      proxyId: 'string',
      proxyVersion: 'string',
      routeSynced: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshProxyStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. Valid values:
   * 
   * -` 200`: The status of the Istio proxy was queried.
   * 
   * - `403`: Permission denied.
   * 
   * - `503`: A backend service error occurred.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * A list of proxy statuses.
   */
  proxyStatus?: DescribeServiceMeshProxyStatusResponseBodyProxyStatus[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 31d3a0f0-07ed-4f6e-9004-1804498c****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * success
   */
  success?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      proxyStatus: 'ProxyStatus',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      proxyStatus: { 'type': 'array', 'itemType': DescribeServiceMeshProxyStatusResponseBodyProxyStatus },
      requestId: 'string',
      success: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.proxyStatus)) {
      $dara.Model.validateArray(this.proxyStatus);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

