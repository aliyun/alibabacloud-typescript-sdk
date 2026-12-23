// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAntiBruteForceRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the brute-force attacks defense rules that you want to delete.
   * 
   * This parameter is required.
   */
  ids?: number[];
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      ids: 'Ids',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ids: { 'type': 'array', 'itemType': 'number' },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.ids)) {
      $dara.Model.validateArray(this.ids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

