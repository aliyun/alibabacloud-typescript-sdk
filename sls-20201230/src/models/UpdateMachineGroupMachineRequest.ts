// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMachineGroupMachineRequest extends $dara.Model {
  /**
   * @remarks
   * The action to perform. Valid values:
   * 
   * @example
   * add
   */
  action?: string;
  /**
   * @remarks
   * The request struct. The list of machines to add or remove.
   * 
   * This parameter is required.
   */
  body?: string[];
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      body: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.body)) {
      $dara.Model.validateArray(this.body);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

