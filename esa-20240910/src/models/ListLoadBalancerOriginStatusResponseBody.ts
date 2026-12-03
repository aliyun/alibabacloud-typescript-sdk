// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLoadBalancerOriginStatusResponseBodyOriginStatus extends $dara.Model {
  /**
   * @remarks
   * The ID of the load balancing instance.
   * 
   * @example
   * 99874066052****
   */
  loadBalancerId?: number;
  /**
   * @remarks
   * The origin server ID.
   * 
   * @example
   * 99750209487****
   */
  originId?: number;
  /**
   * @remarks
   * The origin address pool ID.
   * 
   * @example
   * 99750209487****
   */
  poolId?: number;
  /**
   * @remarks
   * The type of the origin IPAM pool to which the origin server belongs under the load balancing instance. Only default_pool (default IPAM pool) is displayed. For other types, an empty string is returned.
   * 
   * @example
   * default_pool
   */
  poolType?: string;
  /**
   * @remarks
   * The reason for the probe failure.
   * 
   * @example
   * TCP connection error
   */
  reason?: string;
  /**
   * @remarks
   * The origin server status. Valid values:
   * - healthy: The probe result indicates that the origin server is active.
   * - unhealthy: The probe result indicates that the origin server is unavailable.
   * - unknown: The status is unknown because the monitor has not probed the origin server yet.
   * - undetected: The load balancing instance to which the origin server belongs is not bound to a monitor.
   * 
   * @example
   * healthy
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      loadBalancerId: 'LoadBalancerId',
      originId: 'OriginId',
      poolId: 'PoolId',
      poolType: 'PoolType',
      reason: 'Reason',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      loadBalancerId: 'number',
      originId: 'number',
      poolId: 'number',
      poolType: 'string',
      reason: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLoadBalancerOriginStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of origin server statuses under the load balancing instance.
   */
  originStatus?: ListLoadBalancerOriginStatusResponseBodyOriginStatus[];
  /**
   * @remarks
   * The request ID, which is used to track the request.
   * 
   * @example
   * 0AEDAF20-4DDF-4165-8750-47FF9C1929C9
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      originStatus: 'OriginStatus',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      originStatus: { 'type': 'array', 'itemType': ListLoadBalancerOriginStatusResponseBodyOriginStatus },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.originStatus)) {
      $dara.Model.validateArray(this.originStatus);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

