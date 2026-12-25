// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetClientUserDefineRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the custom rule.
   * 
   * This parameter is required.
   * 
   * @example
   * 200****
   */
  id?: number;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

