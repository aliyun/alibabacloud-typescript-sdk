// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryCardSmsTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The code of the card message template. Valid values:
   * 
   * - The value of the **TemplateCode** response parameter returned after you call the [CreateCardSmsTemplate](~~CreateCardSmsTemplate~~) operation is the code of the newly created card message template.
   * 
   * - You can also log on to the console and go to the [China Card Messages](https://dysms.console.aliyun.com/domestic/card) page to view the card message template code on the **Template Management** tab.
   * 
   * This parameter is required.
   * 
   * @example
   * CARD_SMS_2****
   */
  templateCode?: string;
  static names(): { [key: string]: string } {
    return {
      templateCode: 'TemplateCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

