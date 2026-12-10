// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateNetworkPathRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key. The key can be up to 128 characters in length, and cannot start with `aliyun` or `acs:`. It cannot contain `http://` or `https://`.
   * 
   * You can add up to 20 tags in a single call.
   * 
   * @example
   * role
   */
  key?: string;
  /**
   * @remarks
   * The tag value. You can specify up to 20 tag values. The value can be an empty string.
   * 
   * The value can be up to 128 characters in length, and cannot start with `aliyun` or `acs:`. It cannot contain `http://` or `https://`.
   * 
   * @example
   * ops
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

export class CreateNetworkPathRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the network path.
   * 
   * @example
   * Analyze ECS-to-ECS path
   */
  networkPathDescription?: string;
  /**
   * @remarks
   * The name of the path.
   * 
   * This parameter is required.
   * 
   * @example
   * ecs2PublicIp
   */
  networkPathName?: string;
  /**
   * @remarks
   * The protocol type. Valid values:
   * - **tcp**: Transmission Control Protocol (TCP).
   * - **udp**: User Datagram Protocol (UDP).
   * - **icmp**: Internet Control Message Protocol (ICMP).
   * 
   * > You must specify the Protocol parameter when you call this operation.
   * 
   * @example
   * tcp
   */
  protocol?: string;
  /**
   * @remarks
   * The ID of the region where the network analysis path is created.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group to which the path belongs.
   * 
   * @example
   * rg-acfm27qsxjj****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The UID of the Alibaba Cloud account to which the source resource belongs. This parameter takes effect only when the multi-account mode is enabled. If you do not specify this parameter, the UID of the caller\"s Alibaba Cloud account is used.
   * 
   * @example
   * 1234567890123456
   */
  sourceAliUid?: number;
  /**
   * @remarks
   * The ID of the source resource.
   * 
   * This parameter is required.
   * 
   * @example
   * i-2zef4ngqfarepyun****
   */
  sourceId?: string;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 172.17.0.10
   */
  sourceIpAddress?: string;
  /**
   * @remarks
   * The source port.
   * 
   * @example
   * 443
   */
  sourcePort?: number;
  /**
   * @remarks
   * The type of the source resource. Valid values:
   * - **ecs**: Elastic Compute Service (ECS) instance.
   * - **internetIp**: public IP address.
   * - **vsw**: vSwitch.
   * - **vpn**: VPN gateway.
   * - **vbr**: Virtual Border Router (VBR).
   * 
   * This parameter is required.
   * 
   * @example
   * ecs
   */
  sourceType?: string;
  /**
   * @remarks
   * The list of tags.
   * 
   * @example
   * [{"Key":"role","Value":"ops"}]
   */
  tag?: CreateNetworkPathRequestTag[];
  /**
   * @remarks
   * The UID of the Alibaba Cloud account to which the destination resource belongs. This parameter takes effect only when the multi-account mode is enabled. If you do not specify this parameter, the UID of the caller\"s Alibaba Cloud account is used.
   * 
   * @example
   * 1234567890123457
   */
  targetAliUid?: number;
  /**
   * @remarks
   * The ID of the destination resource.
   * > You must specify the TargetId parameter when you call this operation.
   * 
   * @example
   * i-bp13d0e064gubm****
   */
  targetId?: string;
  /**
   * @remarks
   * The destination IP address.
   * 
   * @example
   * 192.168.0.20
   */
  targetIpAddress?: string;
  /**
   * @remarks
   * The destination port.
   * 
   * @example
   * 80
   */
  targetPort?: number;
  /**
   * @remarks
   * The type of the destination resource. Valid values:
   * - **ecs**: Elastic Compute Service (ECS) instance. 
   * - **internetIp**: public IP address.
   * - **vsw**: vSwitch.
   * - **vpn**: VPN gateway.
   * - **vbr**: Virtual Border Router (VBR).
   * - **clb**: Classic Load Balancer (CLB) instance.
   * 
   * > You must specify the TargetType parameter when you call this operation.
   * 
   * @example
   * ecs
   */
  targetType?: string;
  /**
   * @remarks
   * Specifies whether to use the multi-account mode. If you set this parameter to true, the management account of the resource directory or the delegated administrator of Network Intelligence Service (NIS) can specify the source and destination accounts within its management scope. Default value: false.
   * 
   * @example
   * true
   */
  useMultiAccount?: boolean;
  static names(): { [key: string]: string } {
    return {
      networkPathDescription: 'NetworkPathDescription',
      networkPathName: 'NetworkPathName',
      protocol: 'Protocol',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      sourceAliUid: 'SourceAliUid',
      sourceId: 'SourceId',
      sourceIpAddress: 'SourceIpAddress',
      sourcePort: 'SourcePort',
      sourceType: 'SourceType',
      tag: 'Tag',
      targetAliUid: 'TargetAliUid',
      targetId: 'TargetId',
      targetIpAddress: 'TargetIpAddress',
      targetPort: 'TargetPort',
      targetType: 'TargetType',
      useMultiAccount: 'UseMultiAccount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkPathDescription: 'string',
      networkPathName: 'string',
      protocol: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      sourceAliUid: 'number',
      sourceId: 'string',
      sourceIpAddress: 'string',
      sourcePort: 'number',
      sourceType: 'string',
      tag: { 'type': 'array', 'itemType': CreateNetworkPathRequestTag },
      targetAliUid: 'number',
      targetId: 'string',
      targetIpAddress: 'string',
      targetPort: 'number',
      targetType: 'string',
      useMultiAccount: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

