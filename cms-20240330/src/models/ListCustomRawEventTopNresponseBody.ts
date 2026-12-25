// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCustomRawEventTopNResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of the most recent raw events reported for the custom event integration, sorted by receive time in descending order.
   */
  eventList?: string[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * cms_1234567890ab4cde8f0123456789abcd
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      eventList: 'eventList',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventList: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.eventList)) {
      $dara.Model.validateArray(this.eventList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

