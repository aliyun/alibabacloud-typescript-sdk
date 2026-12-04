// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PageQueryProjectUserInfoResponseBodyDataProjectUserInfoList extends $dara.Model {
  /**
   * @remarks
   * The account type. sub indicates a RAM user, customer indicates an Alibaba Cloud account, and AssumedRoleUser indicates a temporary role identity.
   * 
   * @example
   * sub
   */
  accountType?: string;
  /**
   * @remarks
   * The display name in the user profile. This field may not be returned if the profile is unavailable.
   * 
   * @example
   * Sample user
   */
  displayName?: string;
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
   * The project security level returned in the current list. If not set, 0 is returned.
   * 
   * @example
   * 0
   */
  securityLevel?: number;
  static names(): { [key: string]: string } {
    return {
      accountType: 'accountType',
      displayName: 'displayName',
      id: 'id',
      name: 'name',
      securityLevel: 'securityLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountType: 'string',
      displayName: 'string',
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

export class PageQueryProjectUserInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The page number of the current query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page requested.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of members on the current page.
   */
  projectUserInfoList?: PageQueryProjectUserInfoResponseBodyDataProjectUserInfoList[];
  /**
   * @remarks
   * The total number of members that meet the filter conditions.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      projectUserInfoList: 'projectUserInfoList',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      projectUserInfoList: { 'type': 'array', 'itemType': PageQueryProjectUserInfoResponseBodyDataProjectUserInfoList },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.projectUserInfoList)) {
      $dara.Model.validateArray(this.projectUserInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PageQueryProjectUserInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The project members and pagination information returned based on the filter conditions.
   */
  data?: PageQueryProjectUserInfoResponseBodyData;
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
   * The HTTP status code returned for an error response. The example indicates a parameter validation failure.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The ID of the request. You can use the request ID to query logs and troubleshoot issues.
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
      data: PageQueryProjectUserInfoResponseBodyData,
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

