// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSessionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID used to locate and troubleshoot issues.
   * 
   * @example
   * 01A2BA7D-C6B9-1234-ABCD-0123456789AB
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'request_id',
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

