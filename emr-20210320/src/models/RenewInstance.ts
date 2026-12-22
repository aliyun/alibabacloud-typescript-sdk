// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RenewInstance extends $dara.Model {
  /**
   * @remarks
   * The EMR instance renewal duration.
   * 
   * @example
   * 12
   */
  emrRenewDuration?: number;
  /**
   * @remarks
   * The EMR instance renewal duration unit.
   * 
   * @example
   * Month
   */
  emrRenewDurationUnit?: string;
  /**
   * @remarks
   * The node ID.
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp1cudc25w2bfwl5****
   */
  instanceId?: string;
  /**
   * @remarks
   * The renewal duration.
   * 
   * @example
   * 12
   */
  renewDuration?: number;
  /**
   * @remarks
   * The billing duration unit.
   * 
   * @example
   * Month
   */
  renewDurationUnit?: string;
  static names(): { [key: string]: string } {
    return {
      emrRenewDuration: 'EmrRenewDuration',
      emrRenewDurationUnit: 'EmrRenewDurationUnit',
      instanceId: 'InstanceId',
      renewDuration: 'RenewDuration',
      renewDurationUnit: 'RenewDurationUnit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      emrRenewDuration: 'number',
      emrRenewDurationUnit: 'string',
      instanceId: 'string',
      renewDuration: 'number',
      renewDurationUnit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

