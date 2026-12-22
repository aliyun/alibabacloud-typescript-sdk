// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsOperateLogsResponseBodyLogs extends $dara.Model {
  /**
   * @remarks
   * The operation action. For example, ADD indicates creation.
   * 
   * @example
   * ADD
   */
  action?: string;
  /**
   * @remarks
   * The time when the operation occurred. The time is in UTC+8. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2024-06-14 08:00:00
   */
  operateTime?: string;
  /**
   * @remarks
   * The type of the business resource involved in the operation.
   * 
   * @example
   * APP_KEY
   */
  type?: string;
  /**
   * @remarks
   * The content of the operation log.
   * 
   * @example
   * Operation log content
   */
  content?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      operateTime: 'OperateTime',
      type: 'Type',
      content: 'content',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      operateTime: 'string',
      type: 'string',
      content: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePdnsOperateLogsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of operation logs for Public DNS.
   */
  logs?: DescribePdnsOperateLogsResponseBodyLogs[];
  /**
   * @remarks
   * The page number of the returned result.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-AA5CC38C5382
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that match the query conditions.
   * 
   * @example
   * 49
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      logs: 'Logs',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logs: { 'type': 'array', 'itemType': DescribePdnsOperateLogsResponseBodyLogs },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.logs)) {
      $dara.Model.validateArray(this.logs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

