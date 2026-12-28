// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteNotifyStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The identifier of the workspace to which the notification policy to be deleted belongs.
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

