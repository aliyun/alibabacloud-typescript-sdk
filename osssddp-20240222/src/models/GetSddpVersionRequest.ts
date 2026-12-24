// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSddpVersionRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency parameter. **[Deprecated]**
   * 
   * @example
   * -
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

