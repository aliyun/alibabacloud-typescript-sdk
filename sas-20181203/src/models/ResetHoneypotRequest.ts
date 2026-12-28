// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ResetHoneypotRequest extends $dara.Model {
  /**
   * @remarks
   * The honeypot ID. You can call the [ListHoneypot](~~ListHoneypot~~) operation to obtain the value.
   * 
   * This parameter is required.
   * 
   * @example
   * 945607c2ae2a1a737c04599d6608065688bfc6048d9b9d306ce8dc8191c*****
   */
  honeypotId?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account). You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      honeypotId: 'HoneypotId',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      honeypotId: 'string',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

