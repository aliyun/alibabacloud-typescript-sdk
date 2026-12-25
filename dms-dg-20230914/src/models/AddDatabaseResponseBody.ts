// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class AddDatabaseResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The name of the API operation.
   * 
   * @example
   * dms-dg:AddDatabase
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
   * The ID of the authentication principal owner.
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
   * The encoded full diagnostic message.
   * 
   * @example
   * AQFpaFA9aWhQPUVGNTY4MDU3LTE1OEQtMzYwMi05RkM5LUM0MEJGRjA4RkExOQ==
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

export class AddDatabaseResponseBodyDbInstance extends $dara.Model {
  /**
   * @remarks
   * The mapped address of the database connection on the Database Gateway side.
   * 
   * @example
   * 10.0.0.1
   */
  connectHost?: string;
  /**
   * @remarks
   * The mapped port of the database connection on the Database Gateway side.
   * 
   * @example
   * 32875
   */
  connectPort?: number;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * test
   */
  dbDescription?: string;
  /**
   * @remarks
   * The type of the database.
   * 
   * @example
   * MYSQL
   */
  dbType?: string;
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * dg-8d9bqu1030*****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The name of the gateway.
   * 
   * @example
   * test
   */
  gatewayName?: string;
  /**
   * @remarks
   * The address used to access the database through the host where the gateway is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * 127.0.0.1
   */
  host?: string;
  /**
   * @remarks
   * The instance ID of the database connection.
   * 
   * @example
   * dg-db-rgfg9p4586o*****
   */
  instanceId?: string;
  /**
   * @remarks
   * The current status of the Database Gateway instance.
   * 
   * @example
   * SUCCESS
   */
  instanceStatus?: string;
  /**
   * @remarks
   * The network type of the Database Gateway server.
   * 
   * @example
   * VPC
   */
  networkType?: string;
  /**
   * @remarks
   * The ID of the Database Gateway server node.
   * 
   * @example
   * dg-node-r0SR-E90lsIR*****
   */
  nodeId?: string;
  /**
   * @remarks
   * The ID of the parent Alibaba Cloud account.
   * 
   * @example
   * 167xxxxxxxxxx
   */
  parentId?: string;
  /**
   * @remarks
   * The port used to access the database through the host where the gateway is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * 3306
   */
  port?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The Database Gateway server type.
   * 
   * @example
   * ECS
   */
  serviceType?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 167xxxxxxxxxx
   */
  userId?: string;
  /**
   * @remarks
   * The ID of the VPC where the Database Gateway server resides.
   * 
   * @example
   * vpc-xxxxx
   */
  vpcId?: string;
  /**
   * @remarks
   * The instance ID of the VPC-connected instance.
   * 
   * @example
   * i-xxxxxxx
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

export class AddDatabaseResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the failed request.
   */
  accessDeniedDetail?: AddDatabaseResponseBodyAccessDeniedDetail;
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
   * The list of database connection instances.
   */
  dbInstance?: AddDatabaseResponseBodyDbInstance;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * SYSTEM_ERR
   */
  errorMsg?: string;
  /**
   * @remarks
   * The request ID. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * A8B2EED2-70EF-51F1-8820-914F9AC9BAD2
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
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
      dbInstance: 'DbInstance',
      errorMsg: 'ErrorMsg',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: AddDatabaseResponseBodyAccessDeniedDetail,
      code: 'string',
      dbInstance: AddDatabaseResponseBodyDbInstance,
      errorMsg: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.accessDeniedDetail && typeof (this.accessDeniedDetail as any).validate === 'function') {
      (this.accessDeniedDetail as any).validate();
    }
    if(this.dbInstance && typeof (this.dbInstance as any).validate === 'function') {
      (this.dbInstance as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

