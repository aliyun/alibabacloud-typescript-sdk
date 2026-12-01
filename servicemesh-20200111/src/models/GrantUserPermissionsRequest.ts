// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GrantUserPermissionsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of permissions. The value is a JSON array string. You must pass all permissions. To add a permission, add an item to the list. To delete a permission, remove the item from the list. The following list describes the fields in the example value:
   * 
   * - `IsCustom`: A required parameter. The value is fixed to `true`.
   * 
   * - `Cluster`: The ID of the service mesh instance.
   * 
   * - `RoleName`: The name of the permission. Valid values: `istio-admin`, `istio-ops`, and `istio-readonly`. These values correspond to the administrator, mesh resource administrator, and read-only permissions, respectively.
   * 
   * - `IsRamRole`: The entity to which the permissions are granted. Set the value to `true` if the entity is a RAM role. Otherwise, set the value to `false`.
   * 
   * @example
   * [{"IsCustom":true,"RoleName":"istio-ops","Cluster":"c57b848115458460583a4260cb713****","RoleType":"custom","IsRamRole":false},{"IsCustom":true,"RoleName":"istio-ops","Cluster":"c4ec191f4e12145c09286ea3e2b8f****","RoleType":"custom","IsRamRole":false}]
   */
  permissions?: string;
  /**
   * @remarks
   * The ID of the RAM user or RAM role.
   * 
   * @example
   * 27852573609480****
   */
  subAccountUserId?: string;
  /**
   * @remarks
   * A list of RAM user or RAM role IDs. You can grant permissions to multiple users at a time.
   */
  subAccountUserIds?: string[];
  static names(): { [key: string]: string } {
    return {
      permissions: 'Permissions',
      subAccountUserId: 'SubAccountUserId',
      subAccountUserIds: 'SubAccountUserIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      permissions: 'string',
      subAccountUserId: 'string',
      subAccountUserIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.subAccountUserIds)) {
      $dara.Model.validateArray(this.subAccountUserIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

