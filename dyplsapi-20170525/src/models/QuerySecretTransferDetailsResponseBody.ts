// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySecretTransferDetailsResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The city.
   * 
   * @example
   * Hangzhou
   */
  city?: string;
  /**
   * @remarks
   * The reason for the failure.
   * 
   * @example
   * The number does not exist
   */
  failReason?: string;
  /**
   * @remarks
   * The creation time of the number migration record.
   * 
   * @example
   * "2026-11-20 00:00:00"
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The last modification time of the number migration record.
   * 
   * @example
   * "2026-11-20 00:00:00"
   */
  gmtModified?: string;
  /**
   * @remarks
   * id
   * 
   * @example
   * 90
   */
  id?: number;
  /**
   * @remarks
   * The ID of the migration record.
   * 
   * @example
   * 46
   */
  recordId?: number;
  /**
   * @remarks
   * The privacy number.
   * 
   * @example
   * 138XXXXXX
   */
  secretNo?: string;
  /**
   * @remarks
   * The status of the number migration. Valid values:
   * - **0**: The migration failed.
   * - **1**: The migration succeeded.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      city: 'City',
      failReason: 'FailReason',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      recordId: 'RecordId',
      secretNo: 'SecretNo',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      city: 'string',
      failReason: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      recordId: 'number',
      secretNo: 'string',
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

export class QuerySecretTransferDetailsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The key-value pairs of each data item.
   */
  list?: QuerySecretTransferDetailsResponseBodyDataList[];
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
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 87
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
      list: { 'type': 'array', 'itemType': QuerySecretTransferDetailsResponseBodyDataList },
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

export class QuerySecretTransferDetailsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial.
   * 
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code of the request.
   * 
   * - A value of OK indicates that the request is successful.
   * - For other error codes, see [Error codes](https://help.aliyun.com/document_detail/109196.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The struct returned after a successful query.
   */
  data?: QuerySecretTransferDetailsResponseBodyData;
  /**
   * @remarks
   * The message returned in the response.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 123456
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - true: The request is successful. 
   * 
   * - false: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: QuerySecretTransferDetailsResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

