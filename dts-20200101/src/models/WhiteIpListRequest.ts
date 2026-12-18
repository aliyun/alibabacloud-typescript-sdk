// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WhiteIpListRequest extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud account ID of the destination.
   * 
   * @example
   * 1234567890123456
   */
  destAliyunUid?: string;
  /**
   * @remarks
   * The ID of the primary vSwitch for the destination VPC NAT gateway.
   * 
   * @example
   * vsw-example1234567890
   */
  destPrimaryVswId?: string;
  /**
   * @remarks
   * The name of the destination role.
   * 
   * @example
   * ram-for-dts-sq
   */
  destRoleName?: string;
  /**
   * @remarks
   * The ID of the secondary vSwitch for the destination VPC NAT gateway.
   * 
   * @example
   * vsw-example1234567890
   */
  destSecondaryVswId?: string;
  /**
   * @remarks
   * The ID of the destination VPC.
   * 
   * @example
   * vpc-example1234567890
   */
  destVpcId?: string;
  /**
   * @remarks
   * The region ID of the destination instance. For more details, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * 
   * > - If the destination instance is a self-managed database or a third-party ApsaraDB that has a public IP address, you can set this parameter to **cn-hangzhou** or the ID of the area that is geographically closest to the database.
   * - This parameter is required when the DTS task is a migration or synchronization task.
   * 
   * @example
   * cn-hangzhou
   */
  destinationRegion?: string;
  /**
   * @remarks
   * The region ID of the source instance. For more details, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * > If the source instance is a self-managed database or a third-party ApsaraDB that has a public IP address, you can set this parameter to **cn-hangzhou** or the ID of the area that is geographically closest to the database.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The region ID of the DTS instance. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-aek26mat2ldb4oy
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID of the source.
   * 
   * @example
   * 1971721963139419
   */
  srcAliyunUid?: string;
  /**
   * @remarks
   * The ID of the primary vSwitch for the source VPC NAT gateway.
   * 
   * @example
   * vsw-example1234567890
   */
  srcPrimaryVswId?: string;
  /**
   * @remarks
   * The name of the source role.
   * 
   * @example
   * ram-for-dts
   */
  srcRoleName?: string;
  /**
   * @remarks
   * The ID of the secondary vSwitch for the source VPC NAT gateway.
   * 
   * @example
   * vsw-example1234567890
   */
  srcSecondaryVswId?: string;
  /**
   * @remarks
   * The ID of the source VPC.
   * 
   * @example
   * vpc-example1234567890
   */
  srcVpcId?: string;
  /**
   * @remarks
   * The connection method of the self-managed database or third-party ApsaraDB. Valid values:
   * - **internet**: Internet.
   * - **vpc**: Express Connect, VPN gateway, or Smart Access Gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc
   */
  type?: string;
  /**
   * @remarks
   * Specifies whether the task is a seamless integration (Zero-ETL) task. Valid values:
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * false
   */
  zeroEtlJob?: boolean;
  static names(): { [key: string]: string } {
    return {
      destAliyunUid: 'DestAliyunUid',
      destPrimaryVswId: 'DestPrimaryVswId',
      destRoleName: 'DestRoleName',
      destSecondaryVswId: 'DestSecondaryVswId',
      destVpcId: 'DestVpcId',
      destinationRegion: 'DestinationRegion',
      region: 'Region',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      srcAliyunUid: 'SrcAliyunUid',
      srcPrimaryVswId: 'SrcPrimaryVswId',
      srcRoleName: 'SrcRoleName',
      srcSecondaryVswId: 'SrcSecondaryVswId',
      srcVpcId: 'SrcVpcId',
      type: 'Type',
      zeroEtlJob: 'ZeroEtlJob',
    };
  }

  static types(): { [key: string]: any } {
    return {
      destAliyunUid: 'string',
      destPrimaryVswId: 'string',
      destRoleName: 'string',
      destSecondaryVswId: 'string',
      destVpcId: 'string',
      destinationRegion: 'string',
      region: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      srcAliyunUid: 'string',
      srcPrimaryVswId: 'string',
      srcRoleName: 'string',
      srcSecondaryVswId: 'string',
      srcVpcId: 'string',
      type: 'string',
      zeroEtlJob: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

