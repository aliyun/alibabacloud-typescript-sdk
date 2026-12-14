// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListServerLockRequest extends $dara.Model {
  /**
   * @remarks
   * The start time for the query. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1594373856000
   */
  beginStartDate?: number;
  /**
   * @remarks
   * The domain name to query.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The end of the expiration time range. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1625909856000
   */
  endExpireDate?: number;
  /**
   * @remarks
   * The end time for the query. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1625909856000
   */
  endStartDate?: number;
  /**
   * @remarks
   * The language of the error message returned by the API. Valid values:
   * 
   * - zh: Chinese.
   * - en: English.
   * 
   * Default value: en.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the lock product.
   * 
   * @example
   * 1807**
   */
  lockProductId?: string;
  /**
   * @remarks
   * The field by which to sort the results.
   * 
   * @example
   * EXPIRE_DATE
   */
  orderBy?: string;
  /**
   * @remarks
   * The sort order for business content, such as registration time or expiration time. Valid values: ASC: ascending order. DESC: descending order. Default value: DESC.
   * 
   * @example
   * DESC
   */
  orderByType?: string;
  /**
   * @remarks
   * The page number of the domain name list.
   * 
   * @example
   * 1
   */
  pageNum?: number;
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
   * The registry lock status. Valid values:
   * 
   * - 1: Not enabled.
   * - 2: Enabled.
   * - 3: Disabled.
   * 
   * @example
   * 1
   */
  serverLockStatus?: number;
  /**
   * @remarks
   * The start of the expiration time range. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1594373856000
   */
  startExpireDate?: number;
  /**
   * @remarks
   * The IP address of the user. You can set this parameter to **127.0.0.1**.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  static names(): { [key: string]: string } {
    return {
      beginStartDate: 'BeginStartDate',
      domainName: 'DomainName',
      endExpireDate: 'EndExpireDate',
      endStartDate: 'EndStartDate',
      lang: 'Lang',
      lockProductId: 'LockProductId',
      orderBy: 'OrderBy',
      orderByType: 'OrderByType',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      serverLockStatus: 'ServerLockStatus',
      startExpireDate: 'StartExpireDate',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginStartDate: 'number',
      domainName: 'string',
      endExpireDate: 'number',
      endStartDate: 'number',
      lang: 'string',
      lockProductId: 'string',
      orderBy: 'string',
      orderByType: 'string',
      pageNum: 'number',
      pageSize: 'number',
      serverLockStatus: 'number',
      startExpireDate: 'number',
      userClientIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

