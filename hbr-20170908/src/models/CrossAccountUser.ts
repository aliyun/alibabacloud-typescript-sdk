// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CrossAccountUser extends $dara.Model {
  /**
   * @remarks
   * The name of the RAM role created in the resource account to be backed up.
   * 
   * @example
   * hbrcrossrole
   */
  crossAccountRoleName?: string;
  /**
   * @remarks
   * The account association type used to distinguish between the current account and the cross-account.
   * 
   * @example
   * CROSS_ACCOUNT_BY_RD
   */
  crossAccountType?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID of the resource account to be backed up.
   * 
   * @example
   * 1234567890123456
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

