// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteTemplateSignRelRequest extends $dara.Model {
  /**
   * @remarks
   * The signature names. Separate multiple signature names with commas (,).
   * 
   * @example
   * Alibaba Cloud
   */
  signNames?: string;
  /**
   * @remarks
   * The template code.
   * 
   * @example
   * SMS_10000****
   */
  templateCode?: string;
  static names(): { [key: string]: string } {
    return {
      signNames: 'SignNames',
      templateCode: 'TemplateCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      signNames: 'string',
      templateCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

