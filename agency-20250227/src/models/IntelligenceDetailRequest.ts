// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IntelligenceDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the intelligence group.
   * 
   * This parameter is required.
   * 
   * @example
   * 18912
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

