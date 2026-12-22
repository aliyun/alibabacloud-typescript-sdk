// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AutoRenewInstance extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable auto-renewal. Valid values:
   * 
   * - true: Enabled.
   * 
   * - false: Disabled.
   * 
   * Default value: false.
   * 
   * @example
   * true
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * The auto-renewal duration. If AutoRenewDurationUnit is set to Month, valid values are 1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 24, and 36.
   * 
   * @example
   * 12
   */
  autoRenewDuration?: number;
  /**
   * @remarks
   * The unit of the auto-renewal duration. Valid values:
   * 
   * - Month: months.
   * 
   * - Year: years.
   * 
   * @example
   * Month
   */
  autoRenewDurationUnit?: string;
  /**
   * @remarks
   * The auto-renewal duration for EMR instances. This parameter takes effect only for Hadoop clusters. If EmrAutoRenewDurationUnit is set to Month, valid values are 1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 24, and 36.
   * 
   * @example
   * 12
   */
  emrAutoRenewDuration?: number;
  /**
   * @remarks
   * The unit of the auto-renewal duration for EMR instances. This parameter takes effect only for Hadoop clusters. Valid values:
   * - Month: months.
   * 
   * - Year: years.
   * 
   * @example
   * Month
   */
  emrAutoRenewDurationUnit?: string;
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
  static names(): { [key: string]: string } {
    return {
      autoRenew: 'AutoRenew',
      autoRenewDuration: 'AutoRenewDuration',
      autoRenewDurationUnit: 'AutoRenewDurationUnit',
      emrAutoRenewDuration: 'EmrAutoRenewDuration',
      emrAutoRenewDurationUnit: 'EmrAutoRenewDurationUnit',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenew: 'boolean',
      autoRenewDuration: 'number',
      autoRenewDurationUnit: 'string',
      emrAutoRenewDuration: 'number',
      emrAutoRenewDurationUnit: 'string',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

