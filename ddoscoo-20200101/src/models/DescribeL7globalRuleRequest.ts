// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeL7GlobalRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website service.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  domain?: string;
  /**
   * @remarks
   * The language of the request and response. Valid values:
   * 
   * - zh: Chinese
   * - en: English
   * 
   * @example
   * zh
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      lang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

