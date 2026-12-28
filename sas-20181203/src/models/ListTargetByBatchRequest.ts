// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTargetByBatchRequest extends $dara.Model {
  /**
   * @remarks
   * The release batch ID.
   * 
   * This parameter is required. If this parameter is not provided, the service returns a 503 ServiceUnavailable error.
   * 
   * @example
   * 1371
   */
  batchId?: number;
  /**
   * @remarks
   * The current page number for paging in a paged query.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The asset selection dimension. Valid values:
   * 
   * - **0**: Server instance
   * - **1**: Server group
   * - **2**: VPC-connected instance ID
   * 
   * @example
   * 0
   */
  operationBase?: number;
  /**
   * @remarks
   * The maximum number of entries per page for paging in a paged query.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      batchId: 'BatchId',
      currentPage: 'CurrentPage',
      operationBase: 'OperationBase',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchId: 'number',
      currentPage: 'number',
      operationBase: 'number',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

