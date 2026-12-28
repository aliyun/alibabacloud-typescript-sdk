// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ActiveContactChannelRequest extends $dara.Model {
  /**
   * @remarks
   * The verification code used to activate the alert notification method.
   * 
   * This parameter is required.
   * 
   * @example
   * ab12************************cd34
   */
  activeCode?: string;
  /**
   * @remarks
   * The site identifier included in the activation link. `OFFICIAL` indicates the Chinese site, `SIN` indicates the Singapore site, and `JP` indicates the Japan site.
   * 
   * This parameter is required.
   * 
   * @example
   * OFFICIAL
   */
  channel?: string;
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      activeCode: 'ActiveCode',
      channel: 'Channel',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activeCode: 'string',
      channel: 'string',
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

