// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeElbAvailableResourceInfoResponseBodyElbAvailableResourceInfo extends $dara.Model {
  /**
   * @remarks
   * The product capabilities of the edge zone.
   */
  ability?: string[];
  /**
   * @remarks
   * The area.
   * 
   * @example
   * SouthEast
   */
  area?: string;
  /**
   * @remarks
   * The purchasable quantity.
   * 
   * @example
   * 1
   */
  canBuyCount?: string;
  /**
   * @remarks
   * The English name of the edge zone.
   * 
   * @example
   * cn-guangdong-10
   */
  enName?: string;
  /**
   * @remarks
   * The ID of the Edge Node Service (ENS) edge zone.
   * 
   * @example
   * cn-guangdong-10
   */
  ensRegionId?: string;
  /**
   * @remarks
   * The specification of the load balancing instance.
   */
  loadBalancerSpec?: string[];
  /**
   * @remarks
   * The name of the edge zone.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The province.
   * 
   * @example
   * Shanghai
   */
  province?: string;
  static names(): { [key: string]: string } {
    return {
      ability: 'Ability',
      area: 'Area',
      canBuyCount: 'CanBuyCount',
      enName: 'EnName',
      ensRegionId: 'EnsRegionId',
      loadBalancerSpec: 'LoadBalancerSpec',
      name: 'Name',
      province: 'Province',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ability: { 'type': 'array', 'itemType': 'string' },
      area: 'string',
      canBuyCount: 'string',
      enName: 'string',
      ensRegionId: 'string',
      loadBalancerSpec: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      province: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ability)) {
      $dara.Model.validateArray(this.ability);
    }
    if(Array.isArray(this.loadBalancerSpec)) {
      $dara.Model.validateArray(this.loadBalancerSpec);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeElbAvailableResourceInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The collection of resource information.
   */
  elbAvailableResourceInfo?: DescribeElbAvailableResourceInfoResponseBodyElbAvailableResourceInfo[];
  /**
   * @remarks
   * The ID of the request. This is a common parameter. Each request has a unique ID that can be used for troubleshooting and issue tracking.
   * 
   * @example
   * 25AAD194-4A37-51CF-B1CA-1E86FDAC23A6
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      elbAvailableResourceInfo: 'ElbAvailableResourceInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      elbAvailableResourceInfo: { 'type': 'array', 'itemType': DescribeElbAvailableResourceInfoResponseBodyElbAvailableResourceInfo },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.elbAvailableResourceInfo)) {
      $dara.Model.validateArray(this.elbAvailableResourceInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

