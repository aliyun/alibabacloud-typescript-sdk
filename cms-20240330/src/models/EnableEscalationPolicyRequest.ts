// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableEscalationPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the workspace to which the upgrade policy to be enabled belongs.
   * 
   * @example
   * default-cms-1234567890123456-cn-hangzhou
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

