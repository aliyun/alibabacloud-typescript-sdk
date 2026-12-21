// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertEventIntegrationPolicyForModify } from "./AlertEventIntegrationPolicyForModify";


export class CreateAlertEventIntegrationPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The request body.
   */
  body?: AlertEventIntegrationPolicyForModify;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * workspace-test
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: AlertEventIntegrationPolicyForModify,
      workspace: 'string',
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

