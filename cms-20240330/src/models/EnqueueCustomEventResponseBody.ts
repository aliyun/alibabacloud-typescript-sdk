// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnqueueCustomEventResponseBody extends $dara.Model {
  /**
   * @remarks
   * The IDs of the events reported in this request in normal mode. If multiple events are reported at a time, the IDs are separated by commas.
   * 
   * @example
   * e3da2c139b02463a9d60b5545b1ca1f5
   */
  data?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * cms_c7a819b420c648bda8e1f5d02634c987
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
      data: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

