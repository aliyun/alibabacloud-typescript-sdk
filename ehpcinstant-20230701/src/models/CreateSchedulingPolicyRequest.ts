// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSchedulingPolicyRequest extends $dara.Model {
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
   * The scheduling policy name.
   * 
   * @example
   * policy1
   */
  name?: string;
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
      name: 'Name',
      timeOut: 'TimeOut',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allocationPolicy: 'string',
      name: 'string',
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

