// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAvailableRegionsForSyntheticsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of regions supported by synthetic monitoring. If `relatedService` is specified, the regions supported by both synthetic monitoring and all specified services are returned. The list may be empty.
   */
  regions?: string[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 72D1A6B4-9F73-4DE8-8B5C-F4C12A0E998D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      regions: 'regions',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regions: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.regions)) {
      $dara.Model.validateArray(this.regions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

