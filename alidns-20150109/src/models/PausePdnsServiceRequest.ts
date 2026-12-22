// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PausePdnsServiceRequest extends $dara.Model {
  /**
   * @remarks
   * Sets the language for requests and responses. Valid values: zh for Chinese and en for English. Default value: zh.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The type of the public DNS service. Valid values: UDP_TCP, HTTP, HTTPS, and DOH_DOT.
   * 
   * @example
   * HTTP
   */
  serviceType?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      serviceType: 'ServiceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      serviceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

