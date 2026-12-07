// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsConsumerResetOffsetResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID. This is a common parameter. Each request has a unique ID that can be used for troubleshooting.
   * 
   * @example
   * D52C68F8-EC5D-4294-BFFF-1A6A25AF****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

