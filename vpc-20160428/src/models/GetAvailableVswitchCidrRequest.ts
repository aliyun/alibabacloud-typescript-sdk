// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAvailableVSwitchCidrRequest extends $dara.Model {
  /**
   * @remarks
   * The mask length of the available vSwitch CIDR blocks to be queried.
   * 
   * Valid values: an integer less than or equal to 29.
   * 
   * This parameter is required.
   * 
   * @example
   * 24
   */
  cidrMask?: number;
  /**
   * @remarks
   * The maximum number of entries to return for this query. Default value: 5. Maximum value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The parent CIDR block, which is used to limit the allocation scope of available vSwitch CIDR blocks. 
   * 
   * The value must be a CIDR block (primary or secondary) of the VPC or its subnet. The mask length must not be greater than the value of CidrMask. If this parameter is specified, the returned available vSwitch CIDR blocks are allocated within this parent CIDR block. If this parameter is not specified, the CIDR blocks are allocated from the primary and secondary CIDR blocks of the VPC in sequence by default.
   * 
   * @example
   * 172.16.0.0/12
   */
  parentCidrBlock?: string;
  /**
   * @remarks
   * The region ID of the VPC.
   * 
   * You can call the [DescribeRegions](https://help.aliyun.com/document_detail/36063.html) operation to obtain the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The ID of the VPC for which you want to query available vSwitch CIDR blocks.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-bp1b1xjllp3ve5yze****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      cidrMask: 'CidrMask',
      maxResults: 'MaxResults',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      parentCidrBlock: 'ParentCidrBlock',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cidrMask: 'number',
      maxResults: 'number',
      ownerAccount: 'string',
      ownerId: 'number',
      parentCidrBlock: 'string',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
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

