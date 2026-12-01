// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUsersWithPermissionsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to list the IDs of RAM users or RAM roles. Valid values:
   * 
   * - `SubUser`: Lists the IDs of RAM users.
   * 
   * - `RamRole`: Lists the IDs of RAM roles.
   * 
   * This parameter is required.
   * 
   * @example
   * SubUser
   */
  userType?: string;
  static names(): { [key: string]: string } {
    return {
      userType: 'UserType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      userType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

