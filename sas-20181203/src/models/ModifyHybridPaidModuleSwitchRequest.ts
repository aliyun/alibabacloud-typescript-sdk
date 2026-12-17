// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyHybridPaidModuleSwitchRequest extends $dara.Model {
  /**
   * @remarks
   * The switch for the hybrid billing feature. Valid values:
   * 
   * **0**: Disabled.
   * 
   * **1**: Enabled.
   * 
   * @example
   * 1
   */
  hybridSwitch?: number;
  /**
   * @remarks
   * The hybrid billing instance ID.
   * 
   * >You can invoke the DescribeVersionConfig operation to obtain this parameter.
   * 
   * @example
   * sas-b5***
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      hybridSwitch: 'HybridSwitch',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hybridSwitch: 'number',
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

