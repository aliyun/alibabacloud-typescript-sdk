// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAttackSurfacePaidSwitchRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Attack Surface Management (ASM) instance. Subscription instances (with the as- or asm- prefix) and pay-as-you-go instances (with the asm-postpaid- prefix) are supported. The system automatically routes requests based on the prefix.
   * > You can call the GetAttackSurfaceConfig operation to query the instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * asm-inst-001
   */
  instanceId?: string;
  /**
   * @remarks
   * The master switch for elastic metering. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * The switch is enabled only when the value is set to 1. Any other value is processed as 0 (Disabled).
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  totalSwitch?: number;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      totalSwitch: 'TotalSwitch',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      totalSwitch: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

