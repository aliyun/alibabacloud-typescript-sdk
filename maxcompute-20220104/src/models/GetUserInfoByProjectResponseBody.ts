// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUserInfoByProjectResponseBodyData extends $dara.Model {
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
  /**
   * @remarks
   * The security level of the project member.
   * 
   * @example
   * 0
   */
  securityLevel?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'id',
      name: 'name',
      securityLevel: 'securityLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      name: 'string',
      securityLevel: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUserInfoByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The information about the specified project member.
   */
  data?: GetUserInfoByProjectResponseBodyData;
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
   * The HTTP status code returned for an error response. The example value indicates a parameter validation failure.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The ID of the request. You can use this ID to query request logs and locate exceptions.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetUserInfoByProjectResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

