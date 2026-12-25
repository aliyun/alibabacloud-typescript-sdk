// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IntelligenceProcessRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The intelligence group ID.
   * 
   * @example
   * 12331
   */
  groupId?: number;
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

