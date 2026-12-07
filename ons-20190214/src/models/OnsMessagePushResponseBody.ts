// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsMessagePushResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the request. Use this ID to troubleshoot issues.
   * 
   * @example
   * B8EDC90D-F726-4B9E-8BEF-F0DD25EC****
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

