// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteHoneypotPresetRequest extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the honeypot template.
   * >You can call the [ListHoneypotPreset](~~ListHoneypotPreset~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 84104b7b-a2bc-41df-a190-12298f99xxxx
   */
  honeypotPresetId?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      honeypotPresetId: 'HoneypotPresetId',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      honeypotPresetId: 'string',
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

