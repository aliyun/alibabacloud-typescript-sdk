// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableSubscriptionAndNotifyStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The identifier of the workspace to which the policies to be disabled belong. The identifier can be up to 64 characters in length and can contain letters, digits, underscores (_), and hyphens (-).
   * 
   * This parameter is required.
   * 
   * @example
   * test-workspace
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

