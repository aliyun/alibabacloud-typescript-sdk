// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteLoginBaseConfigRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the detailed content of the configuration to delete. Different configuration types correspond to different configuration information. Valid values:
   * - **login_common_ip**: common logon IP address.  
   * Example: {"ip":"10.23.23.23"}
   * - **login_common_time**: common logon time.  
   * Example: {"startTime":"06:00:00","endTime":"16:00:00"}
   * - **login_common_account**: common logon account.  
   * Example: {"account":"test_account_001"}
   * - **login_common_location**: common logon location.  
   * Example: {"location":"Shanghai"}
   * 
   * This parameter is required.
   * 
   * @example
   * {"startTime":"06:00:00","endTime":"16:00:00"}
   */
  config?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >To retrieve this parameter, invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies the UUID of the server for which you want to delete the configuration.
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain the UUID of the server.
   * 
   * @example
   * 4fe8e1cd-3c37-4851-b9de-124da32c****
   */
  target?: string;
  /**
   * @remarks
   * Specifies the type of the common logon configuration to delete. Valid values:
   * - **login_common_ip**: common logon IP address
   * - **login_common_time**: common logon time
   * - **login_common_account**: common logon account
   * - **login_common_location**: common logon location
   * 
   * This parameter is required.
   * 
   * @example
   * login_common_time
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      target: 'Target',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      resourceDirectoryAccountId: 'number',
      target: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

