// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEmailVerificationRequest extends $dara.Model {
  /**
   * @remarks
   * The start time for querying email verifications. The time is specified as the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1522080000000
   */
  beginCreateTime?: number;
  /**
   * @remarks
   * The email address to be queried. You can specify only one email address at a time.
   * 
   * @example
   * username@example.com
   */
  email?: string;
  /**
   * @remarks
   * The end time for querying email verifications. The time is specified as the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1522080000000
   */
  endCreateTime?: number;
  /**
   * @remarks
   * The language of the error message returned by the API. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * Default value: **en**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The page number of the list. Default value: **1**. You can set this parameter as needed.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: **500**. Maximum value: **5000**. You can set this parameter as needed.
   * 
   * @example
   * 500
   */
  pageSize?: number;
  /**
   * @remarks
   * The IP address of the client. You can set this parameter to **127.0.0.1**.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  /**
   * @remarks
   * The email verification status. Valid values:
   * - **0**: Pending verification.
   * - **1**: Verified.
   * 
   * @example
   * 1
   */
  verificationStatus?: number;
  static names(): { [key: string]: string } {
    return {
      beginCreateTime: 'BeginCreateTime',
      email: 'Email',
      endCreateTime: 'EndCreateTime',
      lang: 'Lang',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      userClientIp: 'UserClientIp',
      verificationStatus: 'VerificationStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginCreateTime: 'number',
      email: 'string',
      endCreateTime: 'number',
      lang: 'string',
      pageNum: 'number',
      pageSize: 'number',
      userClientIp: 'string',
      verificationStatus: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

