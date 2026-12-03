// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyLoginBaseConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The detailed configuration of the unusual logon detection rule for servers. This parameter is in JSON format and includes the following fields:
   * 
   * - **totalCount**: The total number of assets.
   * - **uuidCount**: The number of assets to which the rule applies.
   * - **id**: The ID of the unusual logon rule for servers.
   * - **location**: The name of the common logon location.
   * 
   * > You must set this parameter only when the Type parameter is set to login_common_location.
   * 
   * - **ip**: The common logon IP address.
   * 
   * > You must set this parameter only when the Type parameter is set to login_common_ip.
   * 
   * - **endTime**: The end time of the common logon period.
   * 
   * > You must set this parameter only when the Type parameter is set to login_common_time.
   * 
   * - **startTime**: The start time of the common logon period.
   * 
   * > You must set this parameter only when the Type parameter is set to login_common_time.
   * 
   * - **account**: The common logon account.
   * 
   * > You must set this parameter only when the Type parameter is set to login_common_account.
   * 
   * This parameter is required.
   * 
   * @example
   * {"totalCount":174,"uuidCount":4,"location":"Montenegro","id":0}
   */
  config?: string;
  /**
   * @remarks
   * The configuration of the servers to which the unusual logon detection rule applies. This parameter is in JSON format and includes the following fields:
   * 
   * - **Target**: The UUID of the server to add or remove.
   * - **targetType**: The mode in which assets are added. Valid values:
   *     - **uuid**: Add by individual server.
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
   * The type of unusual logon detection for servers to modify. Valid values:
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
      target: 'Target',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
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

