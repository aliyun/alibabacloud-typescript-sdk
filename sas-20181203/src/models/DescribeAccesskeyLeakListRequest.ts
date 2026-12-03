// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAccesskeyLeakListRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the page number of the current page during paging in a paged query. Default value: **1**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page in a paged query.  
   * The maximum value of the PageSize parameter is 100. The default number of entries displayed per page during paging is 20. If the PageSize parameter is left empty, 20 entries are returned by default.
   * > Do not leave the PageSize parameter empty.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies the AccessKey ID to query. Only exact match is supported.
   * 
   * @example
   * yourAccessKeyID
   */
  query?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 1232428423234****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies the discovery time of the leak information to query. You can query all AccessKey leak information discovered after this point in time. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1614155361489
   */
  startTs?: number;
  /**
   * @remarks
   * Specifies the processing status of the leaked AccessKey information to query. Valid values:
   * - **pending**: Unprocessed.
   * - **dealed**: Processed.
   * 
   * @example
   * pending
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      query: 'Query',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      startTs: 'StartTs',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      pageSize: 'number',
      query: 'string',
      resourceDirectoryAccountId: 'number',
      startTs: 'number',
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

