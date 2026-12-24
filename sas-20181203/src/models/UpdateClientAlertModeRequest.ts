// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateClientAlertModeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the protection mode. Valid values:
   * - **strict**: Strict mode. Defense mode has a certain risk of false positives and is recommended during critical event protection.
   * - **balance**: Balance mode. Defense mode detects more suspicious risks while reducing false positives.
   * 
   * @example
   * balance
   */
  mode?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 1766185894104675
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of server UUIDs.
   */
  uuids?: string[];
  static names(): { [key: string]: string } {
    return {
      mode: 'Mode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      resourceDirectoryAccountId: 'number',
      uuids: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.uuids)) {
      $dara.Model.validateArray(this.uuids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

