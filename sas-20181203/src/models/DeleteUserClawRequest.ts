// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteUserClawRequest extends $dara.Model {
  /**
   * @example
   * b7e2f9a4c1d84e6f9a0b3c5d7e8f1a2b
   */
  clawId?: string;
  static names(): { [key: string]: string } {
    return {
      clawId: 'ClawId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clawId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

