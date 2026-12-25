// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ProxyApiForMemberAccountResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response content of the proxied API, returned as a JSON string. Exceptions captured during proxy execution are also serialized into this field.
   * 
   * @example
   * {"body":{"requestId":"B8E87A64-C589-53F2-A710-EB6D1D0C69E4","tagKeys":["test_key"]},"headers":{"content-type":"application/json"},"statusCode":200}
   */
  data?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * D4E8B2C1-6F3A-52D7-9C40-81A57E2F6B94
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

