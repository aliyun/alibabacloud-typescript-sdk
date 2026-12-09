// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSchedulingPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 896D338C-E4F4-41EC-A154-D605E5DE****
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the scheduling policy.
   * 
   * @example
   * policy-xxxx
   */
  schedulingPolicyId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      schedulingPolicyId: 'SchedulingPolicyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      schedulingPolicyId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

