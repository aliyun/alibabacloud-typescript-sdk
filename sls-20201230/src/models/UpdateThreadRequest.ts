// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateThreadRequest extends $dara.Model {
  /**
   * @remarks
   * The updated custom attributes of the thread. Both keys and values are strings.
   * 
   * @example
   * {"date":"2026-08"}
   */
  attributes?: { [key: string]: string };
  /**
   * @remarks
   * The updated status of the thread. The valid values are the same as those of the status response parameter. For example, you can set this parameter to archived to archive the thread.
   * 
   * @example
   * archived
   */
  status?: string;
  /**
   * @remarks
   * The updated title of the thread.
   * 
   * @example
   * Order exception cause analysis
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      attributes: 'attributes',
      status: 'status',
      title: 'title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributes: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      status: 'string',
      title: 'string',
    };
  }

  validate() {
    if(this.attributes) {
      $dara.Model.validateMap(this.attributes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

