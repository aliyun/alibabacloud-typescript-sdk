// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteFileDetectCustomEventNameRequest extends $dara.Model {
  /**
   * @remarks
   * The list of threat label IDs.
   * 
   * This parameter is required.
   */
  idList?: number[];
  static names(): { [key: string]: string } {
    return {
      idList: 'IdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      idList: { 'type': 'array', 'itemType': 'number' },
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

