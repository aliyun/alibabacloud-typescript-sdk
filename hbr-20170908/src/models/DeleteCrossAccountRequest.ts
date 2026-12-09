// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteCrossAccountRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the name of the RAM role for the account to be backed up when cross-account backup is configured based on RAM role assumption.
   * 
   * This parameter is required.
   * 
   * @example
   * hbrcrossrole
   */
  crossAccountRoleName?: string;
  /**
   * @remarks
   * The cross-account backup type. Valid values:
   * - **CROSS_ACCOUNT**: cross-account backup based on RAM role assumption
   * - **CROSS_ACCOUNT_BY_RD**: cross-account backup based on a resource directory
   * 
   * @example
   * CROSS_ACCOUNT
   */
  crossAccountType?: string;
  /**
   * @remarks
   * The UID of the account to be backed up.
   * 
   * This parameter is required.
   * 
   * @example
   * 1841xxxxx3649795
   */
  crossAccountUserId?: number;
  static names(): { [key: string]: string } {
    return {
      crossAccountRoleName: 'CrossAccountRoleName',
      crossAccountType: 'CrossAccountType',
      crossAccountUserId: 'CrossAccountUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

