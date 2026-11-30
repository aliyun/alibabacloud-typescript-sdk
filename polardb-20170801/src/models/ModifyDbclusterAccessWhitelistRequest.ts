// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBClusterAccessWhitelistRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, but you must make sure that the token is unique among different requests. The token can contain only ASCII characters and is case-sensitive. It can be up to 64 characters in length.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The attribute of the IP whitelist. If you set this parameter to **hidden**, the whitelist is not visible in the console.
   * 
   * > - You cannot hide an IP whitelist that is already visible in the console.
   * > - This parameter is supported only when **WhiteListType** is set to **IP**.
   * 
   * @example
   * hidden
   */
  DBClusterIPArrayAttribute?: string;
  /**
   * @remarks
   * The name of the IP whitelist. The name must be 2 to 120 characters in length and can contain lowercase letters and digits. It must start with a letter and end with a letter or a digit.
   * 
   * - If the specified whitelist name does not exist, the whitelist is created.
   * - If the specified whitelist name already exists, the whitelist is modified.
   * - If this parameter is not specified, the default whitelist is modified. 
   * 
   * > - A cluster supports a maximum of 50 IP whitelists.
   * > - This parameter is supported only when **WhiteListType** is set to **IP**.
   * 
   * @example
   * default
   */
  DBClusterIPArrayName?: string;
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-*************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Specifies whether to perform only a dry run. true: performs only a dry run and does not make actual changes. If the dry run succeeds, DryRunOperation is returned. If the dry run fails, the corresponding error code is returned. false: performs the actual operation. Default value: false.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The modification mode of the IP whitelist. Valid values:
   * - **Cover**: overwrites the original IP whitelist. This is the default value.
   * - **Append**: appends IP addresses to the IP whitelist.
   * - **Delete**: deletes IP addresses from the IP whitelist.
   * 
   * > This parameter is supported only when **WhiteListType** is set to **IP**.
   * 
   * @example
   * Cover
   */
  modifyMode?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The file system instance ID.
   * 
   * @example
   * pfs-xxx
   */
  pfsInstanceId?: string;
  /**
   * @remarks
   * The unique identifier of the project.
   * 
   * @example
   * proj-xxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  projectId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The IDs of the security groups. Separate multiple security group IDs with commas (,).
   * 
   * > - A cluster supports a maximum of three security groups.
   * > - This parameter is supported only when **WhiteListType** is set to **SecurityGroup**.
   * 
   * @example
   * sg-*********
   */
  securityGroupIds?: string;
  /**
   * @remarks
   * The IP addresses or CIDR blocks in the IP whitelist. A maximum of 1,000 IP addresses or CIDR blocks can be added to all IP whitelists in total. Separate multiple IP addresses or CIDR blocks with commas (,). The following formats are supported: 
   * 
   * - IP address format, such as 10.23.12.24.
   * - CIDR format, such as 10.23.12.24/24. 24 indicates the length of the prefix in the IP address. The prefix length ranges from 1 to 32.
   * 
   * > This parameter is supported only when **WhiteListType** is set to **IP**.
   * 
   * @example
   * 10.23.12.24
   */
  securityIps?: string;
  /**
   * @remarks
   * The type of the whitelist. Valid values:
   * 
   * - **IP**: IP whitelist.
   * - **SecurityGroup**: security group.
   * - **ProjectIP**: ProjectIP whitelist.
   * 
   * Default value: **IP**.
   * 
   * @example
   * IP
   */
  whiteListType?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      DBClusterIPArrayAttribute: 'DBClusterIPArrayAttribute',
      DBClusterIPArrayName: 'DBClusterIPArrayName',
      DBClusterId: 'DBClusterId',
      dryRun: 'DryRun',
      modifyMode: 'ModifyMode',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pfsInstanceId: 'PfsInstanceId',
      projectId: 'ProjectId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      securityGroupIds: 'SecurityGroupIds',
      securityIps: 'SecurityIps',
      whiteListType: 'WhiteListType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      DBClusterIPArrayAttribute: 'string',
      DBClusterIPArrayName: 'string',
      DBClusterId: 'string',
      dryRun: 'boolean',
      modifyMode: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pfsInstanceId: 'string',
      projectId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      securityGroupIds: 'string',
      securityIps: 'string',
      whiteListType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

