// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IncidentEscalationPolicyForModify } from "./IncidentEscalationPolicyForModify";


export class CreateEscalationPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration of the escalation policy, passed as a JSON object that contains the policy name and a list of escalation stages.
   */
  body?: IncidentEscalationPolicyForModify;
  /**
   * @remarks
   * The name of the CloudMonitor workspace where the escalation policy is to be created. The workspace must belong to the current account.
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

