// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeLoginBaseConfigsRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The Settings for the number of logon configurations to return on each page during paging in a paged query. Default value: **5**, which indicates that 5 logon configurations are displayed on each page.
   * 
   * @example
   * 5
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the Resource Directory folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The selection mode of the assets to which the policy applies. This parameter is in JSON format and contains the following fields:
   * 
   * - **Target**: the UUID of the server to add or remove, or the ID of the server group to which the server belongs.
   * 
   * > If the targetType parameter is set to uuid, set this parameter to the UUID of the server. If the targetType parameter is set to groupId, set this parameter to the ID of the server group. If the targetType parameter is set to global, set this parameter to a hyphen (-).
   * 
   * - **targetType**: the selection mode of the assets to which the policy applies. Valid values:
   *     - **uuid**: Queries by server.
   *     - **groupId**: Queries by server group.
   *     - **global**: Queries all servers.
   * 
   * @example
   * [ {"target": "inet-7c676676-06fa-442e-90fb-b802e5d6****", "targetType": "uuid" } ]
   */
  target?: string;
  /**
   * @remarks
   * The type of the logon configuration to query. Valid values:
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
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      target: 'Target',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      pageSize: 'number',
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

