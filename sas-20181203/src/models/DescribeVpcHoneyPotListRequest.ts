// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVpcHoneyPotListRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the page number of the current page during paging for a paged query.
   * 
   * @example
   * 2
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether the cloud honeypot feature is enabled for the VPCs to be queried. Valid values:
   * - **true**: Enabled.
   * - **false**: Disabled.
   * 
   * @example
   * true
   */
  honeyPotExistence?: boolean;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page during paging for a paged query. Default value: 20. If this parameter is left empty, 20 entries are returned by default.
   * > Specify a value for PageSize.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the VPC where the honeypot instance resides.
   * > You can call the [DescribeVpcList](~~DescribeVpcList~~) operation to obtain the VPC ID.
   * 
   * @example
   * vpc-d7o009q63fqy21r8u****
   */
  vpcId?: string;
  /**
   * @remarks
   * The name of the VPC where the honeypot instance resides.
   * > You can call the [DescribeVpcList](~~DescribeVpcList~~) operation to obtain the VPC name.
   * 
   * @example
   * abcnet
   */
  vpcName?: string;
  /**
   * @remarks
   * The region ID of the VPC where the honeypot instance resides.
   * > You can call the [DescribeVpcList](~~DescribeVpcList~~) operation to obtain the region ID of the VPC.
   * 
   * @example
   * ap-southeast-2
   */
  vpcRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      honeyPotExistence: 'HoneyPotExistence',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      vpcId: 'VpcId',
      vpcName: 'VpcName',
      vpcRegionId: 'VpcRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      honeyPotExistence: 'boolean',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      vpcId: 'string',
      vpcName: 'string',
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

