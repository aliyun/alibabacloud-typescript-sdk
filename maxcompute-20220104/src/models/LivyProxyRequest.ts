// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LivyProxyRequest extends $dara.Model {
  /**
   * @remarks
   * The request body to forward, encoded in Base64. Omit this parameter if there is no request body.
   * 
   * @example
   * eyJraW5kIjoicHlzcGFyayJ9
   */
  body?: string;
  /**
   * @remarks
   * The HTTP request headers to forward to the Livy server.
   * 
   * @example
   * {"Accept":"application/json"}
   */
  headers?: { [key: string]: string };
  /**
   * @remarks
   * The HTTP method to forward, such as GET, POST, or DELETE.
   * 
   * @example
   * POST
   */
  method?: string;
  /**
   * @remarks
   * The relative path to forward to the Livy server, which can include query parameters.
   * 
   * @example
   * /sessions
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      headers: 'headers',
      method: 'method',
      uri: 'uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      method: 'string',
      uri: 'string',
    };
  }

  validate() {
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

