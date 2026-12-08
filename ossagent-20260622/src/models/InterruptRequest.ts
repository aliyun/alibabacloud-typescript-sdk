// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InterruptRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the dedicated environment for the agent.
   * 
   * @example
   * poc
   */
  env?: string;
  static names(): { [key: string]: string } {
    return {
      env: 'env',
    };
  }

  static types(): { [key: string]: any } {
    return {
      env: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

