// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IncidentEscalationPolicyForView } from "./IncidentEscalationPolicyForView";


export class GetEscalationPolicyResponseBody extends $dara.Model {
  escalationPolicy?: IncidentEscalationPolicyForView;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 01A1D000-2A3B-1C4D-8E5F-0123456789AB
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      escalationPolicy: 'escalationPolicy',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      escalationPolicy: IncidentEscalationPolicyForView,
      requestId: 'string',
    };
  }

  validate() {
    if(this.escalationPolicy && typeof (this.escalationPolicy as any).validate === 'function') {
      (this.escalationPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

