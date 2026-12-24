// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenQwenScanServiceResponseBody extends $dara.Model {
  /**
   * @example
   * b1e2c3d4-5f6a-4789-90ab-1234567890cd
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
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

