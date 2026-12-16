// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGatewayLoadBalancersRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to return all instances in the optional list mode. This parameter affects the pagination and filtering strategies.
   * 
   * @example
   * false
   */
  all?: boolean;
  /**
   * @remarks
   * The exact ID of the load balancer instance. In the optional list mode, this parameter is used to query details by ID.
   * 
   * @example
   * lb-xxxx
   */
  loadBalancerId?: string;
  /**
   * @remarks
   * The filter for the network type.
   * 
   * @example
   * Internet
   */
  network?: string;
  /**
   * @remarks
   * The mode switch. If set to true, the API returns the list of load balancers associated with the gateway by reading database relationships. If set to false or left empty, the API uses the optional list mode and calls the SLB or NLB POP API to filter bindable instances. Set this parameter to true to retrieve the associated load balancers. In the default mode where related is false, calling the SLB or NLB POP API to filter bindable instances may return a 500 error due to backend data issues in common scenarios.
   * 
   * @example
   * false
   */
  related?: boolean;
  /**
   * @remarks
   * The filter for the load balancer type.
   * 
   * @example
   * NLB
   */
  type?: string;
  /**
   * @remarks
   * The filter for the VPC. In the optional list mode, this parameter filters instances within the specified VPC. If type is set to NLB and related is not set to true, this parameter is required. Otherwise, the API returns a 500 error.
   * 
   * @example
   * vpc-xxxx
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      all: 'all',
      loadBalancerId: 'loadBalancerId',
      network: 'network',
      related: 'related',
      type: 'type',
      vpcId: 'vpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      all: 'boolean',
      loadBalancerId: 'string',
      network: 'string',
      related: 'boolean',
      type: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

