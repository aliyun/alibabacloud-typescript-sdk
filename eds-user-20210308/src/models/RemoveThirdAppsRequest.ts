// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveThirdAppsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of third-party application identifiers to delete.
   */
  appKeys?: string[];
  /**
   * @remarks
   * The channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  static names(): { [key: string]: string } {
    return {
      appKeys: 'AppKeys',
      businessChannel: 'BusinessChannel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKeys: { 'type': 'array', 'itemType': 'string' },
      businessChannel: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.appKeys)) {
      $dara.Model.validateArray(this.appKeys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

