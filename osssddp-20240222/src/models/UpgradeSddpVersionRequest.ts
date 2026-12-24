// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradeSddpVersionRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency parameter. **[Deprecated]**
   * 
   * @example
   * -
   */
  clientToken?: string;
  /**
   * @remarks
   * The version number to upgrade to.
   * 
   * @example
   * 1
   */
  ossVersion?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      ossVersion: 'OssVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      ossVersion: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

