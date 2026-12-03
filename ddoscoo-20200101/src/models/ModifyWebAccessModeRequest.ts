// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWebAccessModeRequest extends $dara.Model {
  /**
   * @remarks
   * The access mode for website services. Valid values:
   * - **0**: A record
   * - **1**: Anti-DDoS Pro mode
   * - **2**: Back-to-origin mode
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  accessMode?: number;
  /**
   * @remarks
   * The domain name of the website service.
   * > The domain name must have forwarding rules configured. You can call [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query all domain names.
   * 
   * This parameter is required.
   * 
   * @example
   * www.aliyun.com
   */
  domain?: string;
  static names(): { [key: string]: string } {
    return {
      accessMode: 'AccessMode',
      domain: 'Domain',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessMode: 'number',
      domain: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

