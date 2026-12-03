// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckDisposableRequest extends $dara.Model {
  /**
   * @example
   * Txxxxm@xxxx.com
   */
  email?: string;
  /**
   * @example
   * 5
   */
  timeout?: number;
  static names(): { [key: string]: string } {
    return {
      email: 'Email',
      timeout: 'Timeout',
    };
  }

  static types(): { [key: string]: any } {
    return {
      email: 'string',
      timeout: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

