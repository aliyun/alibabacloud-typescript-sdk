// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInternetTupleResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The access point where traffic enters Alibaba Cloud. 
   * > This parameter is valid only when **InstanceId** is an Anycast elastic IP address.
   * 
   * @example
   * cn-hongkong-pop
   */
  accessRegion?: string;
  /**
   * @remarks
   * The data timestamp in milliseconds.
   * 
   * @example
   * 1684373600099
   */
  beginTime?: string;
  /**
   * @remarks
   * The traffic volume in bytes.
   * 
   * @example
   * 88
   */
  byteCount?: number;
  /**
   * @remarks
   * The city on the Alibaba Cloud side.
   * 
   * @example
   * Hangzhou
   */
  cloudCity?: string;
  /**
   * @remarks
   * The country or region on the Alibaba Cloud side.
   * 
   * @example
   * China
   */
  cloudCountry?: string;
  /**
   * @remarks
   * The IP address on the Alibaba Cloud side.
   * 
   * @example
   * 112.74.XX.XX
   */
  cloudIp?: string;
  /**
   * @remarks
   * The Internet service provider (ISP) on the Alibaba Cloud side.
   * 
   * @example
   * China Mobile
   */
  cloudIsp?: string;
  /**
   * @remarks
   * The port on the Alibaba Cloud side.
   * 
   * @example
   * 443
   */
  cloudPort?: string;
  /**
   * @remarks
   * The product code of the instance associated with the Alibaba Cloud IP address.
   * 
   * @example
   * EIP
   */
  cloudProduct?: string;
  /**
   * @remarks
   * The province on the Alibaba Cloud side.
   * 
   * @example
   * Zhejiang
   */
  cloudProvince?: string;
  /**
   * @remarks
   * The traffic direction. Valid values:
   * - **in**: Inbound traffic to Alibaba Cloud. 
   * - **out**: Outbound traffic from Alibaba Cloud.
   * 
   * @example
   * in
   */
  direction?: string;
  /**
   * @remarks
   * The inbound traffic volume to Alibaba Cloud. Unit: bytes.
   * 
   * @example
   * 88
   */
  inByteCount?: number;
  /**
   * @remarks
   * The number of inbound out-of-order packets to Alibaba Cloud.
   * 
   * @example
   * 2
   */
  inOutOrderCount?: number;
  /**
   * @remarks
   * The number of inbound traffic packets to Alibaba Cloud.
   * 
   * @example
   * 33
   */
  inPacketCount?: number;
  /**
   * @remarks
   * The number of inbound retransmitted packets to Alibaba Cloud.
   * 
   * @example
   * 0
   */
  inRetranCount?: number;
  /**
   * @remarks
   * The instance ID associated with the Alibaba Cloud IP address.
   * 
   * @example
   * eip-sample*
   */
  instanceId?: string;
  /**
   * @remarks
   * The peer city. This value is mostly empty when **OtherCountry** is outside China.
   * 
   * @example
   * Austin
   */
  otherCity?: string;
  /**
   * @remarks
   * The peer country or region.
   * 
   * @example
   * United States
   */
  otherCountry?: string;
  /**
   * @remarks
   * The peer IP address.
   * 
   * @example
   * 122.112.XX.XX
   */
  otherIp?: string;
  /**
   * @remarks
   * The peer ISP.
   * 
   * @example
   * amazon.com
   */
  otherIsp?: string;
  /**
   * @remarks
   * The peer port.
   * 
   * @example
   * 40002
   */
  otherPort?: string;
  /**
   * @remarks
   * The product associated with the peer IP address. This value is empty if the IP address is not on Alibaba Cloud.
   * 
   * @example
   * ECS
   */
  otherProduct?: string;
  /**
   * @remarks
   * The peer province. This value is mostly empty when **OtherCountry** is outside China.
   * 
   * @example
   * Texas
   */
  otherProvince?: string;
  /**
   * @remarks
   * The outbound traffic volume from Alibaba Cloud. Unit: bytes.
   * 
   * @example
   * 66
   */
  outByteCount?: number;
  /**
   * @remarks
   * The number of out-of-order packets.
   * 
   * @example
   * 1
   */
  outOrderCount?: number;
  /**
   * @remarks
   * The number of outbound out-of-order packets from Alibaba Cloud.
   * 
   * @example
   * 1
   */
  outOutOrderCount?: number;
  /**
   * @remarks
   * The number of outbound traffic packets from Alibaba Cloud.
   * 
   * @example
   * 22
   */
  outPacketCount?: number;
  /**
   * @remarks
   * The number of outbound retransmitted packets from Alibaba Cloud.
   * 
   * @example
   * 1
   */
  outRetranCount?: number;
  /**
   * @remarks
   * The number of traffic packets.
   * 
   * @example
   * 66
   */
  packetCount?: number;
  /**
   * @remarks
   * The protocol number.
   * 
   * @example
   * 6
   */
  protocol?: string;
  /**
   * @remarks
   * The retransmission rate of TCP packets.
   * 
   * @example
   * 0.1
   */
  retransmitRate?: number;
  /**
   * @remarks
   * The round-trip time (RTT). Unit: us.
   * 
   * @example
   * 10000
   */
  rtt?: number;
  static names(): { [key: string]: string } {
    return {
      accessRegion: 'AccessRegion',
      beginTime: 'BeginTime',
      byteCount: 'ByteCount',
      cloudCity: 'CloudCity',
      cloudCountry: 'CloudCountry',
      cloudIp: 'CloudIp',
      cloudIsp: 'CloudIsp',
      cloudPort: 'CloudPort',
      cloudProduct: 'CloudProduct',
      cloudProvince: 'CloudProvince',
      direction: 'Direction',
      inByteCount: 'InByteCount',
      inOutOrderCount: 'InOutOrderCount',
      inPacketCount: 'InPacketCount',
      inRetranCount: 'InRetranCount',
      instanceId: 'InstanceId',
      otherCity: 'OtherCity',
      otherCountry: 'OtherCountry',
      otherIp: 'OtherIp',
      otherIsp: 'OtherIsp',
      otherPort: 'OtherPort',
      otherProduct: 'OtherProduct',
      otherProvince: 'OtherProvince',
      outByteCount: 'OutByteCount',
      outOrderCount: 'OutOrderCount',
      outOutOrderCount: 'OutOutOrderCount',
      outPacketCount: 'OutPacketCount',
      outRetranCount: 'OutRetranCount',
      packetCount: 'PacketCount',
      protocol: 'Protocol',
      retransmitRate: 'RetransmitRate',
      rtt: 'Rtt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessRegion: 'string',
      beginTime: 'string',
      byteCount: 'number',
      cloudCity: 'string',
      cloudCountry: 'string',
      cloudIp: 'string',
      cloudIsp: 'string',
      cloudPort: 'string',
      cloudProduct: 'string',
      cloudProvince: 'string',
      direction: 'string',
      inByteCount: 'number',
      inOutOrderCount: 'number',
      inPacketCount: 'number',
      inRetranCount: 'number',
      instanceId: 'string',
      otherCity: 'string',
      otherCountry: 'string',
      otherIp: 'string',
      otherIsp: 'string',
      otherPort: 'string',
      otherProduct: 'string',
      otherProvince: 'string',
      outByteCount: 'number',
      outOrderCount: 'number',
      outOutOrderCount: 'number',
      outPacketCount: 'number',
      outRetranCount: 'number',
      packetCount: 'number',
      protocol: 'string',
      retransmitRate: 'number',
      rtt: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInternetTupleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ranked list of Internet traffic details.
   */
  data?: GetInternetTupleResponseBodyData[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D5E98683-355B-5867-8D3D-A24755F6895B
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': GetInternetTupleResponseBodyData },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

