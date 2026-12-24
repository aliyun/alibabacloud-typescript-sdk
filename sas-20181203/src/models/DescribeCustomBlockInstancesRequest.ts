// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCustomBlockInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The IP address blocked to prevent brute-force attacks.
   * > Invoke the [DescribeCustomBlockRecords](~~DescribeCustomBlockRecords~~) operation to obtain this parameter.
   * 
   * This parameter is required. If it is not provided, the service returns an InvalidParam fault (HTTP 400), and the error message is: The parameter blockIp should not be empty.
   * 
   * @example
   * 47.92.33.1xx
   */
  blockIp?: string;
  /**
   * @remarks
   * The traffic direction disabled in the custom rule.
   * Valid values:
   * - **in**: Inbound traffic. 
   * - **out**: Outbound traffic.
   * 
   * This parameter is required. If it is not provided, the service returns an InvalidParam fault (HTTP 400), and the error message is: The parameter bound should not be empty.
   * 
   * > Invoke the [DescribeCustomBlockRecords](~~DescribeCustomBlockRecords~~) operation to obtain this parameter.
   * 
   * @example
   * in
   */
  bound?: string;
  /**
   * @remarks
   * The page number of the returned results. Default value: **1**.
   * 
   * @example
   * 8
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of check item entries to display on each page during paging in a paged query. Default value: **20**, which indicates that 20 check item entries are displayed on each page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The enabling status of the rule for the corresponding instance.
   * - **2**: Failed to enable.
   * - **1**: Enabled.
   * - **0**: Disabled.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      blockIp: 'BlockIp',
      bound: 'Bound',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockIp: 'string',
      bound: 'string',
      currentPage: 'number',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

