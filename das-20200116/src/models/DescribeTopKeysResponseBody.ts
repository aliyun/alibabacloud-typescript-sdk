// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTopKeysResponseBodyDataList extends $dara.Model {
  /**
   * @example
   * 4
   */
  blocksRead?: number;
  /**
   * @example
   * 192.0.2.10:52341
   */
  clientAddress?: string;
  /**
   * @example
   * 2.7.0
   */
  clientVersion?: string;
  /**
   * @example
   * 2026-12-06T10:13:20Z
   */
  executeTime?: string;
  /**
   * @example
   * Get
   */
  method?: string;
  /**
   * @example
   * GET
   */
  operation?: string;
  /**
   * @example
   * 1796552000000
   */
  originTime?: number;
  /**
   * @example
   * userId,1001
   */
  primaryKeys?: string;
  /**
   * @example
   * 12.5
   */
  qps?: number;
  /**
   * @example
   * Get {"row":"user:1001"}
   */
  request?: string;
  /**
   * @example
   * user:1001
   */
  rowKey?: string;
  /**
   * @example
   * 3.2
   */
  rt?: number;
  /**
   * @example
   * default.users
   */
  tableName?: string;
  /**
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
  list?: DescribeTopKeysResponseBodyDataList[];
  /**
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @example
   * 10
   */
  pageSize?: number;
  /**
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
   * @example
   * 200
   */
  code?: string;
  data?: DescribeTopKeysResponseBodyData;
  /**
   * @example
   * Successful
   */
  message?: string;
  /**
   * @example
   * A1B2C3D4-5678-9012-3456-7890ABCDEF12
   */
  requestId?: string;
  /**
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

