// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateHoneypotPresetRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the honeypot image.
   * 
   * This parameter is required.
   * 
   * @example
   * webmin
   */
  honeypotImageName?: string;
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
   * The custom parameters of the honeypot template, formatted as a JSON string. The string includes the following fields:
   * - **portrait_option**: Social tracing
   * - **burp**: Burp countermeasures
   * - **trojan_git**: Git countermeasures
   * 
   * This parameter is required.
   * 
   * @example
   * {"burp":"close","trojan_git":"close","portrait_option":"true"}
   */
  meta?: string;
  /**
   * @remarks
   * The unique ID of the honeypot management node.
   * > You can call the [ListHoneypotNode](~~ListHoneypotNode~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 9373fe59-74d5-4505-bb24-c85352fb****
   */
  nodeId?: string;
  /**
   * @remarks
   * The custom name of the honeypot template.
   * 
   * This parameter is required.
   * 
   * @example
   * WebMin-online
   */
  presetName?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      honeypotImageName: 'HoneypotImageName',
      lang: 'Lang',
      meta: 'Meta',
      nodeId: 'NodeId',
      presetName: 'PresetName',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      honeypotImageName: 'string',
      lang: 'string',
      meta: 'string',
      nodeId: 'string',
      presetName: 'string',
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

