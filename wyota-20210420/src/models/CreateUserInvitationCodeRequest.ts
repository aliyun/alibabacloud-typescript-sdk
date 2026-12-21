// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUserInvitationCodeRequest extends $dara.Model {
  /**
   * @remarks
   * UserType 为 AD 时必填，指定账号所属的企业 AD 域名；SIMPLE 用户不传。
   * 
   * @example
   * corp.example.com
   */
  adDomain?: string;
  /**
   * @remarks
   * The logon identifier (EndUserId) of a single user, used for compatibility with single-user creation. You must specify either this parameter or EndUserIds, but not both. If neither is specified, PARAMETER_MISSING is returned. If both are specified, PARAM_ERROR is returned.
   * 
   * @example
   * user-001
   */
  endUserId?: string;
  /**
   * @remarks
   * The array of user logon identifiers (EndUserIds). You must specify either this parameter or EndUserId. You can specify 1 to 100 unique, non-empty strings at a time, and a code is generated for each user. If any user does not exist, USER_NOT_FOUND is returned. If the array is empty, or contains duplicate items, empty items, or non-string items, PARAM_ERROR is returned.
   */
  endUserIds?: string[];
  /**
   * @remarks
   * The ID of the terminal group. The group must belong to the current account and must not be deleted. After the corresponding terminal uses the management code to complete management, it is added to this group. If the group does not exist, is deleted, or does not belong to the current account, TERMINAL_GROUP_NOT_FOUND is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * tg-example
   */
  terminalGroupId?: string;
  /**
   * @remarks
   * 用户类型，取值 SIMPLE（便捷账号，默认）或 AD（企业 AD 域账号）。
   * 
   * @example
   * AD
   */
  userType?: string;
  /**
   * @remarks
   * The validity period of the management code, in minutes. A value of -1 indicates that the code is permanently valid. For values between 60 and 1440, only integer multiples of 60 (1 to 24 hours) are allowed. For values greater than 1440, only integer multiples of 1440 are allowed, up to a maximum of 12960 (2 to 9 days). If any other value is specified, PARAM_ERROR is returned. The server calculates the validity period based on this duration.
   * 
   * This parameter is required.
   * 
   * @example
   * 1440
   */
  validityMinutes?: number;
  static names(): { [key: string]: string } {
    return {
      adDomain: 'AdDomain',
      endUserId: 'EndUserId',
      endUserIds: 'EndUserIds',
      terminalGroupId: 'TerminalGroupId',
      userType: 'UserType',
      validityMinutes: 'ValidityMinutes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adDomain: 'string',
      endUserId: 'string',
      endUserIds: { 'type': 'array', 'itemType': 'string' },
      terminalGroupId: 'string',
      userType: 'string',
      validityMinutes: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.endUserIds)) {
      $dara.Model.validateArray(this.endUserIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

