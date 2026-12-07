// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetLoginConfigRequest extends $dara.Model {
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
   * The ID of the office network used to configure passwordless logon.
   * 
   * @example
   * cn-hangzhou+dir-363353****
   */
  officeSiteId?: string;
  /**
   * @remarks
   * The ID of the terminal group for which to configure passwordless logon.
   * 
   * @example
   * tg-example
   */
  terminalGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      mainBizType: 'MainBizType',
      officeSiteId: 'OfficeSiteId',
      terminalGroupId: 'TerminalGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mainBizType: 'string',
      officeSiteId: 'string',
      terminalGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

