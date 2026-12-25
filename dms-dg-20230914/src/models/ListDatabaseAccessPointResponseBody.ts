// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDatabaseAccessPointResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The name of the API operation.
   * 
   * @example
   * dms-dg:ListDatabaseAccessPoint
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
   * The ID of the principal owner.
   * 
   * @example
   * 1218522260143***
   */
  authPrincipalOwnerId?: string;
  /**
   * @remarks
   * The principal type.
   * 
   * @example
   * SubUser
   */
  authPrincipalType?: string;
  /**
   * @remarks
   * The encoded complete diagnostic information.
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

export class ListDatabaseAccessPointResponseBodyDbInstanceAccessPointList extends $dara.Model {
  /**
   * @remarks
   * The IP address of the access point.
   * 
   * @example
   * 10.0.0.0
   */
  accessAddr?: string;
  /**
   * @remarks
   * The port of the access point.
   * 
   * @example
   * 33306
   */
  accessPort?: number;
  /**
   * @remarks
   * The database instance ID.
   * 
   * @example
   * dg-db-n2a285spnpy3****
   */
  dbInstanceId?: string;
  /**
   * @remarks
   * The time when the gateway was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1678342804000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The modification time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1678342804000
   */
  gmtModified?: number;
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * dg-nmz841r7b681****
   */
  routerId?: string;
  /**
   * @remarks
   * The zone ID of the access point.
   * 
   * @example
   * cn-hangzhou-j
   */
  vpcAzoneId?: string;
  /**
   * @remarks
   * The ID of the VPC where the access point is located.
   * 
   * @example
   * vpc-2ze0612ts436tn0sh****
   */
  vpcId?: string;
  /**
   * @remarks
   * The ID of the vSwitch where the access point is located.
   * 
   * @example
   * vsw-8vbgi74rgel72rax4****
   */
  vswitchId?: string;
  static names(): { [key: string]: string } {
    return {
      accessAddr: 'AccessAddr',
      accessPort: 'AccessPort',
      dbInstanceId: 'DbInstanceId',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      routerId: 'RouterId',
      vpcAzoneId: 'VpcAzoneId',
      vpcId: 'VpcId',
      vswitchId: 'VswitchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessAddr: 'string',
      accessPort: 'number',
      dbInstanceId: 'string',
      gmtCreate: 'number',
      gmtModified: 'number',
      routerId: 'string',
      vpcAzoneId: 'string',
      vpcId: 'string',
      vswitchId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDatabaseAccessPointResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access denial details.
   */
  accessDeniedDetail?: ListDatabaseAccessPointResponseBodyAccessDeniedDetail;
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
   * The total number of entries.
   * 
   * @example
   * 1
   */
  count?: number;
  /**
   * @remarks
   * The list of database access points.
   */
  dbInstanceAccessPointList?: ListDatabaseAccessPointResponseBodyDbInstanceAccessPointList[];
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
   * C9ADD2AA-27E3-5D62-A676-092EDC5303C1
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
  success?: string;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      count: 'Count',
      dbInstanceAccessPointList: 'DbInstanceAccessPointList',
      errorMsg: 'ErrorMsg',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: ListDatabaseAccessPointResponseBodyAccessDeniedDetail,
      code: 'string',
      count: 'number',
      dbInstanceAccessPointList: { 'type': 'array', 'itemType': ListDatabaseAccessPointResponseBodyDbInstanceAccessPointList },
      errorMsg: 'string',
      requestId: 'string',
      success: 'string',
    };
  }

  validate() {
    if(this.accessDeniedDetail && typeof (this.accessDeniedDetail as any).validate === 'function') {
      (this.accessDeniedDetail as any).validate();
    }
    if(Array.isArray(this.dbInstanceAccessPointList)) {
      $dara.Model.validateArray(this.dbInstanceAccessPointList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

