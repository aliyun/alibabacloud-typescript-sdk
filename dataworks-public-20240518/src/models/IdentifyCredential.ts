// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IdentifyCredentialDataSource extends $dara.Model {
  /**
   * @remarks
   * The ID of the data source instance.
   * 
   * @example
   * 710007423244
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the data source instance.
   * 
   * @example
   * rm-2zez82ho69yex7s7g
   */
  instanceName?: string;
  /**
   * @remarks
   * The password of the data source.
   * 
   * @example
   * ExamplePass***2026
   */
  password?: string;
  /**
   * @remarks
   * The data source user type. Valid values:
   * - Admin
   * - RegularUser
   * 
   * @example
   * RegularUser
   */
  role?: string;
  /**
   * @remarks
   * The data source type. Valid values:
   * - hive
   * - lindorm_for_engine
   * - starrocks
   * 
   * @example
   * starrocks
   */
  type?: string;
  /**
   * @remarks
   * The username of the data source.
   * 
   * @example
   * tom
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      password: 'Password',
      role: 'Role',
      type: 'Type',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      instanceName: 'string',
      password: 'string',
      role: 'string',
      type: 'string',
      userName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class IdentifyCredential extends $dara.Model {
  /**
   * @remarks
   * The data source.
   */
  dataSource?: IdentifyCredentialDataSource;
  /**
   * @remarks
   * The ID of the workspace. This parameter is optional.
   * 
   * @example
   * 10000
   */
  projectId?: string;
  /**
   * @remarks
   * The DataWorks user ID (baseId) of the target user. This parameter is required when you create an identity credential. To configure a credential for a workspace member, call the [ListProjectMembers](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListProjectMembers) operation and obtain the ID of the target member from PagingInfo.ProjectMembers[].UserId. If UserType is set to Role, prefix the role ID with ROLE_.
   * 
   * @example
   * 1234567890123456
   */
  userId?: string;
  /**
   * @remarks
   * The user type. Valid values:
   * - PrimaryAccount: Alibaba Cloud account.
   * - SubAccount: RAM user.
   * - Role: Role.
   * 
   * @example
   * SubAccount
   */
  userType?: string;
  static names(): { [key: string]: string } {
    return {
      dataSource: 'DataSource',
      projectId: 'ProjectId',
      userId: 'UserId',
      userType: 'UserType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSource: IdentifyCredentialDataSource,
      projectId: 'string',
      userId: 'string',
      userType: 'string',
    };
  }

  validate() {
    if(this.dataSource && typeof (this.dataSource as any).validate === 'function') {
      (this.dataSource as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

