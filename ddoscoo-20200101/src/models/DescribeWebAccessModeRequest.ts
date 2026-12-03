// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebAccessModeRequest extends $dara.Model {
  /**
   * @remarks
   * The domain names of the website services.
   * > The domain names must have forwarding rules for website services configured. You can call [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query all domain names.
   * 
   * This parameter is required.
   */
  domains?: string[];
  static names(): { [key: string]: string } {
    return {
      domains: 'Domains',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domains: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.domains)) {
      $dara.Model.validateArray(this.domains);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

