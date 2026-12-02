// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveWaIdsRequest extends $dara.Model {
  /**
   * @remarks
   * The business channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The platform to which the Wuying administrator belongs.
   * 
   * @example
   * AliyunConsole
   */
  platform?: string;
  /**
   * @remarks
   * The list of IDs of the Wuying administrators to remove.
   * 
   * This parameter is required.
   */
  waIds?: number[];
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      platform: 'Platform',
      waIds: 'WaIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      platform: 'string',
      waIds: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.waIds)) {
      $dara.Model.validateArray(this.waIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

