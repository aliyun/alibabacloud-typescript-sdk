// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsTopicCreateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. This ID is unique and can be used for troubleshooting.
   * 
   * @example
   * B6949B58-223E-4B75-B4FE-7797C15E****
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

