// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IncidentEscalationPolicyForModify } from "./IncidentEscalationPolicyForModify";


export class UpdateEscalationPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The update configuration for the incident escalation policy. For field definitions, see `IncidentEscalationPolicyForModify`.
   */
  body?: IncidentEscalationPolicyForModify;
  /**
   * @remarks
   * The name of the workspace to which the incident escalation policy to be updated belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * default-cms-1234567890123456-cn-hangzhou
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
      body: IncidentEscalationPolicyForModify,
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

