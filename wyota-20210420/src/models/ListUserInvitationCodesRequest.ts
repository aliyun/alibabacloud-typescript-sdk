// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserInvitationCodesRequest extends $dara.Model {
  /**
   * @remarks
   * 按企业 AD 域名筛选（仅 AD 账号适用）；不传则不过滤。
   * 
   * @example
   * corp.example.com
   */
  adDomain?: string;
  /**
   * @remarks
   * The user logon name. Queries all matching records of the user by exact match of the logon name.
   * 
   * @example
   * user-001
   */
  endUserId?: string;
  /**
   * @remarks
   * The user-specific eight-digit management invitation code. Exact match is performed as a string, and leading zeros are retained.
   * 
   * @example
   * 01234567
   */
  invitationCode?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies the keyword for exact match against the invitation code or the user logon name EndUserId. Leading and trailing whitespaces are removed.
   * 
   * @example
   * user-001
   */
  searchKeyword?: string;
  /**
   * @remarks
   * The usage status used to filter the results. ACTIVE indicates that the binding is not completed, and USED indicates that the binding is completed. To determine whether the code has expired, read the Expired field.
   * 
   * @example
   * USED
   */
  status?: string;
  /**
   * @remarks
   * Filters the results by the ID of the terminal group to which the invitation code belongs.
   * 
   * @example
   * tg-example
   */
  terminalGroupId?: string;
  /**
   * @remarks
   * The display name used to search for the user. If no matching user is found, an empty list is returned.
   * 
   * @example
   * Xiaoyun
   */
  userName?: string;
  /**
   * @remarks
   * 按账号类型筛选，取值 SIMPLE（便捷账号）或 AD（企业 AD 域账号）；不传则不过滤。
   * 
   * @example
   * AD
   */
  userType?: string;
  static names(): { [key: string]: string } {
    return {
      adDomain: 'AdDomain',
      endUserId: 'EndUserId',
      invitationCode: 'InvitationCode',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      searchKeyword: 'SearchKeyword',
      status: 'Status',
      terminalGroupId: 'TerminalGroupId',
      userName: 'UserName',
      userType: 'UserType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adDomain: 'string',
      endUserId: 'string',
      invitationCode: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      searchKeyword: 'string',
      status: 'string',
      terminalGroupId: 'string',
      userName: 'string',
      userType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

