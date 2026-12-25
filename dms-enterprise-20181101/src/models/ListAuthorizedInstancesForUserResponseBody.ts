// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAuthorizedInstancesForUserResponseBodyInstancesPermissionDetail extends $dara.Model {
  /**
   * @remarks
   * The object type of the operation.
   * 
   * @example
   * DATABASE
   */
  dsType?: string;
  /**
   * @remarks
   * The expiration time of the permission.
   * 
   * @example
   * 2024-12-06 10:00:00
   */
  expireDate?: string;
  /**
   * @remarks
   * If the permission source is a access policy, this field includes the name of the access policy and the operations that the user is allowed to perform.
   * 
   * @example
   * Access policy approved. Policy name: INSTANCE_OWNER. Allowed operations: instance:InstanceQuery
   */
  message?: string;
  /**
   * @remarks
   * The permission type. Valid values:
   * - **QUERY**: Query.
   * - **EXPORT**: Export.
   * - **CORRECT**: Change.
   * 
   * @example
   * CORRECT
   */
  permType?: string;
  static names(): { [key: string]: string } {
    return {
      dsType: 'DsType',
      expireDate: 'ExpireDate',
      message: 'Message',
      permType: 'PermType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dsType: 'string',
      expireDate: 'string',
      message: 'string',
      permType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAuthorizedInstancesForUserResponseBodyInstances extends $dara.Model {
  /**
   * @remarks
   * The database type.
   * 
   * @example
   * MySQL
   */
  dbType?: string;
  /**
   * @remarks
   * The environment type of the instance.
   * 
   * @example
   * product
   */
  envType?: string;
  /**
   * @remarks
   * The endpoint of the instance.
   * 
   * @example
   * rm-2zex9lrc0gz0****.mysql.rds.aliyuncs.com
   */
  host?: string;
  /**
   * @remarks
   * The alias of the instance.
   * 
   * @example
   * DMS_TEST
   */
  instanceAlias?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * 21****
   */
  instanceId?: string;
  /**
   * @remarks
   * The permission details. The format of the permission details varies based on the permission source. The following example shows the permission details when the permission source is a regular permission.
   */
  permissionDetail?: ListAuthorizedInstancesForUserResponseBodyInstancesPermissionDetail;
  /**
   * @remarks
   * The connection port of the instance.
   * 
   * @example
   * 3306
   */
  port?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 51****
   */
  userId?: string;
  /**
   * @remarks
   * The username.
   * 
   * @example
   * user_test
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      dbType: 'DbType',
      envType: 'EnvType',
      host: 'Host',
      instanceAlias: 'InstanceAlias',
      instanceId: 'InstanceId',
      permissionDetail: 'PermissionDetail',
      port: 'Port',
      userId: 'UserId',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbType: 'string',
      envType: 'string',
      host: 'string',
      instanceAlias: 'string',
      instanceId: 'string',
      permissionDetail: ListAuthorizedInstancesForUserResponseBodyInstancesPermissionDetail,
      port: 'string',
      userId: 'string',
      userName: 'string',
    };
  }

  validate() {
    if(this.permissionDetail && typeof (this.permissionDetail as any).validate === 'function') {
      (this.permissionDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAuthorizedInstancesForUserResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of instances that the user has permissions to access.
   */
  instances?: ListAuthorizedInstancesForUserResponseBodyInstances[];
  /**
   * @remarks
   * The request ID. You can use the request ID to locate logs and troubleshoot issues.
   * 
   * @example
   * B7DB89CC-017D-5503-8953-38FFE241A618
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      instances: 'Instances',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instances: { 'type': 'array', 'itemType': ListAuthorizedInstancesForUserResponseBodyInstances },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instances)) {
      $dara.Model.validateArray(this.instances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

