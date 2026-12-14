// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryServerLockResponseBody extends $dara.Model {
  /**
   * @remarks
   * The domain name instance ID.
   * 
   * @example
   * S20190N1DAI4****
   */
  domainInstanceId?: string;
  /**
   * @remarks
   * The queried domain name.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The expiration time. The time format varies based on the site and the Lang parameter. For the Chinese site, the format is yyyy-MM-dd HH:mm:ss and the default time zone of the JVM runtime is used. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd,yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2030-07-10 17:37:36
   */
  expireDate?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2021-07-10 17:37:36
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The last modification time.
   * 
   * @example
   * 2021-07-10 17:37:36
   */
  gmtModified?: string;
  /**
   * @remarks
   * The registry lock instance ID.
   * 
   * @example
   * S2021591IQ28****
   */
  lockInstanceId?: string;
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
   * The request ID.
   * 
   * @example
   * 9DFCF6F8-243C-****-8035-4B12FEFD7D48
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the registry lock. Valid values:
   * 
   * - 1: Not enabled
   * - 2: Enabled
   * - 3: Disabled
   * 
   * @example
   * 2
   */
  serverLockStatus?: number;
  /**
   * @remarks
   * The time when the lock takes effect. The time format varies based on the site and the Lang parameter. For the Chinese site, the format is yyyy-MM-dd HH:mm:ss and the default time zone of the JVM runtime is used. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd,yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2021-07-10 17:37:36
   */
  startDate?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 121000000****
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      domainInstanceId: 'DomainInstanceId',
      domainName: 'DomainName',
      expireDate: 'ExpireDate',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      lockInstanceId: 'LockInstanceId',
      lockProductId: 'LockProductId',
      requestId: 'RequestId',
      serverLockStatus: 'ServerLockStatus',
      startDate: 'StartDate',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainInstanceId: 'string',
      domainName: 'string',
      expireDate: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      lockInstanceId: 'string',
      lockProductId: 'string',
      requestId: 'string',
      serverLockStatus: 'number',
      startDate: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

