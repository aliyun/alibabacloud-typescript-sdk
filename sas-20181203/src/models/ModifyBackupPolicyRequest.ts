// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyBackupPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the anti-ransomware policy to modify.
   * 
   * This parameter is required.
   * 
   * @example
   * 11
   */
  id?: number;
  /**
   * @remarks
   * The name of the anti-ransomware policy to modify.
   * 
   * This parameter is required.
   * 
   * @example
   * policy_name_A
   */
  name?: string;
  /**
   * @remarks
   * The content of the policy to modify. The value is a JSON string that contains the following fields:
   * 
   * - **Source**: the server directories to protect. To protect all directories, set this field to [].
   * - **Include**: the file types to protect. Examples: "\*.jpg" and "\*.doc".
   * - **Exclude**: the custom directories to exclude. To exclude a directory such as "/home/user", call the DescribeExcludeSystemPath operation to query all directories and then add the directory to exclude.
   * - **Schedule**: the start time and interval for the data backup task. We recommend that you specify a time during off-peak hours and avoid the top of the hour.
   * 
   *     - Example 1: I|1583216092|P21D indicates that the start time is 2020-03-03 14:14:52 and the interval is 3 weeks.
   * 
   *     - Example 2: I|1583216092|PT24H indicates that the start time is 2020-03-03 14:14:52 and the interval is 24 hours.
   * 
   * - **Retention**: the retention period of backup data. Unit: days. A value of 7 indicates 1 week, 365 indicates 1 year, and -1 indicates permanent retention.
   * - **SpeedLimiter**: the network bandwidth limit for backup. Example: 12:15:15360|6:12:5120 indicates a limit of 15 MB from 12:00 to 15:00 and 5 MB from 06:00 to 12:00.
   * If the cloud server is connected to the internal network, we recommend that you do not limit the backup network bandwidth. To remove the network bandwidth limit, set this parameter to an empty string ("").
   * 
   * This parameter is required.
   * 
   * @example
   * {"Source":["home","admin"]}
   */
  policy?: { [key: string]: any };
  /**
   * @remarks
   * The region where the server protected by the policy resides.
   * 
   * You can call the [DescribeSupportRegion](~~DescribeSupportRegion~~) operation to query the regions supported by the anti-ransomware feature.
   * 
   * @example
   * cn-hangzhou
   */
  policyRegionId?: string;
  /**
   * @remarks
   * The version of the policy. You can call the [DescribeBackupPolicies](~~DescribeBackupPolicies~~) operation to query the version.
   * 
   * - **1.0.0**
   * - **2.0.0**
   * 
   * @example
   * 2.0.0
   */
  policyVersion?: string;
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The method to cover assets. Valid values:
   * - **ALL_MACHINE**: all assets
   * > If you want to cover all assets of this type, set this parameter to **ALL_MACHINE**. In this case, **UuidList** is invalid. Only one policy that covers all assets can exist for the same server type.
   * 
   * @example
   * ALL_MACHINE
   */
  selectType?: string;
  /**
   * @remarks
   * The server type. Valid values:
   * - **ALIYUN**: Alibaba Cloud servers
   * - **OUT_CLOUD**: servers outside Alibaba Cloud
   * - **TRIPARTITE**: Simple Application Server instances
   * 
   * @example
   * ALIYUN
   */
  serverType?: string;
  /**
   * @remarks
   * The UUIDs of the servers protected by the policy.
   * 
   * @example
   * ["3bb30859-b3b5-4f28-868f-b0892c98****", "3bb30859-b3b5-4f28-868f-b0892c98****"]
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
      policy: 'Policy',
      policyRegionId: 'PolicyRegionId',
      policyVersion: 'PolicyVersion',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      selectType: 'SelectType',
      serverType: 'ServerType',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      name: 'string',
      policy: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      policyRegionId: 'string',
      policyVersion: 'string',
      resourceDirectoryAccountId: 'number',
      selectType: 'string',
      serverType: 'string',
      uuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.policy) {
      $dara.Model.validateMap(this.policy);
    }
    if(Array.isArray(this.uuidList)) {
      $dara.Model.validateArray(this.uuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

