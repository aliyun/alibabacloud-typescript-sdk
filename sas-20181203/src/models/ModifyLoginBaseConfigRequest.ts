// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyLoginBaseConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The detailed configuration information of the unusual logon detection rule for servers. This parameter is in JSON format and includes the following fields:
   * 
   * - **totalCount**: The total number of assets.
   * - **uuidCount**: The number of assets to which the rule applies.
   * - **id**: The ID of the unusual logon detection rule for servers.
   * - **location**: The name of the common logon location.
   * 
   * > This parameter is required only when the Type parameter is set to login_common_location.
   * 
   * - **ip**: The common logon IP address.
   * 
   * > This parameter is required only when the Type parameter is set to login_common_ip.
   * 
   * - **endTime**: The end time of the common logon time period.
   * 
   * > This parameter is required only when the Type parameter is set to login_common_time.
   * 
   * - **startTime**: The start time of the common logon time period.
   * 
   * > This parameter is required only when the Type parameter is set to login_common_time.
   * 
   * - **account**: The common logon account.
   * 
   * > This parameter is required only when the Type parameter is set to login_common_account.
   * 
   * This parameter is required.
   * 
   * @example
   * {"totalCount":174,"uuidCount":4,"location":"Montenegro","id":0}
   */
  config?: string;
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
   * The configuration information of the servers to which the unusual logon detection rule applies. This parameter is in JSON format and includes the following fields:
   * 
   * - **Target**: The UUID of the server to be added or removed.
   * - **targetType**: The mode in which the asset is added. Valid values:
   *     - **uuid**: Add by single server.
   *     - **groupId**: Add by server group.
   * - **flag**: The specific operation on the asset. Valid values:
   *     - **del**: Remove the server from the rule.
   *     - **add**: Add the server to the rule.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"target":"inet-7c676676-06fa-442e-90fb-b802e5d6****","targetType":"uuid","flag":"add"}]
   */
  target?: string;
  /**
   * @remarks
   * The type of unusual logon detection for servers to be modified. Valid values:
   * 
   * - **login_common_location**: Common logon location.
   * - **login_common_ip**: Common logon IP address.
   * - **login_common_time**: Common logon time.
   * - **login_common_account**: Common logon account.
   * 
   * This parameter is required.
   * 
   * @example
   * login_common_location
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

