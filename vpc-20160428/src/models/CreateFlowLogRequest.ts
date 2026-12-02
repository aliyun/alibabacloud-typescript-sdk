// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFlowLogRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the resource. You can specify up to 20 tag keys. If you specify this parameter, do not enter an empty string.
   * 
   * A tag key can be up to 128 characters in length. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * @example
   * FinanceDept
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the resource. You can specify up to 20 tag values. If you specify this parameter, you can enter an empty string.
   * 
   * A tag value can be up to 128 characters in length. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * @example
   * FinanceJoshua
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateFlowLogRequest extends $dara.Model {
  /**
   * @remarks
   * The sampling interval of the flow log. Unit: minutes. Valid values: **1**, **5**, and **10** (default).
   * 
   * @example
   * 10
   */
  aggregationInterval?: number;
  /**
   * @remarks
   * The description of the flow log.
   * 
   * The description must be 1 to 256 characters in length and cannot start with `http://` or `https://`.
   * 
   * @example
   * This is my Flowlog.
   */
  description?: string;
  /**
   * @remarks
   * The name of the flow log.
   * 
   * The name must be 1 to 128 characters in length and cannot start with `http://` or `https://`.
   * 
   * @example
   * myFlowlog
   */
  flowLogName?: string;
  /**
   * @remarks
   * The IP version of the traffic captured by the flow log.
   * 
   * @example
   * IPv4
   */
  ipVersion?: string;
  /**
   * @remarks
   * The custom log field format of the flow log. The format consists of one or more `${field_name}` variables separated by spaces. The fields cannot be duplicated and must be supported. If this parameter is left empty or set to `DEFAULT`, the default log fields are used. Supported fields: account-id, vpc-id, vswitch-id, vm-id, eni-id, start, end, srcaddr, srcport, dstaddr, dstport, packets, bytes, direction, protocol, action, traffic_path, type, log-status, tcp-flags, flow-encryption, and version. The flow-encryption field is an encrypted field and can be used only after it is separately enabled. The format can be up to 512 characters in length.
   * 
   * @example
   * ${account-id} ${vpc-id} ${srcaddr} ${dstaddr}
   */
  logFormat?: string;
  /**
   * @remarks
   * The name of the Logstore that stores the captured traffic.
   * - The Logstore name can contain only lowercase letters, digits, hyphens (-), and underscores (_).
   * - The name must start and end with a lowercase letter or a digit.
   * - The name must be 3 to 63 characters in length.
   * - This parameter must be configured together with ProjectName. If ProjectName, LogStoreName, and TrafficAnalyzerId are all left empty, the system returns the MissingParam.TrafficAnalyzerIdOrLogProjectOrLogStore error.
   * 
   * @example
   * FlowLogStore
   */
  logStoreName?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The name of the Simple Log Service project that manages the captured traffic.
   * - The project name can contain only lowercase letters, digits, and hyphens (-).
   * - The name must start and end with a lowercase letter or a digit.
   * - The name must be 3 to 63 characters in length.
   * - This parameter must be configured together with LogStoreName. If ProjectName, LogStoreName, and TrafficAnalyzerId are all left empty, the system returns the MissingParam.TrafficAnalyzerIdOrLogProjectOrLogStore error.
   * 
   * @example
   * FlowLogProject
   */
  projectName?: string;
  /**
   * @remarks
   * The region ID of the flow log. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/448570.html) operation to obtain the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-qingdao
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmxazdjdhd****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The ID of the resource whose traffic you want to capture.
   * 
   * This parameter is required.
   * 
   * @example
   * eni-askldfas****
   */
  resourceId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The type of the resource whose traffic you want to capture. Valid values:
   * 
   * - **NetworkInterface**: elastic network interfaces (ENIs).
   *   
   * - **VSwitch**: all elastic network interfaces (ENIs) in the vSwitch.
   *   
   * - **VPC**: all elastic network interfaces (ENIs) in the virtual private cloud (VPC).
   * 
   * This parameter is required.
   * 
   * @example
   * NetworkInterface
   */
  resourceType?: string;
  /**
   * @remarks
   * The tags of the resource.
   */
  tag?: CreateFlowLogRequestTag[];
  /**
   * @remarks
   * The traffic path to capture. Valid values:
   * 
   * - **all** (default): captures all traffic.
   * -   **internetGateway**: captures traffic that accesses the Internet.
   * -   **natGateway**: captures traffic through NAT gateway.
   * -   **vpnGateway**: captures traffic through VPN gateway.
   * -   **transitRouter**: captures traffic through TR.
   * -   **gatewayEndpoint**: captures traffic through gateway endpoint.
   * -   **vbr**: captures traffic through VBR.
   * -   **ecr**: captures traffic through ECR.
   * -   **ipv4Gateway**: captures traffic that accesses the Internet through the IPv4 gateway.
   * -   **gatewayLoadBalancerEndpoint**: captures traffic through GWLB endpoint (Gateway Load Balancer endpoint (GWLBe)).
   */
  trafficPath?: string[];
  /**
   * @remarks
   * The traffic type to capture. Valid values:
   * 
   * - **All**: all traffic.
   *   
   * - **Allow**: traffic allowed by access control.
   *   
   * - **Drop**: traffic that access control rules deny.
   * 
   * This parameter is required.
   * 
   * @example
   * All
   */
  trafficType?: string;
  static names(): { [key: string]: string } {
    return {
      aggregationInterval: 'AggregationInterval',
      description: 'Description',
      flowLogName: 'FlowLogName',
      ipVersion: 'IpVersion',
      logFormat: 'LogFormat',
      logStoreName: 'LogStoreName',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      projectName: 'ProjectName',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceId: 'ResourceId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      resourceType: 'ResourceType',
      tag: 'Tag',
      trafficPath: 'TrafficPath',
      trafficType: 'TrafficType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggregationInterval: 'number',
      description: 'string',
      flowLogName: 'string',
      ipVersion: 'string',
      logFormat: 'string',
      logStoreName: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      projectName: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      resourceType: 'string',
      tag: { 'type': 'array', 'itemType': CreateFlowLogRequestTag },
      trafficPath: { 'type': 'array', 'itemType': 'string' },
      trafficType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    if(Array.isArray(this.trafficPath)) {
      $dara.Model.validateArray(this.trafficPath);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

