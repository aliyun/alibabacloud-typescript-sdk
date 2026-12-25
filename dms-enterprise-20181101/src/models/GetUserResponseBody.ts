// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUserResponseBodyUserRoleIdList extends $dara.Model {
  roleIds?: number[];
  static names(): { [key: string]: string } {
    return {
      roleIds: 'RoleIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      roleIds: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.roleIds)) {
      $dara.Model.validateArray(this.roleIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUserResponseBodyUserRoleNameList extends $dara.Model {
  roleNames?: string[];
  static names(): { [key: string]: string } {
    return {
      roleNames: 'RoleNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      roleNames: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.roleNames)) {
      $dara.Model.validateArray(this.roleNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUserResponseBodyUser extends $dara.Model {
  /**
   * @remarks
   * The number of queries on the current day.
   * 
   * @example
   * 3
   */
  curExecuteCount?: number;
  /**
   * @remarks
   * The number of queried rows on the current day.
   * 
   * @example
   * 28
   */
  curResultCount?: number;
  /**
   * @remarks
   * The DingTalk chatbot used to receive message notifications.
   * 
   * > - If you have configured a DingTalk chatbot in the **Notification** settings by clicking the profile picture in the upper-right corner of the console, this parameter is returned.
   * > - If you have not configured a DingTalk chatbot, this parameter is not returned.
   * 
   * @example
   * https://XXX.dingtalk.com/robot/send?access_token=***
   */
  dingRobot?: string;
  /**
   * @remarks
   * The email address used to receive message notifications.
   * 
   * > - If you have configured an email address in the **Notification** settings by clicking the profile picture in the upper-right corner of the console, this parameter is returned.
   * > - If you have not configured an email address, this parameter is not returned.
   * 
   * @example
   * Uesr_email
   */
  email?: string;
  /**
   * @remarks
   * The time when the user last logged on to the console.
   * 
   * @example
   * 2021-11-08 11:26:21
   */
  lastLoginTime?: string;
  /**
   * @remarks
   * The maximum number of queries on the current day.
   * 
   * @example
   * 2000
   */
  maxExecuteCount?: number;
  /**
   * @remarks
   * The maximum number of queried rows on the current day.
   * 
   * @example
   * 10000
   */
  maxResultCount?: number;
  /**
   * @remarks
   * The mobile phone number of the user.
   * 
   * > - If you have configured a mobile phone number in the **Notification** settings by clicking the profile picture in the upper-right corner of the console, this parameter is returned.
   * > - If you have not configured a mobile phone number, this parameter is not returned.
   * 
   * @example
   * 1389223****
   */
  mobile?: string;
  /**
   * @remarks
   * The nickname of the user.
   * 
   * @example
   * User_NickName
   */
  nickName?: string;
  /**
   * @remarks
   * The notification methods. Multiple values may be returned. Valid values:
   * 
   * - **SMS**: text message
   * - **EMAIL**: email
   * - **DINGDING**: DingTalk
   * - **DINGROBOT**: DingTalk chatbot
   * - **WEBHOOK**: webhook
   * 
   * @example
   * EMAIL
   */
  notificationMode?: string;
  /**
   * @remarks
   * The UID of the Alibaba Cloud account.
   * > A single Alibaba Cloud account UID can contain multiple RAM user UIDs.
   * 
   * @example
   * 140692647406****
   */
  parentUid?: number;
  roleIdList?: GetUserResponseBodyUserRoleIdList;
  roleNameList?: GetUserResponseBodyUserRoleNameList;
  /**
   * @remarks
   * The signature method for the webhook. Valid values:
   * - **NONE**: no signature
   * - **HMAC_SHA1**: HMAC_SHA1
   * 
   * @example
   * NONE
   */
  signatureMethod?: string;
  /**
   * @remarks
   * The user state. Valid values:
   * - **NORMAL**: normal
   * - **DISABLE**: disabled
   * - **DELETE**: deleted
   * 
   * @example
   * NORMAL
   */
  state?: string;
  /**
   * @remarks
   * The UID of the target user.
   * 
   * @example
   * 22275482072787****
   */
  uid?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 51****
   */
  userId?: string;
  /**
   * @remarks
   * The webhook used to receive message notifications.
   * 
   * > - If you have configured a webhook, the system sends message notifications to the specified URL when notifications are generated in DMS.
   * > - If you have not configured a webhook, this parameter is not returned.
   * 
   * @example
   * http://dms-XXX.aliyun.com:8***
   */
  webhook?: string;
  static names(): { [key: string]: string } {
    return {
      curExecuteCount: 'CurExecuteCount',
      curResultCount: 'CurResultCount',
      dingRobot: 'DingRobot',
      email: 'Email',
      lastLoginTime: 'LastLoginTime',
      maxExecuteCount: 'MaxExecuteCount',
      maxResultCount: 'MaxResultCount',
      mobile: 'Mobile',
      nickName: 'NickName',
      notificationMode: 'NotificationMode',
      parentUid: 'ParentUid',
      roleIdList: 'RoleIdList',
      roleNameList: 'RoleNameList',
      signatureMethod: 'SignatureMethod',
      state: 'State',
      uid: 'Uid',
      userId: 'UserId',
      webhook: 'Webhook',
    };
  }

  static types(): { [key: string]: any } {
    return {
      curExecuteCount: 'number',
      curResultCount: 'number',
      dingRobot: 'string',
      email: 'string',
      lastLoginTime: 'string',
      maxExecuteCount: 'number',
      maxResultCount: 'number',
      mobile: 'string',
      nickName: 'string',
      notificationMode: 'string',
      parentUid: 'number',
      roleIdList: GetUserResponseBodyUserRoleIdList,
      roleNameList: GetUserResponseBodyUserRoleNameList,
      signatureMethod: 'string',
      state: 'string',
      uid: 'string',
      userId: 'string',
      webhook: 'string',
    };
  }

  validate() {
    if(this.roleIdList && typeof (this.roleIdList as any).validate === 'function') {
      (this.roleIdList as any).validate();
    }
    if(this.roleNameList && typeof (this.roleNameList as any).validate === 'function') {
      (this.roleNameList as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUserResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Unknown server error
   */
  errorMessage?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 804BB128-CAFA-5DD0-BA1E-43DDE488****
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the request is successful. Valid values:
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The user information.
   */
  user?: GetUserResponseBodyUser;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
      user: 'User',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
      user: GetUserResponseBodyUser,
    };
  }

  validate() {
    if(this.user && typeof (this.user as any).validate === 'function') {
      (this.user as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

