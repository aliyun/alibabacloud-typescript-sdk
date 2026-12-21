// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCommonSwitchConfigRequest extends $dara.Model {
  /**
   * @example
   * 1766185894104675
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies whether the switch takes effect by default. Valid values:
   * 
   * - **add**: Takes effect by default for newly added servers.
   * - **del**: Does not take effect by default for newly added servers.
   * 
   * @example
   * add
   */
  targetDefault?: string;
  /**
   * @remarks
   * The general switch type.
   * >You can obtain this parameter from the SwitchId response parameter of the [ListClientUserDefineRules](~~ListClientUserDefineRules~~) and [ListSystemClientRules](~~ListSystemClientRules~~) operations.
   * 
   * @example
   * USER-DEFINE-RULE-SWITCH-TYPE_190****
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      targetDefault: 'TargetDefault',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      targetDefault: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

