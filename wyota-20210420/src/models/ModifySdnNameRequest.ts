// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySdnNameRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the virtual leased line.
   * 
   * @example
   * Demo office leased line
   */
  name?: string;
  /**
   * @remarks
   * The ID of the workspace.
   * 
   * @example
   * cn-hangzhou+dir-363353****
   */
  officeSiteId?: string;
  /**
   * @remarks
   * The region of the workspace.
   * 
   * @example
   * cn-hangzhou
   */
  officeSiteRegion?: string;
  /**
   * @remarks
   * The ID of the virtual leased line.
   * 
   * @example
   * sdn-bp103****
   */
  sdnId?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      officeSiteId: 'OfficeSiteId',
      officeSiteRegion: 'OfficeSiteRegion',
      sdnId: 'SdnId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      officeSiteId: 'string',
      officeSiteRegion: 'string',
      sdnId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

