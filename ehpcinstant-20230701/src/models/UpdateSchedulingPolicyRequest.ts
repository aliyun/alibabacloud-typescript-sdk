// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSchedulingPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The inventory allocation policy.
   * 
   * @example
   * sequential
   */
  allocationPolicy?: string;
  /**
   * @remarks
   * The ID of the scheduling policy.
   * 
   * @example
   * policy-xxxx
   */
  schedulingPolicyId?: string;
  /**
   * @remarks
   * The timeout period for job queuing, in minutes.
   * 
   * @example
   * 10
   */
  timeOut?: number;
  static names(): { [key: string]: string } {
    return {
      allocationPolicy: 'AllocationPolicy',
      schedulingPolicyId: 'SchedulingPolicyId',
      timeOut: 'TimeOut',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allocationPolicy: 'string',
      schedulingPolicyId: 'string',
      timeOut: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

