// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitIspFlushCacheTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency token used to prevent duplicate submissions.
   * 
   * This parameter is required.
   * 
   * @example
   * client-token-123
   */
  clientToken?: string;
  /**
   * @remarks
   * The domain name for Refresh Cache.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The list of Internet service providers (ISPs) for which to refresh the cache. Currently, only TELECOM (China Telecom) is supported.
   * 
   * This parameter is required.
   */
  isp?: string[];
  /**
   * @remarks
   * The language of the response. Valid values: zh for Chinese and en for English.
   * 
   * @example
   * zh
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      domainName: 'DomainName',
      isp: 'Isp',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      domainName: 'string',
      isp: { 'type': 'array', 'itemType': 'string' },
      lang: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.isp)) {
      $dara.Model.validateArray(this.isp);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

