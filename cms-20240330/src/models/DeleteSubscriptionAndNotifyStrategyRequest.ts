// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSubscriptionAndNotifyStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The UUID of the subscription and notification policy to be deleted. The policy must belong to the workspace specified by workspace. The value cannot be empty and can be up to 64 characters in length. It can contain only letters, digits, underscores (_), and hyphens (-).
   * 
   * This parameter is required.
   * 
   * @example
   * e7a1c9b26d3f4e859ab137cdf60e4d22
   */
  uuid?: string;
  /**
   * @remarks
   * The identifier of the workspace to which the policy to be deleted belongs. The value can be up to 64 characters in length and can contain only letters, digits, underscores (_), and hyphens (-).
   * 
   * This parameter is required.
   * 
   * @example
   * test-workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      uuid: 'uuid',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      uuid: 'string',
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

