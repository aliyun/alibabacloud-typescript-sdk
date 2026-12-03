// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyVulWhitelistTargetRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the vulnerability whitelist.
   * > You can call the [DescribeVulWhitelist](~~DescribeVulWhitelist~~) operation to obtain the ID of the vulnerability whitelist.
   * 
   * This parameter is required.
   * 
   * @example
   * 2533681
   */
  id?: number;
  /**
   * @remarks
   * The reason for adding the whitelist.
   * 
   * @example
   * 1221
   */
  reason?: string;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 42.120.75.150
   */
  sourceIp?: string;
  /**
   * @remarks
   * Specifies the scope where the whitelist takes effect. This field is in JSON format and contains the following fields:
   * - **type**: the scope type. Valid values:
   *     - **GroupId**: group
   *     - **Uuid**: server asset
   * - **uuids**: the collection of server asset UUIDs.
   * - **groupIds**: the collection of group IDs.
   * > If this value is empty, the whitelist applies to all servers. If **type** is set to **GroupId**, **groupIds** cannot be empty. If **type** is set to **Uuid**, **uuids** cannot be empty.
   * 
   * @example
   * {
   *       "type": "GroupId",
   *       "uuids": [],
   *       "groupIds": [
   *             10782678
   *       ]
   * }
   */
  targetInfo?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      reason: 'Reason',
      sourceIp: 'SourceIp',
      targetInfo: 'TargetInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      reason: 'string',
      sourceIp: 'string',
      targetInfo: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

