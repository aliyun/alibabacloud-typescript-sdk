// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUserGatewayInstancesResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The API operation name.
   * 
   * @example
   * dms-dg:GetUserGatewayInstances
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
   * The ID of the principal owner.
   * 
   * @example
   * 1218522260143***
   */
  authPrincipalOwnerId?: string;
  /**
   * @remarks
   * The type of the principal.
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
   * AQEAAAAAaKvGBjQwQzQ3OUI0LUVDNjQtNTIwQi1CRENDLTY5MDVDQ0Y3N0MxRA==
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

export class GetUserGatewayInstancesResponseBodyGatewayInstanceList extends $dara.Model {
  /**
   * @remarks
   * The connection type.
   * 
   * @example
   * internet
   */
  connectEndpointType?: string;
  /**
   * @remarks
   * The version of the daemon process.
   * 
   * @example
   * 3.0
   */
  currentDaemonVersion?: string;
  /**
   * @remarks
   * The version number.
   * 
   * @example
   * 3.0
   */
  currentVersion?: string;
  /**
   * @remarks
   * The endpoint address.
   * 
   * @example
   * 127.0.XX.XX
   */
  endPoint?: string;
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * dg-159t17m19ps0****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The gateway node ID.
   * 
   * @example
   * dg-node-wJOb0tO-gaaWFCug****
   */
  gatewayInstanceId?: string;
  /**
   * @remarks
   * The status of the gateway node.
   * 
   * @example
   * STOPPED
   */
  gatewayInstanceStatus?: string;
  /**
   * @remarks
   * The timestamp when the gateway node was last updated.
   * 
   * @example
   * 1699330233000
   */
  lastUpdateTime?: number;
  /**
   * @remarks
   * The local IP address.
   * 
   * @example
   * 127.0.XX.XX
   */
  localIP?: string;
  /**
   * @remarks
   * The message.
   * 
   * @example
   * SUCCESS
   */
  message?: string;
  /**
   * @remarks
   * The host.
   * 
   * @example
   * 127.0.0.1
   */
  outputIP?: string;
  /**
   * @remarks
   * The region where the gateway node is located.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      connectEndpointType: 'ConnectEndpointType',
      currentDaemonVersion: 'CurrentDaemonVersion',
      currentVersion: 'CurrentVersion',
      endPoint: 'EndPoint',
      gatewayId: 'GatewayId',
      gatewayInstanceId: 'GatewayInstanceId',
      gatewayInstanceStatus: 'GatewayInstanceStatus',
      lastUpdateTime: 'LastUpdateTime',
      localIP: 'LocalIP',
      message: 'Message',
      outputIP: 'OutputIP',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectEndpointType: 'string',
      currentDaemonVersion: 'string',
      currentVersion: 'string',
      endPoint: 'string',
      gatewayId: 'string',
      gatewayInstanceId: 'string',
      gatewayInstanceStatus: 'string',
      lastUpdateTime: 'number',
      localIP: 'string',
      message: 'string',
      outputIP: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUserGatewayInstancesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial.
   */
  accessDeniedDetail?: GetUserGatewayInstancesResponseBodyAccessDeniedDetail;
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
   * The list of gateway node instances.
   */
  gatewayInstanceList?: GetUserGatewayInstancesResponseBodyGatewayInstanceList[];
  /**
   * @remarks
   * The request ID, which is used to locate logs and troubleshoot issues.
   * 
   * @example
   * 514F794F-7E30-5DAA-97C0-0B0D75DA0259
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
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
      gatewayInstanceList: 'GatewayInstanceList',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: GetUserGatewayInstancesResponseBodyAccessDeniedDetail,
      code: 'string',
      errorMsg: 'string',
      gatewayInstanceList: { 'type': 'array', 'itemType': GetUserGatewayInstancesResponseBodyGatewayInstanceList },
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.accessDeniedDetail && typeof (this.accessDeniedDetail as any).validate === 'function') {
      (this.accessDeniedDetail as any).validate();
    }
    if(Array.isArray(this.gatewayInstanceList)) {
      $dara.Model.validateArray(this.gatewayInstanceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

