// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVpcTunnelsRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the VPC tunnel. Fuzzy matching is supported.
   * 
   * @example
   * my-vpc-tunnel
   */
  name?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Maximum value: 100. Default value: 20.
   * 
   * @example
   * 100
   */
  pageSize?: number;
  /**
   * @remarks
   * The field by which to sort the results. Valid values: CreateTime and UpdateTime. If you do not specify this parameter, the results are sorted by tunnel ID. If the time is the same, the results are sorted by tunnel ID in the same direction.
   * 
   * @example
   * CreateTime
   */
  sortBy?: string;
  /**
   * @remarks
   * The sort order. Valid values: asc and desc. Default value: desc.
   * 
   * @example
   * desc
   */
  sortOrder?: string;
  /**
   * @remarks
   * The status of the VPC tunnel.
   * 
   * @example
   * active
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      sortBy: 'SortBy',
      sortOrder: 'SortOrder',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      sortBy: 'string',
      sortOrder: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

