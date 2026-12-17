// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCustomerInvitationListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time when the invitation was canceled. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1741008566000
   */
  cancellationTime?: number;
  /**
   * @remarks
   * The user who canceled the invitation. The value can be the logon name of the Alibaba Cloud account or the name of a RAM user.
   * 
   * @example
   * test_123
   */
  cancelledBy?: string;
  /**
   * @remarks
   * The transaction mode. Valid values:
   * - 1: Domestic agency.
   * - 2: Domestic payment on behalf.
   * 
   * @example
   * 1
   */
  customerRebateType?: number;
  /**
   * @remarks
   * The invitation email address.
   * 
   * @example
   * test****@example.com
   */
  invitationEmail?: string;
  /**
   * @remarks
   * The ID of the invitation record.
   * 
   * @example
   * 20001
   */
  invitationId?: number;
  /**
   * @remarks
   * The invitation status. Valid values:
   * - 0: Pending registration.
   * - 2: Registered.
   * - 5: Canceled.
   * - 9: Associated.
   * 
   * @example
   * 9
   */
  invitationStatus?: number;
  /**
   * @remarks
   * The nickname.
   * 
   * @example
   * Zhang San
   */
  nickname?: string;
  /**
   * @remarks
   * The ID of the registration record.
   * 
   * @example
   * 10001
   */
  recordId?: number;
  static names(): { [key: string]: string } {
    return {
      cancellationTime: 'CancellationTime',
      cancelledBy: 'CancelledBy',
      customerRebateType: 'CustomerRebateType',
      invitationEmail: 'InvitationEmail',
      invitationId: 'InvitationId',
      invitationStatus: 'InvitationStatus',
      nickname: 'Nickname',
      recordId: 'RecordId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancellationTime: 'number',
      cancelledBy: 'string',
      customerRebateType: 'number',
      invitationEmail: 'string',
      invitationId: 'number',
      invitationStatus: 'number',
      nickname: 'string',
      recordId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCustomerInvitationListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the RAM permission denial.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The result code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of invitation records.
   */
  data?: GetCustomerInvitationListResponseBodyData[];
  /**
   * @remarks
   * The HTTP status code. This parameter is returned when permission verification fails.
   * 
   * @example
   * 400
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 2103a30617045934095083027d88c5
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: { 'type': 'array', 'itemType': GetCustomerInvitationListResponseBodyData },
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

