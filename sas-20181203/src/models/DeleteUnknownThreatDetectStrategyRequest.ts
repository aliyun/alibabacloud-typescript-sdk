// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteUnknownThreatDetectStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The list of policy IDs.
   * 
   * @example
   * 123
   */
  idList?: number[];
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      idList: 'IdList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      idList: { 'type': 'array', 'itemType': 'number' },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.idList)) {
      $dara.Model.validateArray(this.idList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

