// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserInvitationCodesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The enterprise AD domain name. This field is empty for convenience accounts.
   * 
   * @example
   * corp.example.com
   */
  adDomain?: string;
  /**
   * @remarks
   * The time when the binding of the code is completed, including the time zone offset. This field is empty if the binding is not completed.
   * 
   * @example
   * 2026-10-15T08:05:00.000+00:00
   */
  bindTime?: string;
  /**
   * @remarks
   * The user logon name corresponding to the code.
   * 
   * @example
   * user-001
   */
  endUserId?: string;
  /**
   * @remarks
   * The expiration time of the invitation code, including the time zone offset. This field is empty if the code is permanently valid.
   * 
   * @example
   * 2026-10-16T08:00:00.000+00:00
   */
  expireTime?: string;
  /**
   * @remarks
   * The expiration flag determined by the server. true indicates that the code has expired. false indicates that the code has not expired or is permanently valid. To determine the binding result, you must also read Status.
   * 
   * @example
   * false
   */
  expired?: boolean;
  /**
   * @remarks
   * The creation time of the invitation code, including the time zone offset.
   * 
   * @example
   * 2026-10-15T08:00:00.000+00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The user-specific eight-digit management invitation code, which may contain leading zeros.
   * 
   * @example
   * 01234567
   */
  invitationCode?: string;
  /**
   * @remarks
   * The client platform of the terminal. This field can be empty if platform information is not obtained.
   * 
   * @example
   * Windows
   */
  platform?: string;
  /**
   * @remarks
   * The usage status of the invitation code. USED indicates that the binding is completed. ACTIVE indicates that the binding is not completed. If the status is ACTIVE and Uuid has a value, it indicates that the device has occupied the code.
   * 
   * @example
   * USED
   */
  status?: string;
  /**
   * @remarks
   * The ID of the terminal group corresponding to the code.
   * 
   * @example
   * tg-example
   */
  terminalGroupId?: string;
  /**
   * @remarks
   * The name of the terminal group. This field can be empty if group information is not obtained.
   * 
   * @example
   * R&D terminal
   */
  terminalGroupName?: string;
  /**
   * @remarks
   * The display name of the user. If the user has a different nickname, both the logon name and the nickname are returned. This field can be empty if user details are not obtained.
   * 
   * @example
   * user-001 (Xiaoyun)
   */
  userName?: string;
  /**
   * @remarks
   * The account type. Valid values: SIMPLE (convenience account) and AD (enterprise AD domain account).
   * 
   * @example
   * AD
   */
  userType?: string;
  /**
   * @remarks
   * The UUID of the terminal that occupies or has redeemed the code. An empty value indicates that no device currently occupies the code. If a value is present, check Status to determine whether the binding is completed.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000002
   */
  uuid?: string;
  /**
   * @remarks
   * The validity period of the invitation code, in minutes. A value of -1 indicates that the code is permanently valid.
   * 
   * @example
   * 1440
   */
  validityMinutes?: number;
  static names(): { [key: string]: string } {
    return {
      adDomain: 'AdDomain',
      bindTime: 'BindTime',
      endUserId: 'EndUserId',
      expireTime: 'ExpireTime',
      expired: 'Expired',
      gmtCreate: 'GmtCreate',
      invitationCode: 'InvitationCode',
      platform: 'Platform',
      status: 'Status',
      terminalGroupId: 'TerminalGroupId',
      terminalGroupName: 'TerminalGroupName',
      userName: 'UserName',
      userType: 'UserType',
      uuid: 'Uuid',
      validityMinutes: 'ValidityMinutes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adDomain: 'string',
      bindTime: 'string',
      endUserId: 'string',
      expireTime: 'string',
      expired: 'boolean',
      gmtCreate: 'string',
      invitationCode: 'string',
      platform: 'string',
      status: 'string',
      terminalGroupId: 'string',
      terminalGroupName: 'string',
      userName: 'string',
      userType: 'string',
      uuid: 'string',
      validityMinutes: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListUserInvitationCodesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business error code. This field can be empty if the query is successful.
   * 
   * @example
   * PARAM_ERROR
   */
  code?: string;
  /**
   * @remarks
   * The current page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The matched invitation code records on the current page, returned in descending order of record ID.
   */
  data?: ListUserInvitationCodesResponseBodyData[];
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * A reserved field in the paginated response. This value is not set in this operation. Use Status, Expired, and Uuid to determine the invitation code status.
   * 
   * @example
   * 0
   */
  isVip?: number;
  /**
   * @remarks
   * The business error message. This field can be empty if the query is successful.
   * 
   * @example
   * Parameter error
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to locate call logs.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the query is successful. true indicates success. false indicates failure.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of records that meet the filter conditions.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      currentPage: 'CurrentPage',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      isVip: 'IsVip',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      currentPage: 'number',
      data: { 'type': 'array', 'itemType': ListUserInvitationCodesResponseBodyData },
      httpStatusCode: 'number',
      isVip: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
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

