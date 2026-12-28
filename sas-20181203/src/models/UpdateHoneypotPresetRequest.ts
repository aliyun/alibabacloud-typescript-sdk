// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateHoneypotPresetRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the honeypot image.
   * 
   * @example
   * metabase
   */
  honeypotImageName?: string;
  /**
   * @remarks
   * The unique ID of the honeypot template.
   * >You can call the [ListHoneypotPreset](~~ListHoneypotPreset~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * f75eddce-e9d3-4a88-af95-b10b6f65xxxx
   */
  honeypotPresetId?: string;
  /**
   * @remarks
   * Specifies the language type for requests and responses. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The custom parameters of the honeypot template. The value is a JSON string that contains the following fields:
   * - **portrait_option**: Social tracing
   * - **burp**: Burp countermeasures
   * - **trojan_git**: Git countermeasures
   * 
   * @example
   * {"portrait_option":true,"burp":"open"}
   */
  meta?: string;
  /**
   * @remarks
   * The custom name of the honeypot template.
   * 
   * @example
   * apc_web_python
   */
  presetName?: string;
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      honeypotImageName: 'HoneypotImageName',
      honeypotPresetId: 'HoneypotPresetId',
      lang: 'Lang',
      meta: 'Meta',
      presetName: 'PresetName',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      honeypotImageName: 'string',
      honeypotPresetId: 'string',
      lang: 'string',
      meta: 'string',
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

