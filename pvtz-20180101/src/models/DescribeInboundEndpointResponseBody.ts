// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInboundEndpointResponseBodyIpConfigs extends $dara.Model {
  /**
   * @remarks
   * The zone ID of the vSwitch.
   * 
   * @example
   * cn-hangzhou-a
   */
  azId?: string;
  /**
   * @remarks
   * The IPv4 CIDR block of the vSwitch.
   * 
   * @example
   * 172.16.0.0/24
   */
  cidrBlock?: string;
  /**
   * @remarks
   * The IPv4 address.
   * 
   * @example
   * 172.16.xx.xx
   */
  ip?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-8vbmks7hzrmk-vswitch-id
   */
  vSwitchId?: string;
  static names(): { [key: string]: string } {
    return {
      azId: 'AzId',
      cidrBlock: 'CidrBlock',
      ip: 'Ip',
      vSwitchId: 'VSwitchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      azId: 'string',
      cidrBlock: 'string',
      ip: 'string',
      vSwitchId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInboundEndpointResponseBody extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2018-01-23T03:15Z
   */
  createTime?: string;
  /**
   * @remarks
   * The creation timestamp.
   * 
   * @example
   * 1516775741000
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The endpoint type. Valid values:
   * 
   * - **public**: Internet-facing endpoint. Currently, only public endpoints are supported.
   * 
   * @example
   * src
   */
  endpointType?: string;
  /**
   * @remarks
   * The endpoint ID, which uniquely identifies the endpoint.
   * 
   * @example
   * 6726
   */
  id?: string;
  /**
   * @remarks
   * The list of IP configurations.
   */
  ipConfigs?: DescribeInboundEndpointResponseBodyIpConfigs[];
  /**
   * @remarks
   * The endpoint name.
   * 
   * @example
   * endpoint-test-name
   */
  name?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F0FCB52A-D512-41A0-8595-40234EDCFD8B
   */
  requestId?: string;
  /**
   * @remarks
   * The security group ID.
   * 
   * @example
   * sg-8vb3sigz86xc-group-test
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The specification version.
   * 
   * - standard: Standard Edition.
   * 
   * @example
   * standard
   */
  specVersion?: string;
  /**
   * @remarks
   * The endpoint status. Valid values:
   * 
   * - SUCCESS: Normal.
   * - INIT: Creating.
   * - FAILED: Creation failed.
   * - CHANGE_INIT: Modifying.
   * - CHANGE_FAILED: Modification failed.
   * - EXCEPTION: Abnormal.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 2018-01-24T06:35Z
   */
  updateTime?: string;
  /**
   * @remarks
   * The update timestamp.
   * 
   * @example
   * 1516775741000
   */
  updateTimestamp?: number;
  /**
   * @remarks
   * The inbound VPC ID.
   * 
   * @example
   * vpc-1111
   */
  vpcId?: string;
  /**
   * @remarks
   * The inbound VPC name.
   * 
   * @example
   * daily-vpc-name
   */
  vpcName?: string;
  /**
   * @remarks
   * The region ID of the inbound VPC.
   * 
   * @example
   * cn-hangzhou
   */
  vpcRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      createTimestamp: 'CreateTimestamp',
      endpointType: 'EndpointType',
      id: 'Id',
      ipConfigs: 'IpConfigs',
      name: 'Name',
      requestId: 'RequestId',
      securityGroupId: 'SecurityGroupId',
      specVersion: 'SpecVersion',
      status: 'Status',
      updateTime: 'UpdateTime',
      updateTimestamp: 'UpdateTimestamp',
      vpcId: 'VpcId',
      vpcName: 'VpcName',
      vpcRegionId: 'VpcRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      createTimestamp: 'number',
      endpointType: 'string',
      id: 'string',
      ipConfigs: { 'type': 'array', 'itemType': DescribeInboundEndpointResponseBodyIpConfigs },
      name: 'string',
      requestId: 'string',
      securityGroupId: 'string',
      specVersion: 'string',
      status: 'string',
      updateTime: 'string',
      updateTimestamp: 'number',
      vpcId: 'string',
      vpcName: 'string',
      vpcRegionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ipConfigs)) {
      $dara.Model.validateArray(this.ipConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

