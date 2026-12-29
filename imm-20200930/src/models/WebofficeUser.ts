// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WebofficeUser extends $dara.Model {
  /**
   * @remarks
   * The URL of the profile picture. This field is customizable. You can specify a business-related profile picture URL. The user information is displayed on the WebOffice page.
   * 
   * @example
   * http://example.com/?id=user1
   */
  avatar?: string;
  /**
   * @remarks
   * The user ID. This field is customizable. You can specify a business-related user ID. The user information is displayed on the WebOffice page. The value consists of letters and digits and cannot exceed 15 characters in length.
   * 
   * @example
   * user1
   */
  id?: string;
  /**
   * @remarks
   * The username. This field is customizable. You can specify a business-related username. The user information is displayed on the WebOffice page. The naming rules are as follows:
   * 
   * - The value can contain only digits, uppercase and lowercase letters, hyphens (-), underscores (_), plus signs (+), forward slashes (/), equal signs (=), and at signs (@).
   * 
   * - The value cannot exceed 32 characters in length.
   * 
   * @example
   * test-user1
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      avatar: 'Avatar',
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      avatar: 'string',
      id: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

