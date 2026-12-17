// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIntranetUserCanAnalysisVpcsRequest extends $dara.Model {
  /**
   * @remarks
   * The query type.
   * 
   * @example
   * CLOUD
   */
  networkType?: string;
  /**
   * @remarks
   * The current page number of the returned data.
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
   * 100
   */
  pageSize?: number;
  /**
   * @remarks
   * The query level, such as a specific VPC under an account.
   * 
   * @example
   * 1
   */
  queryTreeLevel?: number;
  /**
   * @remarks
   * The region ID, returned when the query level is region.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The VPC owner.
   * 
   * @example
   * 1204673843521685
   */
  vpcOwner?: number;
  /**
   * @remarks
   * The VPC type, returned when the query level is VPC type.
   * 
   * @example
   * STANDARD
   */
  vpcType?: string;
  static names(): { [key: string]: string } {
    return {
      networkType: 'NetworkType',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      queryTreeLevel: 'QueryTreeLevel',
      regionId: 'RegionId',
      vpcOwner: 'VpcOwner',
      vpcType: 'VpcType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkType: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      queryTreeLevel: 'number',
      regionId: 'string',
      vpcOwner: 'number',
      vpcType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

