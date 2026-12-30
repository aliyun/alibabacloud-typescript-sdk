// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVpcForIntranetSyntheticRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of data records to return in this request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The optional string query parameter for pagination. The example value demonstrates the string format only and cannot be used directly for pagination. To query VPCs by page, omit this parameter and use pageNumber and pageSize to specify the page number and page size.
   * 
   * @example
   * VGhpcy1pcy1hLXNhbXBsZQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number to query. This parameter takes effect only when queryAll is set to false. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of VPCs to return per page. This parameter takes effect only when queryAll is set to false. Valid values: 1 to 50. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies whether to merge the query results of all pages. Valid values:
   * - true: Merges the results of all pages.
   * - false: Queries results by page.
   * Default value: false.
   * 
   * @example
   * false
   */
  queryAll?: boolean;
  /**
   * @remarks
   * The ID of the region where the VPCs to query are located.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC) to query. This parameter is used to filter results by VPC.
   * 
   * @example
   * vpc-bp1k7m3n9p2q4r6s8t0uv
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      queryAll: 'queryAll',
      region: 'region',
      vpcId: 'vpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      queryAll: 'boolean',
      region: 'string',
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

