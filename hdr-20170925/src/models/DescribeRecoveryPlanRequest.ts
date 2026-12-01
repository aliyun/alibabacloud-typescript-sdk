// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRecoveryPlanRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the recovery plan.
   * 
   * @example
   * rp-xxxxxxxxxxxxxxxxxx
   */
  recoveryPlanId?: string;
  static names(): { [key: string]: string } {
    return {
      recoveryPlanId: 'RecoveryPlanId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      recoveryPlanId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

