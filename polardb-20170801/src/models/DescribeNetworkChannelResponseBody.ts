// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNetworkChannelResponseBodyChannelInfos extends $dara.Model {
  /**
   * @remarks
   * The channel name.
   * 
   * @example
   * ch4
   */
  channelName?: string;
  /**
   * @remarks
   * The channel status. Valid values:
   * - Active: Available.
   * - NeedRebuild: The channel is currently unavailable and needs to be rebuilt. Solution: Call CreateNetworkChannel with the same name and set RebuildIfExists to true to rebuild the channel in place. If the channel cannot be rebuilt in place, delete the channel and recreate it with all parameters.
   * 
   * @example
   * Active
   */
  channelStatus?: string;
  /**
   * @remarks
   * The name of the source instance.
   * 
   * @example
   * pc-*************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The ID of the reverse endpoint anchored by the reverse access link of the network channel.
   * 
   * @example
   * ep-2z********
   */
  endpointId?: string;
  /**
   * @remarks
   * The ID of the elastic network interface controller (NIC) used by the reverse access link of the network channel.
   * 
   * @example
   * eni-2z******
   */
  eniId?: string;
  /**
   * @remarks
   * The remarks.
   * 
   * @example
   * test update
   */
  notes?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The name of the target instance.
   * 
   * @example
   * pc-*************
   */
  targetDBClusterId?: string;
  /**
   * @remarks
   * The IP address of the target instance.
   * 
   * @example
   * 33.*.*.240
   */
  targetIp?: string;
  /**
   * @remarks
   * The port of the target instance.
   * 
   * @example
   * 3389
   */
  targetPort?: string;
  /**
   * @remarks
   * The target instance type.
   * 
   * @example
   * polardb_for_postgresql
   */
  targetType?: string;
  /**
   * @remarks
   * The ID of the VPC where the access endpoint resides.
   * 
   * @example
   * vpc-2ze13g2c6j7j2jl*******
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      channelName: 'ChannelName',
      channelStatus: 'ChannelStatus',
      DBClusterId: 'DBClusterId',
      endpointId: 'EndpointId',
      eniId: 'EniId',
      notes: 'Notes',
      regionId: 'RegionId',
      targetDBClusterId: 'TargetDBClusterId',
      targetIp: 'TargetIp',
      targetPort: 'TargetPort',
      targetType: 'TargetType',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelName: 'string',
      channelStatus: 'string',
      DBClusterId: 'string',
      endpointId: 'string',
      eniId: 'string',
      notes: 'string',
      regionId: 'string',
      targetDBClusterId: 'string',
      targetIp: 'string',
      targetPort: 'string',
      targetType: 'string',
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

export class DescribeNetworkChannelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of network channels.
   */
  channelInfos?: DescribeNetworkChannelResponseBodyChannelInfos[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 925B84D9-CA72-432C-95CF-738C22******
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      channelInfos: 'ChannelInfos',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelInfos: { 'type': 'array', 'itemType': DescribeNetworkChannelResponseBodyChannelInfos },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.channelInfos)) {
      $dara.Model.validateArray(this.channelInfos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

