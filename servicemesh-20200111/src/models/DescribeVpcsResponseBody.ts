// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVpcsResponseBodyVpcs extends $dara.Model {
  /**
   * @remarks
   * Whether it is the default VPC for the region, values:
   * 
   * - `true`: Default VPC
   * - `false`: Not the default VPC
   * 
   * @example
   * false
   */
  isDefault?: boolean;
  /**
   * @remarks
   * The status of the VPC, values:
   * 
   * - `Pending`: Configuring
   * - `Available`: Available
   * 
   * @example
   * Available
   */
  status?: string;
  /**
   * @remarks
   * The ID of the VPC
   * 
   * @example
   * vpc-bp1qkf2o3xmqc2519****
   */
  vpcId?: string;
  /**
   * @remarks
   * VPC name
   * 
   * @example
   * vpc-test
   */
  vpcName?: string;
  static names(): { [key: string]: string } {
    return {
      isDefault: 'IsDefault',
      status: 'Status',
      vpcId: 'VpcId',
      vpcName: 'VpcName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isDefault: 'boolean',
      status: 'string',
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

export class DescribeVpcsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records returned by this request
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * Indicates the position where the current call returns reading to. Empty indicates that all data has been read
   * 
   * This parameter is required.
   * 
   * @example
   * ""
   */
  nextToken?: string;
  /**
   * @remarks
   * Request ID
   * 
   * @example
   * BD65C0AD-D3C6-48D3-8D93-38D2015C****
   */
  requestId?: string;
  /**
   * @remarks
   * The total amount of data under the current request conditions. This parameter is optional and can be omitted by default
   * 
   * @example
   * 10
   */
  totalCount?: number;
  /**
   * @remarks
   * List of available VPCs in the specified region
   */
  vpcs?: DescribeVpcsResponseBodyVpcs[];
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      vpcs: 'Vpcs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
      vpcs: { 'type': 'array', 'itemType': DescribeVpcsResponseBodyVpcs },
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

