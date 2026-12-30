// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RamAccount extends $dara.Model {
  /**
   * @example
   * true
   */
  bindable?: boolean;
  /**
   * @example
   * Test User
   */
  displayName?: string;
  /**
   * @example
   * 1234567890123456
   */
  uid?: string;
  /**
   * @example
   * test-user
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      bindable: 'bindable',
      displayName: 'displayName',
      uid: 'uid',
      userName: 'userName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindable: 'boolean',
      displayName: 'string',
      uid: 'string',
      userName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

