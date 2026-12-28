// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ProxyApiForMemberAccountRequest extends $dara.Model {
  /**
   * @remarks
   * The request parameters passed to the proxied API. The request body is a JSON object, and its fields depend on the API specified by proxyApi.
   * 
   * @example
   * {"MaxResults":10}
   */
  body?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

