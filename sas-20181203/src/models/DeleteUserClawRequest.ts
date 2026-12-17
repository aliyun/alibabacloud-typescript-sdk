// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteUserClawRequest extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the SasClaw instance to be deleted. The ID is a 32-character hexadecimal string without hyphens, formatted as a UUID. This parameter is required. If it is empty, a PARAM_ERROR error is returned. If the instance does not exist or does not belong to the current account, a NOT_FOUND error is returned.
   * 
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

