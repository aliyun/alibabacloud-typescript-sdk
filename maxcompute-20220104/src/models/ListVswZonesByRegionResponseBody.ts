// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVswZonesByRegionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of vSwitch zone IDs supported in the specified region.
   */
  data?: string[];
  /**
   * @remarks
   * The ID of the request. You can use the request ID to query request logs and troubleshoot exceptions.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

