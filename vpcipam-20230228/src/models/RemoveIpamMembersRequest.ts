// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveIpamMembersRequestMembers extends $dara.Model {
  /**
   * @remarks
   * The ID of the member.
   * 
   * - **Folder ID**: The ID of the folder.
   * 
   * - **Account UID**: The UID of the member accounts in the resource directory.
   * 
   * @example
   * fd-ccccncASqa
   */
  memberId?: string;
  /**
   * @remarks
   * The type of the member. Valid values:
   * 
   * - **Folder**: folder
   * 
   * - **Account**: member accounts in the resource directory
   * 
   * @example
   * Folder
   */
  memberType?: string;
  static names(): { [key: string]: string } {
    return {
      memberId: 'MemberId',
      memberType: 'MemberType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      memberId: 'string',
      memberType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RemoveIpamMembersRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, but you must make sure that the token is unique among different requests. The client token can contain only ASCII characters. Note: If you do not specify this parameter, the system automatically uses the RequestId of the API request as the client token. The RequestId of each API request may be different.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. Valid values:
   * 
   * - **true**: Sends a precheck request. The members managed by the IPAM trusted service are not removed. The system checks whether required parameters are specified, the request format is valid, and service limits are met. If the request fails the precheck, the corresponding error is returned. If the request passes the precheck, the DryRunOperation error code is returned.
   * - **false** (default): Sends a regular request. If the request passes the precheck, an HTTP 2xx status code is returned and the members managed by the IPAM trusted service are removed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The members managed by the IPAM trusted service.
   * 
   * This parameter is required.
   */
  members?: RemoveIpamMembersRequestMembers[];
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the region where IPAM is hosted. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/36063.html) operation to query the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      members: 'Members',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      members: { 'type': 'array', 'itemType': RemoveIpamMembersRequestMembers },
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.members)) {
      $dara.Model.validateArray(this.members);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

