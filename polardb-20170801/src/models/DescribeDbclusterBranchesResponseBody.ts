// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDBClusterBranchesResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The branch name. The name and letter case returned by the backend are retained.
   * 
   * @example
   * dev
   */
  branchName?: string;
  static names(): { [key: string]: string } {
    return {
      branchName: 'BranchName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      branchName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDBClusterBranchesResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the branch feature is enabled.
   * 
   * @example
   * true
   */
  branchEnabled?: boolean;
  /**
   * @remarks
   * Indicates whether the proxy connection pool is disabled due to the branch feature.
   * 
   * @example
   * true
   */
  connectionPoolDisabled?: boolean;
  /**
   * @remarks
   * The ID of the PolarDB for MySQL cluster.
   * 
   * @example
   * pc-bp1example
   */
  DBClusterId?: string;
  /**
   * @remarks
   * This field is returned only when StatusOnly is set to false. An empty array in list mode has a different meaning from the absence of this field in status mode.
   */
  items?: DescribeDBClusterBranchesResponseBodyItems[];
  /**
   * @remarks
   * This field is returned only in branch list mode. It is not returned in status query mode.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * This field is returned only in branch list mode. It is not returned in status query mode.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * F45FFACC-8A34-4D8C-8D98-4313C73D3529
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the branch feature. Valid values: ON, OFF, and UNKNOWN. ON indicates that the feature is enabled. OFF indicates that the feature is disabled. UNKNOWN indicates that the control status cannot be determined. The backend status is retained, and UNKNOWN is not converted to OFF.
   * 
   * @example
   * ON
   */
  status?: string;
  /**
   * @remarks
   * This field is returned only in branch list mode. It is not returned in status query mode.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      branchEnabled: 'BranchEnabled',
      connectionPoolDisabled: 'ConnectionPoolDisabled',
      DBClusterId: 'DBClusterId',
      items: 'Items',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      status: 'Status',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      branchEnabled: 'boolean',
      connectionPoolDisabled: 'boolean',
      DBClusterId: 'string',
      items: { 'type': 'array', 'itemType': DescribeDBClusterBranchesResponseBodyItems },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      status: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

