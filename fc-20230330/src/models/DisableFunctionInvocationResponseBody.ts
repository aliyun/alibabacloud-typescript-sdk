// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableFunctionInvocationResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the function invocations are successfully disabled.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

