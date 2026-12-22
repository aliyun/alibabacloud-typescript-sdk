// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUnassociatedCustomerResponseBodyInviteInfoListInviteInfo extends $dara.Model {
  accountNickname?: string;
  email?: string;
  gmtCreate?: string;
  inviteId?: number;
  status?: number;
  static names(): { [key: string]: string } {
    return {
      accountNickname: 'AccountNickname',
      email: 'Email',
      gmtCreate: 'GmtCreate',
      inviteId: 'InviteId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountNickname: 'string',
      email: 'string',
      gmtCreate: 'string',
      inviteId: 'number',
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

export class GetUnassociatedCustomerResponseBodyInviteInfoList extends $dara.Model {
  inviteInfo?: GetUnassociatedCustomerResponseBodyInviteInfoListInviteInfo[];
  static names(): { [key: string]: string } {
    return {
      inviteInfo: 'InviteInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inviteInfo: { 'type': 'array', 'itemType': GetUnassociatedCustomerResponseBodyInviteInfoListInviteInfo },
    };
  }

  validate() {
    if(Array.isArray(this.inviteInfo)) {
      $dara.Model.validateArray(this.inviteInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUnassociatedCustomerResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The current page number for pagination.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of records per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 12
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      page: 'Page',
      pageSize: 'PageSize',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      page: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUnassociatedCustomerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. Valid values:
   * 200: OK.
   * 1109: System error.
   * 
   * @example
   * 200
   */
  code?: string;
  inviteInfoList?: GetUnassociatedCustomerResponseBodyInviteInfoList;
  /**
   * @remarks
   * The message information.
   * 
   * @example
   * Success
   */
  message?: string;
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: GetUnassociatedCustomerResponseBodyPageInfo;
  /**
   * @remarks
   * The request ID. Alibaba Cloud uses this ID for error tracking.
   * 
   * @example
   * 23309219-4A34-589D-A3E0-9B2A3BFFD24F
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the current API call itself is successful. Valid values: True and False. This does not indicate the success of subsequent business operations.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      inviteInfoList: 'InviteInfoList',
      message: 'Message',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      inviteInfoList: GetUnassociatedCustomerResponseBodyInviteInfoList,
      message: 'string',
      pageInfo: GetUnassociatedCustomerResponseBodyPageInfo,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.inviteInfoList && typeof (this.inviteInfoList as any).validate === 'function') {
      (this.inviteInfoList as any).validate();
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

