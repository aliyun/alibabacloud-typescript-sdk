// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTopKeysResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The number of data blocks read by the big call detail.
   * 
   * @example
   * 4
   */
  blocksRead?: number;
  /**
   * @remarks
   * The client address of the big call detail.
   * 
   * @example
   * 192.0.2.10:52341
   */
  clientAddress?: string;
  /**
   * @remarks
   * The client version of the big call detail.
   * 
   * @example
   * 2.7.0
   */
  clientVersion?: string;
  /**
   * @remarks
   * The UTC time string of the time when the event occurred. The format follows RFC 3339, such as 2026-12-06T10:13:20Z.
   * 
   * @example
   * 2026-12-06T10:13:20Z
   */
  executeTime?: string;
  /**
   * @remarks
   * The request method of the big call detail.
   * 
   * @example
   * Get
   */
  method?: string;
  /**
   * @remarks
   * The operation type of the hotkey detail.
   * 
   * @example
   * GET
   */
  operation?: string;
  /**
   * @remarks
   * The time when the event occurred. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1796552000000
   */
  originTime?: number;
  /**
   * @remarks
   * The primary key-value information of the hotkey detail.
   * 
   * @example
   * userId,1001
   */
  primaryKeys?: string;
  /**
   * @remarks
   * The number of accesses per second for the hotkey detail.
   * 
   * @example
   * 12.5
   */
  qps?: number;
  /**
   * @remarks
   * The request content of the big call detail.
   * 
   * @example
   * Get {"row":"user:1001"}
   */
  request?: string;
  /**
   * @remarks
   * The row primary key value of the hotkey detail. This field is not returned for big call details.
   * 
   * @example
   * user:1001
   */
  rowKey?: string;
  /**
   * @remarks
   * The response time of the hotkey detail, in milliseconds.
   * 
   * @example
   * 3.2
   */
  rt?: number;
  /**
   * @remarks
   * The name of the data table, in the format of namespace.table.
   * 
   * @example
   * default.users
   */
  tableName?: string;
  /**
   * @remarks
   * The throughput of the hotkey detail, in KB/s.
   * 
   * @example
   * 64.0
   */
  throughput?: number;
  static names(): { [key: string]: string } {
    return {
      blocksRead: 'BlocksRead',
      clientAddress: 'ClientAddress',
      clientVersion: 'ClientVersion',
      executeTime: 'ExecuteTime',
      method: 'Method',
      operation: 'Operation',
      originTime: 'OriginTime',
      primaryKeys: 'PrimaryKeys',
      qps: 'Qps',
      request: 'Request',
      rowKey: 'RowKey',
      rt: 'Rt',
      tableName: 'TableName',
      throughput: 'Throughput',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blocksRead: 'number',
      clientAddress: 'string',
      clientVersion: 'string',
      executeTime: 'string',
      method: 'string',
      operation: 'string',
      originTime: 'number',
      primaryKeys: 'string',
      qps: 'number',
      request: 'string',
      rowKey: 'string',
      rt: 'number',
      tableName: 'string',
      throughput: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTopKeysResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The detail list, sorted in descending order of the time when the events occurred.
   */
  list?: DescribeTopKeysResponseBodyDataList[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNo?: number;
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
   * The total number of details that meet the filter conditions.
   * 
   * @example
   * 128
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      list: 'List',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': DescribeTopKeysResponseBodyDataList },
      pageNo: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTopKeysResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The TopKey detail query result, which includes the total number of entries, pagination information, and the detail list.
   */
  data?: DescribeTopKeysResponseBodyData;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * Successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID, which is used to troubleshoot issues.
   * 
   * @example
   * A1B2C3D4-5678-9012-3456-7890ABCDEF12
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. The value is true if the request is successful.
   * 
   * @example
   * true
   */
  success?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: DescribeTopKeysResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

