// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSensitiveDefineRuleConfigRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language for the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source of the sensitive file check items. Valid values:
   * - **image**: Image.
   * - **agentless**: Agentless.
   * 
   * This parameter is optional. If this parameter is omitted or set to a value other than **agentless**, the system processes the request based on the image source (default) and returns only the check item configurations for the image source, not all sources.
   * 
   * @example
   * image
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      resourceDirectoryAccountId: 'number',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

