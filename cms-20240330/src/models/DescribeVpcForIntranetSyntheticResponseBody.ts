// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVpcForIntranetSyntheticResponseBodyVpcs extends $dara.Model {
  /**
   * @remarks
   * The ID of the returned virtual private cloud (VPC).
   * 
   * @example
   * vpc-bp1k7m3n9p2q4r6s8t0uv
   */
  vpcId?: string;
  /**
   * @remarks
   * The name of the returned virtual private cloud (VPC).
   * 
   * @example
   * vpc1
   */
  vpcName?: string;
  static names(): { [key: string]: string } {
    return {
      vpcId: 'vpcId',
      vpcName: 'vpcName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vpcId: 'string',
      vpcName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVpcForIntranetSyntheticResponseBody extends $dara.Model {
  /**
   * @remarks
   * The description of the processing result for this request.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number of the current query result. When queryAll is set to true, the page number of the merged result is 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size of the current query result. When queryAll is set to true, this value indicates the number of VPCs returned in the merged result.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 4A1E9D3C-7B20-4F62-9450-3C4E8D7A1F2B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was processed successfully. Valid values:
   * - true: The request was processed successfully.
   * - false: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of VPCs that meet the query conditions. When queryAll is set to true, this value indicates the number of VPCs returned in the merged result.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  /**
   * @remarks
   * The list of virtual private clouds (VPCs) returned by the query. Each item includes the VPC ID and name.
   */
  vpcs?: DescribeVpcForIntranetSyntheticResponseBodyVpcs[];
  static names(): { [key: string]: string } {
    return {
      message: 'message',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      requestId: 'requestId',
      success: 'success',
      totalCount: 'totalCount',
      vpcs: 'vpcs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
      vpcs: { 'type': 'array', 'itemType': DescribeVpcForIntranetSyntheticResponseBodyVpcs },
    };
  }

  validate() {
    if(Array.isArray(this.vpcs)) {
      $dara.Model.validateArray(this.vpcs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

