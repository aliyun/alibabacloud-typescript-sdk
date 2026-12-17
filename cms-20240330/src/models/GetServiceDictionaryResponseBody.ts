// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetServiceDictionaryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The dictionary query result. The outer key is the application ID (PID), the inner key is the dictionary code, and the inner value is the text corresponding to the code.
   * 
   * @example
   * {"app1":{"exc1":"NullPointerException"}}
   */
  data?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the request. You can use the request ID to locate and troubleshoot issues.
   * 
   * @example
   * 7c23e9a4-cd4b-4d9d-8fef-83d628fdc5a1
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
      data: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      requestId: 'string',
    };
  }

  validate() {
    if(this.data) {
      $dara.Model.validateMap(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

