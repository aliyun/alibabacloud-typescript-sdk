// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteEscalationPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the workspace that contains the escalation policy to delete.
   * 
   * @example
   * workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

