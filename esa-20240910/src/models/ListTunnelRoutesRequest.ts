// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTunnelRoutesRequest extends $dara.Model {
  /**
   * @remarks
   * The page number, starting from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The region where the cloud resource resides.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The field by which to sort the results. Valid values: CreateTime (creation time) and UpdateTime (update time). If you leave this parameter empty, the results are sorted by route ID. If the time values are the same, the results are sorted by route ID in the same direction.
   * 
   * @example
   * CreateTime
   */
  sortBy?: string;
  /**
   * @remarks
   * The sort order. Valid values: asc (ascending) and desc (descending). Default value: desc. This parameter also applies to queries for a single tunnel and all routes under the account.
   * 
   * @example
   * desc
   */
  sortOrder?: string;
  /**
   * @remarks
   * The status of the tunnel route.
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * The type of the cloud resource.
   * 
   * @example
   * ECS
   */
  type?: string;
  /**
   * @remarks
   * The ID of the VPC tunnel. If you leave this parameter empty, the routes of all tunnels under the current account are queried.
   * 
   * @example
   * 1234567890
   */
  vpcTunnelId?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      region: 'Region',
      sortBy: 'SortBy',
      sortOrder: 'SortOrder',
      status: 'Status',
      type: 'Type',
      vpcTunnelId: 'VpcTunnelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      region: 'string',
      sortBy: 'string',
      sortOrder: 'string',
      status: 'string',
      type: 'string',
      vpcTunnelId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

