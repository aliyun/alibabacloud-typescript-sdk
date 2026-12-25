// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FindUserGatewayByIdResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The name of the API operation.
   * 
   * @example
   * dms-dg:FindUserGatewayById
   */
  authAction?: string;
  /**
   * @remarks
   * The identity used for authentication in the request.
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
   * The encoded complete diagnostic message.
   * 
   * @example
   * AQEAAAAAaEo6p0VFOTM5RkEwLTRBRUItNTA5NS04Q0JGLTJFRjUxNDJDRjkwQg==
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

export class FindUserGatewayByIdResponseBodyGateway extends $dara.Model {
  /**
   * @remarks
   * The creator of the gateway.
   * 
   * @example
   * test_user
   */
  creatorId?: string;
  /**
   * @remarks
   * The DG version.
   * 
   * @example
   * 3.0
   */
  dgVersion?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Gateway exception, please launch local dg first
   */
  exceptionMsg?: string;
  /**
   * @remarks
   * The gateway description.
   * 
   * @example
   * test
   */
  gatewayDesc?: string;
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * dg-pv33g51gw69h****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The gateway name.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  gatewayName?: string;
  /**
   * @remarks
   * The number of abnormal gateway nodes.
   * 
   * @example
   * 3
   */
  numOfExceptionInstance?: number;
  /**
   * @remarks
   * The number of running gateway nodes.
   * 
   * @example
   * 3
   */
  numOfRunningInstance?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 100****
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      creatorId: 'CreatorId',
      dgVersion: 'DgVersion',
      exceptionMsg: 'ExceptionMsg',
      gatewayDesc: 'GatewayDesc',
      gatewayId: 'GatewayId',
      gatewayName: 'GatewayName',
      numOfExceptionInstance: 'NumOfExceptionInstance',
      numOfRunningInstance: 'NumOfRunningInstance',
      regionId: 'RegionId',
      status: 'Status',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creatorId: 'string',
      dgVersion: 'string',
      exceptionMsg: 'string',
      gatewayDesc: 'string',
      gatewayId: 'string',
      gatewayName: 'string',
      numOfExceptionInstance: 'number',
      numOfRunningInstance: 'number',
      regionId: 'string',
      status: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class FindUserGatewayByIdResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial.
   */
  accessDeniedDetail?: FindUserGatewayByIdResponseBodyAccessDeniedDetail;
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
   * The error message.
   * 
   * @example
   * Gateway exception, please launch local dg first
   */
  errorMsg?: string;
  /**
   * @remarks
   * The gateway details.
   */
  gateway?: FindUserGatewayByIdResponseBodyGateway;
  /**
   * @remarks
   * The request ID, which is used to locate logs and troubleshoot issues.
   * 
   * @example
   * 41FC4DFE-EA8A-5A56-A16C-F607C3409C79
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the request is successful. Valid values:
   * 
   * - **true**: The request is successful.                                 
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      errorMsg: 'ErrorMsg',
      gateway: 'Gateway',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: FindUserGatewayByIdResponseBodyAccessDeniedDetail,
      code: 'string',
      errorMsg: 'string',
      gateway: FindUserGatewayByIdResponseBodyGateway,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.accessDeniedDetail && typeof (this.accessDeniedDetail as any).validate === 'function') {
      (this.accessDeniedDetail as any).validate();
    }
    if(this.gateway && typeof (this.gateway as any).validate === 'function') {
      (this.gateway as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

