// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyGatewayResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The API operation that was performed.
   * 
   * @example
   * dms-dg:ModifyGateway
   */
  authAction?: string;
  /**
   * @remarks
   * The display name of the authentication principal.
   * 
   * @example
   * 23894333884425****
   */
  authPrincipalDisplayName?: string;
  /**
   * @remarks
   * The owner ID of the authentication principal.
   * 
   * @example
   * 1218522260143***
   */
  authPrincipalOwnerId?: string;
  /**
   * @remarks
   * The type of the authentication principal.
   * 
   * @example
   * SubUser
   */
  authPrincipalType?: string;
  /**
   * @remarks
   * The complete encoded diagnostic message.
   * 
   * @example
   * AQEAAAAAaQQYWjRDMkY1NjE1LTQwRDMtNTIyOS1BQjg0LTg0NDE0OTVCNTIwOA==
   */
  encodedDiagnosticMessage?: string;
  /**
   * @remarks
   * The reason for the authentication failure.
   * 
   * @example
   * ExplicitDeny
   */
  noPermissionType?: string;
  /**
   * @remarks
   * The type of policy that caused the authentication failure.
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

export class ModifyGatewayResponseBody extends $dara.Model {
  /**
   * @remarks
   * Details of the request failure.
   */
  accessDeniedDetail?: ModifyGatewayResponseBodyAccessDeniedDetail;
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
   * The result of the operation.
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
   * The request ID. You can use this ID to trace logs and troubleshoot issues.
   * 
   * @example
   * 18071187-5EA1-5DD4-AAD9-F27C5713CD1C
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * 
   * - **true**: The request was successful.
   * 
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
      accessDeniedDetail: ModifyGatewayResponseBodyAccessDeniedDetail,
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

