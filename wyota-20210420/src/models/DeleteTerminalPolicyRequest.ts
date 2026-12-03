// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteTerminalPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the endpoint policy to delete.
   * 
   * @example
   * tp-********************
   */
  terminalPolicyId?: string;
  static names(): { [key: string]: string } {
    return {
      terminalPolicyId: 'TerminalPolicyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      terminalPolicyId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

