// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUserDatabasesResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The name of the API operation.
   * 
   * @example
   * dms-dg:GetUserDatabases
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
   * The owner ID of the authorization principal.
   * 
   * @example
   * 1218522260143***
   */
  authPrincipalOwnerId?: string;
  /**
   * @remarks
   * The type of the authorization principal.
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
   * AQEAAAAAaKvGBjQwQzQ3OUI0LUVDNjQtNTIwQi1CRENDLTY5MDVDQ0Y3N0MxRA==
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

export class GetUserDatabasesResponseBodyDbInstanceListDbInstance extends $dara.Model {
  /**
   * @remarks
   * 连接使用的主机
   */
  connectHost?: string;
  connectPort?: number;
  /**
   * @remarks
   * 备注信息
   */
  dbDescription?: string;
  /**
   * @remarks
   * 数据库类型。
   */
  dbType?: string;
  /**
   * @remarks
   * 数据库所在网关ID。
   * 
   * This parameter is required.
   */
  gatewayId?: string;
  /**
   * @remarks
   * 网关名称
   */
  gatewayName?: string;
  /**
   * @remarks
   * 创建时间
   */
  gmtCreate?: number;
  /**
   * @remarks
   * 通过网关所在宿主机去访问数据库的地址。
   * 
   * This parameter is required.
   */
  host?: string;
  /**
   * @remarks
   * 数据库实例ID
   */
  instanceId?: string;
  /**
   * @remarks
   * 当前实例的状态
   */
  instanceStatus?: string;
  /**
   * @remarks
   * 网络类型
   */
  networkType?: string;
  /**
   * @remarks
   * 节点的ID
   */
  nodeId?: string;
  /**
   * @remarks
   * 归属主账号ID
   */
  parentId?: string;
  /**
   * @remarks
   * 通过网关所在宿主机去访问数据库的端口。
   * 
   * This parameter is required.
   */
  port?: number;
  /**
   * @remarks
   * 所在的地域编号
   * 
   * This parameter is required.
   */
  regionId?: string;
  /**
   * @remarks
   * 服务类型
   */
  serviceType?: string;
  /**
   * @remarks
   * 用户ID
   */
  userId?: string;
  /**
   * @remarks
   * VpcId
   */
  vpcId?: string;
  /**
   * @remarks
   * VpcInstanceId
   */
  vpcInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      connectHost: 'ConnectHost',
      connectPort: 'ConnectPort',
      dbDescription: 'DbDescription',
      dbType: 'DbType',
      gatewayId: 'GatewayId',
      gatewayName: 'GatewayName',
      gmtCreate: 'GmtCreate',
      host: 'Host',
      instanceId: 'InstanceId',
      instanceStatus: 'InstanceStatus',
      networkType: 'NetworkType',
      nodeId: 'NodeId',
      parentId: 'ParentId',
      port: 'Port',
      regionId: 'RegionId',
      serviceType: 'ServiceType',
      userId: 'UserId',
      vpcId: 'VpcId',
      vpcInstanceId: 'VpcInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectHost: 'string',
      connectPort: 'number',
      dbDescription: 'string',
      dbType: 'string',
      gatewayId: 'string',
      gatewayName: 'string',
      gmtCreate: 'number',
      host: 'string',
      instanceId: 'string',
      instanceStatus: 'string',
      networkType: 'string',
      nodeId: 'string',
      parentId: 'string',
      port: 'number',
      regionId: 'string',
      serviceType: 'string',
      userId: 'string',
      vpcId: 'string',
      vpcInstanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUserDatabasesResponseBodyDbInstanceList extends $dara.Model {
  dbInstance?: GetUserDatabasesResponseBodyDbInstanceListDbInstance[];
  static names(): { [key: string]: string } {
    return {
      dbInstance: 'DbInstance',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbInstance: { 'type': 'array', 'itemType': GetUserDatabasesResponseBodyDbInstanceListDbInstance },
    };
  }

  validate() {
    if(Array.isArray(this.dbInstance)) {
      $dara.Model.validateArray(this.dbInstance);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUserDatabasesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the request failure.
   */
  accessDeniedDetail?: GetUserDatabasesResponseBodyAccessDeniedDetail;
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
   * The number of added databases.
   * 
   * @example
   * 100
   */
  count?: number;
  dbInstanceList?: GetUserDatabasesResponseBodyDbInstanceList;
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
  success?: string;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      count: 'Count',
      dbInstanceList: 'DbInstanceList',
      errorMsg: 'ErrorMsg',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: GetUserDatabasesResponseBodyAccessDeniedDetail,
      code: 'string',
      count: 'number',
      dbInstanceList: GetUserDatabasesResponseBodyDbInstanceList,
      errorMsg: 'string',
      requestId: 'string',
      success: 'string',
    };
  }

  validate() {
    if(this.accessDeniedDetail && typeof (this.accessDeniedDetail as any).validate === 'function') {
      (this.accessDeniedDetail as any).validate();
    }
    if(this.dbInstanceList && typeof (this.dbInstanceList as any).validate === 'function') {
      (this.dbInstanceList as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

