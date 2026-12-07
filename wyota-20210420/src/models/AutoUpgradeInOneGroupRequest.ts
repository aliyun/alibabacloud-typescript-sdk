// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AutoUpgradeInOneGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The main business type.
   * 
   * @example
   * enterprise
   */
  mainBizType?: string;
  /**
   * @remarks
   * The ID of the group.
   * 
   * @example
   * tg-example
   */
  terminalGroupId?: string;
  /**
   * @remarks
   * Specifies whether to wake up terminals by using the Wuying gateway.
   */
  wakeUpByAgw?: boolean;
  static names(): { [key: string]: string } {
    return {
      mainBizType: 'MainBizType',
      terminalGroupId: 'TerminalGroupId',
      wakeUpByAgw: 'WakeUpByAgw',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mainBizType: 'string',
      terminalGroupId: 'string',
      wakeUpByAgw: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

