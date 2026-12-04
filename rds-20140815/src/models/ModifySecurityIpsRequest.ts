// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySecurityIpsRequestGroupItems extends $dara.Model {
  /**
   * @remarks
   * The name of the IP whitelist group. This parameter is required in batch mode and must be unique within the same GroupItems list.
   * 
   * @example
   * default
   */
  groupName?: string;
  /**
   * @remarks
   * The attribute of the IP whitelist group. If you set this parameter to hidden, the group is a system-generated group that is used by services such as DMS, DTS, and DAS. These groups are not displayed in the console. Proceed with caution. Generally, you do not need to specify this parameter. You must specify at least one of this parameter and SecurityIPList.
   * 
   * @example
   * hidden
   */
  groupTag?: string;
  /**
   * @remarks
   * The modified IP address whitelist of the group. Separate multiple IP addresses with commas (,). You must specify at least one of this parameter and GroupTag.
   * 
   * @example
   * 10.23.XX.XX,10.24.XX.XX
   */
  securityIPList?: string;
  static names(): { [key: string]: string } {
    return {
      groupName: 'GroupName',
      groupTag: 'GroupTag',
      securityIPList: 'SecurityIPList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupName: 'string',
      groupTag: 'string',
      securityIPList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifySecurityIpsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the batch modification mode. Valid values:
   * 
   * true: enables the batch modification mode. You can modify multiple IP whitelist groups at a time based on the GroupItems parameter. In this case, the SecurityIps, DBInstanceIPArrayName, and DBInstanceIPArrayAttribute parameters for a single group do not take effect.
   * 
   * false: disables the batch modification mode. You can modify a single IP whitelist group based on parameters such as SecurityIps. This is the default value.
   * 
   * @example
   * false
   */
  batchMode?: boolean;
  /**
   * @remarks
   * The attribute of the IP whitelist group.
   * 
   * - If you do not specify this parameter, the group is a regular group. This is the default value.
   * - If you set this parameter to `hidden`, the group is a system-generated group that is used by services such as Data Management (DMS), Data Transmission Service (DTS), and Database Autonomy Service (DAS). These groups are not displayed in the console. If you delete or modify these groups, services such as DMS, DTS, and DAS cannot access the ApsaraDB RDS instance. Proceed with caution.
   * 
   * @example
   * hidden
   */
  DBInstanceIPArrayAttribute?: string;
  /**
   * @remarks
   * The name of the IP whitelist group to be modified. Default value: Default. If the specified group does not exist, the system automatically creates the group.
   * 
   * >A single instance supports up to 200 IP whitelist groups.
   * 
   * @example
   * test
   */
  DBInstanceIPArrayName?: string;
  /**
   * @remarks
   * The instance ID of the target instance.
   * 
   * This parameter is required.
   * 
   * @example
   * pgm-bp18n0c8zt45****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The list of read-only instances to which the IP whitelist is synchronized.
   * 
   * - This parameter applies only to ApsaraDB RDS for PostgreSQL instances that have read-only instances.
   * - If multiple read-only instances exist, separate their IDs with commas (,).
   * 
   * @example
   * pgr-bp17yuz4dn3d****,pgr-bp1vn2ph54u1****
   */
  freshWhiteListReadins?: string;
  /**
   * @remarks
   * The details of the IP whitelist groups. This parameter is required when BatchMode is set to true. The GroupName parameter is required and must be unique for each group. You must specify at least one of the SecurityIPList and GroupTag parameters.
   * 
   * @example
   * [{"GroupName":"default","SecurityIPList":"127.0.0.1"},{"GroupName":"test","SecurityIPList":"10.23.XX.XX,10.24.XX.XX"}]
   */
  groupItems?: ModifySecurityIpsRequestGroupItems[];
  /**
   * @remarks
   * The modification mode. Valid values:
   * * **Cover**: overwrites the existing IP whitelist with the IP addresses specified by the **SecurityIps** parameter. This is the default value.
   * * **Append**: appends the IP addresses specified by the **SecurityIps** parameter to the existing IP whitelist.
   * * **Delete**: deletes the IP addresses specified by the **SecurityIps** parameter from the existing IP whitelist. You must retain at least one IP address in the whitelist.
   * 
   * @example
   * Cover
   */
  modifyMode?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The type of the IP address. Set the value to IPv4. IPv6 is not supported.
   * 
   * @example
   * IPv4
   */
  securityIPType?: string;
  /**
   * @remarks
   * The IP whitelist. Before you modify the IP whitelist, call the [DescribeDBInstanceIPArrayList](https://help.aliyun.com/document_detail/610518.html) operation to query the existing IP whitelist of the instance.
   * 
   * <details>
   * <summary>Configuration rules</summary>
   * 
   * - You can enter IP addresses such as 10.23.XX.XX or CIDR blocks such as 10.23.XX.XX/24.
   * 
   * - Separate multiple IP addresses or CIDR blocks with commas (,). Do not add spaces before or after the commas.
   * 
   * - You can add up to 1,000 IP addresses or CIDR blocks to the whitelist of a single instance. If you have a large number of IP addresses, we recommend that you merge them into CIDR blocks, such as 10.23.XX.XX/24.
   * </details>
   * 
   * @example
   * 10.23.XX.XX
   */
  securityIps?: string;
  /**
   * @remarks
   * The network type of the IP whitelist. Valid values:
   * 
   * * **MIX**: the standard whitelist mode. This is the default value.
   * * **Classic**: the classic network in the enhanced whitelist mode.
   * * **VPC**: the VPC in the enhanced whitelist mode.
   * 
   * > * For ApsaraDB RDS for PostgreSQL instances with cloud disks, the network type is fixed to MIX. If you configure another mode, the system automatically changes it to MIX.
   * > * The enhanced whitelist mode is supported only by ApsaraDB RDS for MySQL 5.1, 5.5, 5.6, and 5.7 instances with Premium Local SSDs, and ApsaraDB RDS for PostgreSQL 9.4 and 10 instances with Premium Local SSDs.
   * 
   * @example
   * MIX
   */
  whitelistNetworkType?: string;
  static names(): { [key: string]: string } {
    return {
      batchMode: 'BatchMode',
      DBInstanceIPArrayAttribute: 'DBInstanceIPArrayAttribute',
      DBInstanceIPArrayName: 'DBInstanceIPArrayName',
      DBInstanceId: 'DBInstanceId',
      freshWhiteListReadins: 'FreshWhiteListReadins',
      groupItems: 'GroupItems',
      modifyMode: 'ModifyMode',
      resourceOwnerId: 'ResourceOwnerId',
      securityIPType: 'SecurityIPType',
      securityIps: 'SecurityIps',
      whitelistNetworkType: 'WhitelistNetworkType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchMode: 'boolean',
      DBInstanceIPArrayAttribute: 'string',
      DBInstanceIPArrayName: 'string',
      DBInstanceId: 'string',
      freshWhiteListReadins: 'string',
      groupItems: { 'type': 'array', 'itemType': ModifySecurityIpsRequestGroupItems },
      modifyMode: 'string',
      resourceOwnerId: 'number',
      securityIPType: 'string',
      securityIps: 'string',
      whitelistNetworkType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.groupItems)) {
      $dara.Model.validateArray(this.groupItems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

