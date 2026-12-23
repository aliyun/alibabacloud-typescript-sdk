// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RegionType extends $dara.Model {
  /**
   * @remarks
   * The region name.
   * 
   * @example
   * China North 2 (Beijing)
   */
  localName?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      localName: 'LocalName',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      localName: 'string',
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

