// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVswZonesByRegionRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the region to query. If omitted, the region of the current request is used.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

