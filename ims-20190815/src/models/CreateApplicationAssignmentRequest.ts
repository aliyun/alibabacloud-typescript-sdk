// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateApplicationAssignmentRequest extends $dara.Model {
  /**
   * @remarks
   * The application ID.
   * 
   * Before calling this operation, the assignment type (`AssignmentType`) of the target application must be set to `OnDemand` (on-demand assignment). Valid values of the assignment type:
   * 
   * - `AllowAll`: No assignment is required. All RAM users and roles are allowed to access the application.
   * - `OnDemand`: On-demand assignment. RAM users and roles can access the application only after it is assigned to them.
   * 
   * If the current assignment type of the target application is `AllowAll`, you must first call `SetApplicationAssignmentType` to switch it to `OnDemand`, and then call this operation to assign the application to the specified principal. You can call `GetApplicationProvisionInfo` or `ListApplicationProvisionInfos` to query the current assignment type of the target application.
   * 
   * This parameter is required.
   * 
   * @example
   * 472457090344041****
   */
  appId?: string;
  /**
   * @remarks
   * The principal name of the RAM user or the role name.
   * 
   * - User principal name: The format is `<username>@<account-id>.onaliyun.com`. You can obtain it by calling the `GetUser` or `ListUsers` operation.
   * - Role name: You can obtain it by calling the RAM `ListRoles` operation.
   * 
   * This parameter is required.
   * 
   * @example
   * user@example.onaliyun.com
   */
  principalName?: string;
  /**
   * @remarks
   * The type of the principal to which the application is assigned.
   * 
   * - user: The principal is a RAM user. In this case, PrincipalName must be the user principal name.
   * - role: The principal is a RAM role. In this case, PrincipalName must be the role name.
   * 
   * This parameter is required.
   * 
   * @example
   * user
   */
  principalType?: string;
  static names(): { [key: string]: string } {
    return {
      appId: 'AppId',
      principalName: 'PrincipalName',
      principalType: 'PrincipalType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appId: 'string',
      principalName: 'string',
      principalType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

