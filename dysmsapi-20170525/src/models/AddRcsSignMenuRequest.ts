// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddRcsSignMenuRequest extends $dara.Model {
  /**
   * @remarks
   * The menu content in JSON format. For more information about the menu format, see the MenuContent fixed menu syntax description below.
   * 
   * This parameter is required.
   * 
   * @example
   * {"menu":{"entries":[{"reply":{"displayText":"reply1","postback":{"data":"set_by_chatbot_reply1"}}}]}}
   */
  menuContent?: string;
  /**
   * @remarks
   * The name of the text message signature.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud
   */
  signName?: string;
  static names(): { [key: string]: string } {
    return {
      menuContent: 'MenuContent',
      signName: 'SignName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      menuContent: 'string',
      signName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

