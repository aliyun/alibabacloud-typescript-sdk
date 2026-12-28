// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateDynamicDictRequest extends $dara.Model {
  /**
   * @remarks
   * The custom keywords for weak passwords.
   * 
   * @example
   * Admin
   */
  argKeywords?: string;
  /**
   * @remarks
   * The custom domain names for weak passwords.
   * 
   * @example
   * https://www.aliyun.com
   */
  domains?: string;
  /**
   * @remarks
   * The custom company names for weak passwords.
   * 
   * @example
   * Alibaba
   */
  names?: string;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource folder. You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 58.248.XX.XX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      argKeywords: 'ArgKeywords',
      domains: 'Domains',
      names: 'Names',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      argKeywords: 'string',
      domains: 'string',
      names: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

