// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListQuotasRequest extends $dara.Model {
  /**
   * @remarks
   * The billing method.
   * 
   * @example
   * subscription
   */
  billingType?: string;
  /**
   * @remarks
   * Specifies the marker after which results are returned in alphabetical order.
   * 
   * @example
   * cHlvZHBzX3VkZl8xMDExNV8xNDU3NDI4NDkzKg==
   */
  marker?: string;
  /**
   * @remarks
   * The maximum number of results to return.
   * 
   * @example
   * 100
   */
  maxItem?: number;
  /**
   * @remarks
   * The quota type. Default value: odps. Valid values:
   * - ODPS: compute quota.
   * - TUNNEL: Data Transfer Service quota.
   * 
   * @example
   * ODPS
   * 
   * @deprecated
   */
  productId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   * 
   * @deprecated
   */
  region?: string;
  /**
   * @remarks
   * Filters quotas by billing tags. Billing tags are created by users for cloud resources.
   * 
   * @example
   * {"tag":"this_is_tag_demo"}
   */
  saleTags?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * @example
   * 123456789012345
   * 
   * @deprecated
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      billingType: 'billingType',
      marker: 'marker',
      maxItem: 'maxItem',
      productId: 'productId',
      region: 'region',
      saleTags: 'saleTags',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingType: 'string',
      marker: 'string',
      maxItem: 'number',
      productId: 'string',
      region: 'string',
      saleTags: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

