// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUsersInfoByProjectResponseBodyUserInfo extends $dara.Model {
  /**
   * @remarks
   * The user ID of the project member.
   * 
   * @example
   * 1234567890123456
   */
  id?: string;
  /**
   * @remarks
   * The name of the user in the project.
   * 
   * @example
   * RAM$example_account:example_user
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'id',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListUsersInfoByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code returned when the call fails.
   * 
   * @example
   * ILLEGAL_ARGUMENT
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * projectName cannot be empty
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code returned for an error response, such as a parameter validation failure.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The ID of the request. You can use the request ID to query request logs and troubleshoot issues.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  /**
   * @remarks
   * The list of project members.
   */
  userInfo?: ListUsersInfoByProjectResponseBodyUserInfo[];
  static names(): { [key: string]: string } {
    return {
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
      userInfo: 'userInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
      userInfo: { 'type': 'array', 'itemType': ListUsersInfoByProjectResponseBodyUserInfo },
    };
  }

  validate() {
    if(Array.isArray(this.userInfo)) {
      $dara.Model.validateArray(this.userInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

