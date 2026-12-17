// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeLoadBalancerListenMonitorRequest extends $dara.Model {
  /**
   * @remarks
   * The end time. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * This parameter is required.
   * 
   * @example
   * 2024-01-30 08:00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The instance ID of the load balancer.
   * 
   * This parameter is required.
   * 
   * @example
   * lb-5q73cv04zeyh43lh74lp4****
   */
  loadBalancerId?: string;
  /**
   * @remarks
   * The network protocol, such as TCP or UDP.
   * 
   * @example
   * tcp
   */
  proto?: string;
  /**
   * @remarks
   * The start time. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * This parameter is required.
   * 
   * @example
   * 2024-01-15 16:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The virtual IP (VIP) port of the load balancer instance.
   * 
   * This parameter is required.
   * 
   * @example
   * 80
   */
  VPort?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      loadBalancerId: 'LoadBalancerId',
      proto: 'Proto',
      startTime: 'StartTime',
      VPort: 'VPort',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      loadBalancerId: 'string',
      proto: 'string',
      startTime: 'string',
      VPort: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

