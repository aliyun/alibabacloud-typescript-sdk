// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateNetworkChannelRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the network channel. The name can contain lowercase letters, digits, and underscores (_). It must start and end with a letter or a digit, and can be up to 64 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * ch4
   */
  channelName?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can generate the token on the client side. The token must be unique across different requests and is case-sensitive. The token can contain up to 64 ASCII characters.
   * 
   * @example
   * 6000170000591aed949d0f5********************
   */
  clientToken?: string;
  /**
   * @remarks
   * The name of the source instance.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-*****************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The managed reverse endpoint. This parameter is used only in reverse access scenarios for self-managed ECS instances.
   * 
   * @example
   * ep-2z********
   */
  endpointId?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * test
   */
  notes?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * Specifies whether to rebuild an existing channel in place if a channel with the same name already exists. Default value: false. If a channel with the same name already exists and this parameter is set to false, the InvalidChannelName.Existed error is returned. If this parameter is set to true, the existing channel is rebuilt in place. The rebuild retains the existing type and destination configurations of the channel, and no destination-related parameters are accepted.
   * 
   * @example
   * false
   */
  rebuildIfExists?: boolean;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-re*********
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The security group that is associated when the first reverse endpoint is created in the VPC.
   * 
   * @example
   * sg-2z********
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The name of the target instance.
   * 
   * @example
   * pc-*****************
   */
  targetDBClusterId?: string;
  /**
   * @remarks
   * The IP address of the target instance.
   * 
   * @example
   * 192.**.**.46
   */
  targetIp?: string;
  /**
   * @remarks
   * The port of the target instance.
   * 
   * @example
   * 9032
   */
  targetPort?: string;
  /**
   * @remarks
   * The ID of the VPC to which the endpoint belongs.
   * 
   * @example
   * vpc-25cdvfeq58pl****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      channelName: 'ChannelName',
      clientToken: 'ClientToken',
      DBClusterId: 'DBClusterId',
      endpointId: 'EndpointId',
      notes: 'Notes',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      rebuildIfExists: 'RebuildIfExists',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      securityGroupId: 'SecurityGroupId',
      targetDBClusterId: 'TargetDBClusterId',
      targetIp: 'TargetIp',
      targetPort: 'TargetPort',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelName: 'string',
      clientToken: 'string',
      DBClusterId: 'string',
      endpointId: 'string',
      notes: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      rebuildIfExists: 'boolean',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      securityGroupId: 'string',
      targetDBClusterId: 'string',
      targetIp: 'string',
      targetPort: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

