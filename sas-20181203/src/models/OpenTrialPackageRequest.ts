// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenTrialPackageRequest extends $dara.Model {
  /**
   * @example
   * 1
   */
  autoCloseSwitch?: number;
  static names(): { [key: string]: string } {
    return {
      autoCloseSwitch: 'AutoCloseSwitch',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoCloseSwitch: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

