// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SwitchToPrimaryInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rd-7xv8f2zcia0e4****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The effective period. Valid values:
   * * **Immediate**: Execute immediately.
   * * **MaintainTime**: Execute within the maintenance window.
   * 
   * Default value: **Immediate**.
   * 
   * @example
   * Immediate
   */
  effectiveTime?: string;
  /**
   * @remarks
   * The switchover method. Valid values:
   * 
   * **true**: forcible switchover.
   * 
   * **false**: normal switchover.
   * 
   * @example
   * false
   */
  forceSwitch?: boolean;
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      effectiveTime: 'EffectiveTime',
      forceSwitch: 'ForceSwitch',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      effectiveTime: 'string',
      forceSwitch: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

