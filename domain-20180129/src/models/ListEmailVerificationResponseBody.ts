// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEmailVerificationResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The IP address of the computer used to complete the email verification.
   * 
   * @example
   * 127.0.0.1
   */
  confirmIp?: string;
  /**
   * @remarks
   * The email address being verified.
   * 
   * @example
   * username@example.com
   */
  email?: string;
  /**
   * @remarks
   * The email verification ID. By default, the system automatically generates a serial number.
   * 
   * @example
   * 00000a21fd374da99d9c95b48500000
   */
  emailVerificationNo?: string;
  /**
   * @remarks
   * The time when the database record was created.
   * 
   * @example
   * 2017-12-25 03:38:46
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the database record was updated.
   * 
   * @example
   * 2017-12-25 03:41:11
   */
  gmtModified?: string;
  /**
   * @remarks
   * The IP address from which the user initiated the email verification.
   * 
   * @example
   * 127.0.0.1
   */
  sendIp?: string;
  /**
   * @remarks
   * The time when the email verification token was sent.
   * 
   * @example
   * 2017-12-25 03:38:46
   */
  tokenSendTime?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 0000
   */
  userId?: string;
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
  /**
   * @remarks
   * The time when the email verification was completed.
   * 
   * @example
   * 2017-12-25 03:41:11
   */
  verificationTime?: string;
  static names(): { [key: string]: string } {
    return {
      confirmIp: 'ConfirmIp',
      email: 'Email',
      emailVerificationNo: 'EmailVerificationNo',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      sendIp: 'SendIp',
      tokenSendTime: 'TokenSendTime',
      userId: 'UserId',
      verificationStatus: 'VerificationStatus',
      verificationTime: 'VerificationTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confirmIp: 'string',
      email: 'string',
      emailVerificationNo: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      sendIp: 'string',
      tokenSendTime: 'string',
      userId: 'string',
      verificationStatus: 'number',
      verificationTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEmailVerificationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPageNum?: number;
  /**
   * @remarks
   * The email verification list.
   */
  data?: ListEmailVerificationResponseBodyData[];
  /**
   * @remarks
   * Indicates whether there is a next page.
   * 
   * @example
   * false
   */
  nextPage?: boolean;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 500
   */
  pageSize?: number;
  /**
   * @remarks
   * Indicates whether there is a previous page.
   * 
   * @example
   * false
   */
  prePage?: boolean;
  /**
   * @remarks
   * The unique request ID.
   * 
   * @example
   * 78C60CC3-FF0A-44E2-989A-DDE0597791C3
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 2
   */
  totalItemNum?: number;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 1
   */
  totalPageNum?: number;
  static names(): { [key: string]: string } {
    return {
      currentPageNum: 'CurrentPageNum',
      data: 'Data',
      nextPage: 'NextPage',
      pageSize: 'PageSize',
      prePage: 'PrePage',
      requestId: 'RequestId',
      totalItemNum: 'TotalItemNum',
      totalPageNum: 'TotalPageNum',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPageNum: 'number',
      data: { 'type': 'array', 'itemType': ListEmailVerificationResponseBodyData },
      nextPage: 'boolean',
      pageSize: 'number',
      prePage: 'boolean',
      requestId: 'string',
      totalItemNum: 'number',
      totalPageNum: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

