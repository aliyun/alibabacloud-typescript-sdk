// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGuardAccessRequest extends $dara.Model {
  /**
   * @remarks
   * The provisioning channel. This parameter is optional. If this parameter is left empty, the configurations for all channels of the tenant are returned and grouped by channel on the frontend.
   * 
   * @example
   * bailian
   */
  channel?: string;
  /**
   * @remarks
   * The protocol type.
   * 
   * @example
   * openai/anthropic
   */
  protocol?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      channel: 'Channel',
      protocol: 'Protocol',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      protocol: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

