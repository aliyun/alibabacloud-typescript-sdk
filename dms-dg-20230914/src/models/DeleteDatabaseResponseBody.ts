// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDatabaseResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The API operation name.
   * 
   * @example
   * dms-dg:DeleteDatabase
   */
  authAction?: string;
  /**
   * @remarks
   * The identity identifier used for authentication in the request.
   * 
   * @example
   * 23894333884425****
   */
  authPrincipalDisplayName?: string;
  /**
   * @remarks
   * The ID of the authorized principal owner.
   * 
   * @example
   * 1218522260143***
   */
  authPrincipalOwnerId?: string;
  /**
   * @remarks
   * The type of the authorized principal.
   * 
   * @example
   * SubUser
   */
  authPrincipalType?: string;
  /**
   * @remarks
   * The encoded complete diagnostic message.
   * 
   * @example
   * AQFpaFA9aWhQPUVGNTY4MDU3LTE1OEQtMzYwMi05RkM5LUM0MEJGRjA4RkExOQ==
   */
  encodedDiagnosticMessage?: string;
  /**
   * @remarks
   * The cause of the authentication failure.
   * 
   * @example
   * ExplicitDeny
   */
  noPermissionType?: string;
  /**
   * @remarks
   * The type of the policy that caused the authentication failure.
   * 
   * @example
   * COST_OPTIMIZED
   */
  policyType?: string;
  static names(): { [key: string]: string } {
    return {
      authAction: 'AuthAction',
      authPrincipalDisplayName: 'AuthPrincipalDisplayName',
      authPrincipalOwnerId: 'AuthPrincipalOwnerId',
      authPrincipalType: 'AuthPrincipalType',
      encodedDiagnosticMessage: 'EncodedDiagnosticMessage',
      noPermissionType: 'NoPermissionType',
      policyType: 'PolicyType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authAction: 'string',
      authPrincipalDisplayName: 'string',
      authPrincipalOwnerId: 'string',
      authPrincipalType: 'string',
      encodedDiagnosticMessage: 'string',
      noPermissionType: 'string',
      policyType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DeleteDatabaseResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the request failure.
   */
  accessDeniedDetail?: DeleteDatabaseResponseBodyAccessDeniedDetail;
  /**
   * @remarks
   * The response code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned result.
   * 
   * @example
   * SUCCESS
   */
  data?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Gateway exception, please launch local dg first
   */
  errorMsg?: string;
  /**
   * @remarks
   * The request ID, which is used to locate logs and troubleshoot issues.
   * 
   * @example
   * B9FB545B-03E3-5AE3-9D9E-2FE26EE2C48F
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * 
   * - **true**: The request was successful.                                 
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      errorMsg: 'ErrorMsg',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: DeleteDatabaseResponseBodyAccessDeniedDetail,
      code: 'string',
      data: 'string',
      errorMsg: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.accessDeniedDetail && typeof (this.accessDeniedDetail as any).validate === 'function') {
      (this.accessDeniedDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

