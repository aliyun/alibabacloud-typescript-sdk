// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PushingSetting extends $dara.Model {
  /**
   * @remarks
   * The list of alert action IDs.
   */
  alertActionIds?: string[];
  /**
   * @remarks
   * The list of recovery action IDs.
   */
  restoreActionIds?: string[];
  /**
   * @remarks
   * The UUID of the message template.
   * 
   * @example
   * "template-abc123"
   */
  templateUuid?: string;
  static names(): { [key: string]: string } {
    return {
      alertActionIds: 'alertActionIds',
      restoreActionIds: 'restoreActionIds',
      templateUuid: 'templateUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertActionIds: { 'type': 'array', 'itemType': 'string' },
      restoreActionIds: { 'type': 'array', 'itemType': 'string' },
      templateUuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.alertActionIds)) {
      $dara.Model.validateArray(this.alertActionIds);
    }
    if(Array.isArray(this.restoreActionIds)) {
      $dara.Model.validateArray(this.restoreActionIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

