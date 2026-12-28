// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableSubscriptionAndNotifyStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the workspace where the policies to be enabled reside. The name can contain only letters, digits, underscores (`_`), and hyphens (`-`), and can be up to 64 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * demo-workspace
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

