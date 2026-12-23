// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetLoginConfigRequest extends $dara.Model {
  /**
   * @remarks
   * 控制纳管软终端在登录流程中是否隐藏组织 ID 页面。取值：true（隐藏）、false（不隐藏，默认）。不传时保留分组原有配置。
   * 
   * @example
   * true
   */
  hideOrgIdPage?: boolean;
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
      hideOrgIdPage: 'HideOrgIdPage',
      mainBizType: 'MainBizType',
      officeSiteId: 'OfficeSiteId',
      terminalGroupId: 'TerminalGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hideOrgIdPage: 'boolean',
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

