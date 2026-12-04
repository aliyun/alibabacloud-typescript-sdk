// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTenantUserRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the user account in the MaxCompute tenant.
   * 
   * This parameter is required.
   * 
   * @example
   * 100931896542****
   */
  accountId?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'accountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

