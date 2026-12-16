// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyMonitorAccountsModeRequest extends $dara.Model {
  /**
   * @remarks
   * The list of IDs of member accounts (Alibaba Cloud account UIDs) for which to modify the policy pattern. Separate multiple IDs with commas. This parameter is required. If this parameter is empty, IllegalAccountIds is returned. The accounts must be managed. Otherwise, AccountIdNotInResourceDirectory is returned. You can call the ListAccountsInResourceDirectory operation to obtain the IDs of member accounts.
   * 
   * This parameter is required.
   * 
   * @example
   * 1026780160******,1457515594******
   */
  accountIds?: string;
  /**
   * @remarks
   * The policy mode. This parameter is required. Valid values:
   * - **0**: CUSTOM (custom mode).
   * - **1**: INHERITED (inherited mode).
   * If you specify other values, IllegalAccountMode is returned. The default value for newly managed accounts is 0 (custom). The mode values are saved in batches by account and returned by query operations.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  mode?: number;
  static names(): { [key: string]: string } {
    return {
      accountIds: 'AccountIds',
      mode: 'Mode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountIds: 'string',
      mode: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

