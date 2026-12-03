// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHoneypotPresetRequest extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the honeypot template.
   * > You can call the [ListHoneypotPreset](~~ListHoneypotPreset~~) operation to query the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 207ca117-44b9-495d-84e7-50289b4cxxxx
   */
  honeypotPresetId?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      honeypotPresetId: 'HoneypotPresetId',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      honeypotPresetId: 'string',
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

