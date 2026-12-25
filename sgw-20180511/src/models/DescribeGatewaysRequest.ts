// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewaysRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the gateway list.
   * 
   * - Starting value: 1.
   * 
   * - Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in a paging query.
   * 
   * - Maximum value: 50.
   * 
   * - Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID of the resource.
   * 
   * @example
   * cn-hangzhou
   */
  resourceRegionId?: string;
  securityToken?: string;
  /**
   * @remarks
   * The ID of the gateway cluster.
   * >
   * > - If you do not specify ResourceRegionId, you must specify this parameter.
   * 
   * @example
   * sb-0001b2otnkdxrigeq***
   */
  storageBundleId?: string;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      resourceRegionId: 'ResourceRegionId',
      securityToken: 'SecurityToken',
      storageBundleId: 'StorageBundleId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      resourceRegionId: 'string',
      securityToken: 'string',
      storageBundleId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

