// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeResolverEndpointsRequest extends $dara.Model {
  /**
   * @remarks
   * The keyword of the endpoint name. Fuzzy match is supported.
   * 
   * @example
   * Endpoint-test
   */
  keyword?: string;
  /**
   * @remarks
   * The language of the response. Valid values:
   * 
   * - zh: Chinese.
   * 
   * - en: English.
   * 
   * Default value: en.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The paging settings for the page number in a paged query. The starting value is 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The paging settings for the data volume per page in a paged query. Maximum value: 100. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The status of the endpoint. Valid values:
   * 
   * - SUCCESS: Normal.
   * - INIT: Creating.
   * - FAILED: Creation failed.
   * - CHANGE_INIT: Updating.
   * - CHANGE_FAILED: Update failed.
   * - EXCEPTION: Abnormal.
   * 
   * >If this parameter is not specified, all endpoints are queried. If this parameter is specified, only endpoints in the specified status are queried.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The region ID of the outbound VPC.
   * 
   * @example
   * cn-zhangjiakou
   */
  vpcRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      keyword: 'Keyword',
      lang: 'Lang',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      status: 'Status',
      vpcRegionId: 'VpcRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyword: 'string',
      lang: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      status: 'string',
      vpcRegionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

