// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDBClusterBranchesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the PolarDB for MySQL cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-bp1example
   */
  DBClusterId?: string;
  /**
   * @remarks
   * This parameter takes effect only when StatusOnly is set to false. Default value: 1. Minimum value: 1. If StatusOnly is set to true, this parameter is ignored and validated by the backend based on the query mode.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * This parameter takes effect only when StatusOnly is set to false. Default value: 30. Valid values: 1 to 100. If StatusOnly is set to true, this parameter is ignored and validated by the backend based on the query mode.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies whether to query only the persistent control status. Default value: true. If you set this parameter to true, the kernel branch list is not queried. If you explicitly set this parameter to false, the branch list and pagination information are returned.
   * 
   * @example
   * true
   */
  statusOnly?: boolean;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      statusOnly: 'StatusOnly',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      statusOnly: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

