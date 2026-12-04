// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSuggestionRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to sort the results in ascending order based on the specified field. Default value: false, which indicates descending order.
   */
  ascOrder?: boolean;
  /**
   * @remarks
   * The sort field. Valid values: price, suggestedPrice, and savedPrice. Default value: savedPrice.
   * 
   * @example
   * savedPrice
   */
  orderColumn?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of records to return per page. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The project name prefix. If omitted, all projects are queried.
   * 
   * @example
   * example
   */
  projectPrefix?: string;
  /**
   * @remarks
   * The MaxCompute region ID. If omitted, the region in the request context is used.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The MaxCompute tenant ID. If omitted, the tenant in the request context is used.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      ascOrder: 'ascOrder',
      orderColumn: 'orderColumn',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      projectPrefix: 'projectPrefix',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ascOrder: 'boolean',
      orderColumn: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      projectPrefix: 'string',
      region: 'string',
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

