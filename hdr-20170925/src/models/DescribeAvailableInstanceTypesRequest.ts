// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAvailableInstanceTypesRequest extends $dara.Model {
  /**
   * @remarks
   * The billing method.
   * 
   * @example
   * PostPaid
   */
  chargeType?: string;
  /**
   * @remarks
   * The disk type.
   * 
   * This parameter is required.
   * 
   * @example
   * cloud_efficiency
   */
  diskType?: string;
  /**
   * @remarks
   * The query filter expression. Separate multiple expressions with semicolons (;). An expression consists of a key, an operator, and a value.
   * 
   * Supported keys:
   * * vcpu: the number of vCPUs of the instance type.
   * * memory: the memory size of the instance type.
   * 
   * Supported operators include <, <=, >, >=, and =. The value must be an integer.
   * 
   * @example
   * vcpu>=2;vcpu<16;memory>=4;
   */
  filter?: string;
  /**
   * @remarks
   * Specifies whether the instance is I/O optimized.
   * 
   * @example
   * true
   */
  ioOptimized?: boolean;
  /**
   * @remarks
   * The network type.
   * 
   * @example
   * vpc
   */
  network?: string;
  /**
   * @remarks
   * The sort order.
   * 
   * @example
   * asc
   */
  order?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  region?: string;
  securityToken?: string;
  /**
   * @remarks
   * The sort criterion.
   * 
   * @example
   * vcpu
   */
  sortBy?: string;
  /**
   * @remarks
   * Specifies whether to use the user role to query available instance types. By default, the Hybrid Disaster Recovery service account is used. You must enable this parameter to query specific whitelisted instance types.
   * 
   * @example
   * true
   */
  userClient?: boolean;
  /**
   * @remarks
   * The zone ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing-g
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      chargeType: 'ChargeType',
      diskType: 'DiskType',
      filter: 'Filter',
      ioOptimized: 'IoOptimized',
      network: 'Network',
      order: 'Order',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      region: 'Region',
      securityToken: 'SecurityToken',
      sortBy: 'SortBy',
      userClient: 'UserClient',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chargeType: 'string',
      diskType: 'string',
      filter: 'string',
      ioOptimized: 'boolean',
      network: 'string',
      order: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      region: 'string',
      securityToken: 'string',
      sortBy: 'string',
      userClient: 'boolean',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

