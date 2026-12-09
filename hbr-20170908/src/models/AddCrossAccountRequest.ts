// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddCrossAccountRequest extends $dara.Model {
  /**
   * @remarks
   * The alias, which can be up to 32 characters in length. This parameter is not required when cross-account backup is configured based on a resource directory.
   * 
   * @example
   * Source account 1
   */
  alias?: string;
  /**
   * @remarks
   * The name of the RAM role of the account to be backed up when cross-account backup is configured based on RAM role assumption.
   * 
   * @example
   * hbrcrossrole
   */
  crossAccountRoleName?: string;
  /**
   * @remarks
   * The cross-account backup type. Valid values:
   * - **CROSS_ACCOUNT**: Cross-account backup based on RAM role assumption.
   * - **CROSS_ACCOUNT_BY_RD**: Cross-account backup based on a resource directory.
   * 
   * @example
   * CROSS_ACCOUNT
   */
  crossAccountType?: string;
  /**
   * @remarks
   * The UID of the account to be backed up.
   * 
   * @example
   * 1589753xxxxxx625
   */
  crossAccountUserId?: number;
  static names(): { [key: string]: string } {
    return {
      alias: 'Alias',
      crossAccountRoleName: 'CrossAccountRoleName',
      crossAccountType: 'CrossAccountType',
      crossAccountUserId: 'CrossAccountUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      crossAccountRoleName: 'string',
      crossAccountType: 'string',
      crossAccountUserId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

