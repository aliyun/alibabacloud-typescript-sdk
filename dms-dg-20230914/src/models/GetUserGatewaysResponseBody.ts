// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUserGatewaysResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The API operation name.
   * 
   * @example
   * dms-dg:GetUserGateways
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
   * The owner ID of the authenticated principal.
   * 
   * @example
   * 1218522260143***
   */
  authPrincipalOwnerId?: string;
  /**
   * @remarks
   * The type of the authenticated principal.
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
   * AQFprivgaa4r4EEyRDc1QjgxLUY2QkMtNTZDNS1BMkFELTQ5NEUzNURBMjQwNQ==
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

export class GetUserGatewaysResponseBodyGatewayListGateway extends $dara.Model {
  /**
   * @remarks
   * 创建用户id
   */
  creatorId?: string;
  /**
   * @remarks
   * 网关版本
   */
  dgVersion?: string;
  /**
   * @remarks
   * 网关异常信息
   */
  exceptionMsg?: string;
  /**
   * @remarks
   * 网关的描述
   */
  gatewayDesc?: string;
  /**
   * @remarks
   * 网关的编号
   */
  gatewayId?: string;
  /**
   * @remarks
   * 网关的名称
   * 
   * This parameter is required.
   */
  gatewayName?: string;
  /**
   * @remarks
   * 异常实例数量
   */
  numOfExceptionInstance?: number;
  /**
   * @remarks
   * 运行中实例数量
   */
  numOfRunningInstance?: number;
  /**
   * @remarks
   * 地域的编号
   */
  regionId?: string;
  /**
   * @remarks
   * 网关的状态
   */
  status?: string;
  /**
   * @remarks
   * 用户的编号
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

export class GetUserGatewaysResponseBodyGatewayList extends $dara.Model {
  gateway?: GetUserGatewaysResponseBodyGatewayListGateway[];
  static names(): { [key: string]: string } {
    return {
      gateway: 'Gateway',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gateway: { 'type': 'array', 'itemType': GetUserGatewaysResponseBodyGatewayListGateway },
    };
  }

  validate() {
    if(Array.isArray(this.gateway)) {
      $dara.Model.validateArray(this.gateway);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUserGatewaysResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access denial details.
   */
  accessDeniedDetail?: GetUserGatewaysResponseBodyAccessDeniedDetail;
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
   * The number of gateways created.
   * 
   * @example
   * 20
   */
  count?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Gateway exception, please launch local dg first
   */
  errorMsg?: string;
  gatewayList?: GetUserGatewaysResponseBodyGatewayList;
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
      count: 'Count',
      errorMsg: 'ErrorMsg',
      gatewayList: 'GatewayList',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: GetUserGatewaysResponseBodyAccessDeniedDetail,
      code: 'string',
      count: 'number',
      errorMsg: 'string',
      gatewayList: GetUserGatewaysResponseBodyGatewayList,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.accessDeniedDetail && typeof (this.accessDeniedDetail as any).validate === 'function') {
      (this.accessDeniedDetail as any).validate();
    }
    if(this.gatewayList && typeof (this.gatewayList as any).validate === 'function') {
      (this.gatewayList as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

