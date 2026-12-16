// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateIdentifyCredentialResponseBody extends $dara.Model {
  /**
   * @remarks
   * The additional response fields. A successful response may only include `RequestId`. The result of the call is determined by the HTTP status code.
   * 
   * @example
   * {   "HttpStatusCode": 200,   "Success": true }
   */
  data?: string;
  /**
   * @remarks
   * The request ID, which is used to troubleshoot API call issues.
   * 
   * @example
   * 0000-ABCD-EFG****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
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

