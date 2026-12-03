// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListClientAlertModeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the protection mode. Valid values:
   * - **strict**: Strict mode. Defense mode has a certain risk of false positives and is recommended for use during critical event protection.
   * - **balance**: Balance mode. Defense mode detects more suspicious risks while reducing false positives.
   * 
   * @example
   * strict
   */
  mode?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 1766185894104675
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      mode: 'Mode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

