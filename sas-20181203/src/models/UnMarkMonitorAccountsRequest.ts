// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnMarkMonitorAccountsRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the member accounts.
   * > You can invoke the [ListAccountsInResourceDirectory](~~ListAccountsInResourceDirectory~~) operation to obtain the IDs of the member accounts.
   * 
   * This parameter is required.
   * 
   * @example
   * 125267953644XXXX,125807832682XXXX
   */
  accountIds?: string;
  static names(): { [key: string]: string } {
    return {
      accountIds: 'AccountIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountIds: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

