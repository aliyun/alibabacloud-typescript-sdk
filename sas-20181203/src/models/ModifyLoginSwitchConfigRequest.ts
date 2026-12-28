// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyLoginSwitchConfigRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the type of the switch to enable or disable. Valid values:
   * - **login_common_ip**: Unusual logon IP address alerts.
   * - **login_common_time**: Unusual logon time alerts.
   * - **login_common_account**: Unusual logon account alerts.
   * 
   * This parameter is required.
   * 
   * @example
   * login_common_account
   */
  item?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies the status of the switch to configure. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      item: 'Item',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      item: 'string',
      resourceDirectoryAccountId: 'number',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

