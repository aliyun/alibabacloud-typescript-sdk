// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSchedulingPolicyRequest extends $dara.Model {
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
      schedulingPolicyId: 'SchedulingPolicyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

