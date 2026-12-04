// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTenantUserResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the user account in the MaxCompute tenant.
   * 
   * @example
   * 100931896542****
   */
  accountId?: string;
  /**
   * @remarks
   * The account name of the tenant user.
   * 
   * @example
   * RAM$example:analytics_reader
   */
  accountName?: string;
  /**
   * @remarks
   * The account type of the tenant user. A value of sub indicates a RAM user.
   * 
   * @example
   * sub
   */
  accountType?: string;
  /**
   * @remarks
   * The display name of the tenant user.
   * 
   * @example
   * analytics_reader
   */
  displayName?: string;
  /**
   * @remarks
   * The list of role names associated with the tenant user.
   */
  roles?: string[];
  /**
   * @remarks
   * The ID of the MaxCompute tenant to which the user belongs.
   * 
   * @example
   * mc-tenant-123456
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'accountId',
      accountName: 'accountName',
      accountType: 'accountType',
      displayName: 'displayName',
      roles: 'roles',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      accountName: 'string',
      accountType: 'string',
      displayName: 'string',
      roles: { 'type': 'array', 'itemType': 'string' },
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.roles)) {
      $dara.Model.validateArray(this.roles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTenantUserResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business data of the queried tenant user.
   */
  data?: GetTenantUserResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the API request, which can be used to troubleshoot issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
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
      data: GetTenantUserResponseBodyData,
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

