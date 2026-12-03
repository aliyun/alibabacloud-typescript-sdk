// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLoadBalancerOriginStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The load balancing instance IDs. To query multiple load balancing instances, separate the IDs with commas. You can specify up to 100 load balancing instance IDs in a single request. You can invoke the [ListLoadBalancers](https://help.aliyun.com/document_detail/2868897.html) operation to obtain the load balancing instance IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * 99874066052****,100892832360****
   */
  loadBalancerIds?: string;
  /**
   * @remarks
   * The type of the origin IPAM pool. Various origin IPAM pools are configured under the load balancing instance, such as the default IPAM pool, fallback IPAM pool, and primary region IPAM pool. Only the status of origin servers in the default IPAM pool affects the status of the load balancing instance itself. If you set this parameter to default_pool, only the status of origin servers in the default origin IPAM pool under the load balancing instance is queried.
   * 
   * @example
   * default_pool
   */
  poolType?: string;
  /**
   * @remarks
   * The site ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1159101787****
   */
  siteId?: number;
  static names(): { [key: string]: string } {
    return {
      loadBalancerIds: 'LoadBalancerIds',
      poolType: 'PoolType',
      siteId: 'SiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      loadBalancerIds: 'string',
      poolType: 'string',
      siteId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

