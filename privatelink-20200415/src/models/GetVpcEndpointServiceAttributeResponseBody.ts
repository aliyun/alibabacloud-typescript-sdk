// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVpcEndpointServiceAttributeResponseBodySupportedRegionSet extends $dara.Model {
  /**
   * @remarks
   * The business status of the region supported by the endpoint service. Valid values:
   * 
   * - **Normal**: Normal.
   * - **FinancialLocked**: Locked due to overdue payments.
   * 
   * @example
   * Normal
   */
  regionBusinessStatus?: string;
  /**
   * @remarks
   * The status of the region supported by the endpoint service. Valid values:
   * 
   * - **Pending**: Updating.
   * - **Available**: Available.
   * - **Deleting**: Deleting.
   * - **Failed**: Failed.
   * - **Closed**: Closed.
   * 
   * @example
   * Available
   */
  regionServiceStatus?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated. To obtain the ID of the region supported by the endpoint service, refer to SupportedRegionId.
   * 
   * @example
   * cn-wulanchabu
   * 
   * @deprecated
   */
  serviceRegionId?: string;
  /**
   * @remarks
   * The ID of the region supported by the endpoint service.
   * 
   * @example
   * cn-hangzhou
   */
  supportedRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      regionBusinessStatus: 'RegionBusinessStatus',
      regionServiceStatus: 'RegionServiceStatus',
      serviceRegionId: 'ServiceRegionId',
      supportedRegionId: 'SupportedRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionBusinessStatus: 'string',
      regionServiceStatus: 'string',
      serviceRegionId: 'string',
      supportedRegionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetVpcEndpointServiceAttributeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The IP version. Valid values:
   * 
   * - **IPv4**: IPv4.
   * - **DualStack**: Dual-stack.
   * 
   * @example
   * IPv4
   */
  addressIpVersion?: string;
  /**
   * @remarks
   * Specifies whether to automatically accept endpoint connections. Valid values:
   * 
   * - **true**: Automatically accepts endpoint connections.
   * 
   * - **false**: Does not automatically accept endpoint connections.
   * 
   * @example
   * true
   */
  autoAcceptEnabled?: boolean;
  /**
   * @remarks
   * The default connection bandwidth. Unit: Mbps. Valid values: **100 to 10240**.
   * 
   * @example
   * 3072
   */
  connectBandwidth?: number;
  /**
   * @remarks
   * The time when the endpoint service was created. The time is displayed in UTC and follows the ISO 8601 standard in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 2020-01-02T19:11:12Z
   */
  createTime?: string;
  /**
   * @remarks
   * The maximum bandwidth of the endpoint connection. Unit: Mbps.
   * 
   * @example
   * 1024
   */
  maxBandwidth?: number;
  /**
   * @remarks
   * The minimum bandwidth of the endpoint connection. Unit: Mbps.
   * 
   * @example
   * 100
   */
  minBandwidth?: number;
  /**
   * @remarks
   * The payer. Valid values:
   * 
   * - **Endpoint**: The service consumer.
   * - **EndpointService**: The service provider.
   * 
   * @example
   * Endpoint
   */
  payer?: string;
  /**
   * @remarks
   * The region to which the endpoint service belongs.
   * 
   * @example
   * cn-huhehaote
   */
  regionId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8D8992C1-6712-423C-BAC5-E5E817484C6B
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmy*****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The business status of the endpoint service. Valid values:
   * 
   * - **Normal**: Normal.
   * 
   * - **FinancialLocked**: Locked due to overdue payments.
   * 
   * @example
   * Normal
   */
  serviceBusinessStatus?: string;
  /**
   * @remarks
   * The description of the endpoint service.
   * 
   * @example
   * This is my EndpointService.
   */
  serviceDescription?: string;
  /**
   * @remarks
   * The service domain name of the endpoint service.
   * 
   * @example
   * epsrv-hp3vpx8yqxblby3i****.cn-huhehaote.privatelink.aliyuncs.com
   */
  serviceDomain?: string;
  /**
   * @remarks
   * The ID of the endpoint service.
   * 
   * @example
   * epsrv-hp3vpx8yqxblby3i****
   */
  serviceId?: string;
  /**
   * @remarks
   * The name of the endpoint service.
   * 
   * @example
   * com.aliyuncs.privatelink.cn-huhehaote.epsrv-hp3vpx8yqxblby3i****
   */
  serviceName?: string;
  /**
   * @remarks
   * The service resource type. Valid values:
   * 
   * - **slb**: The service resource type is Classic Load Balancer (CLB).
   * - **alb**: The service resource type is Application Load Balancer (ALB).
   * - **nlb**: The service resource type is Network Load Balancer (NLB).
   * - **gwlb**: The service resource type is Gateway Load Balancer (GWLB).
   * 
   * @example
   * slb
   */
  serviceResourceType?: string;
  /**
   * @remarks
   * The status of the endpoint service. Valid values:
   * 
   * - **Creating**: Creating.
   * 
   * - **Pending**: Updating.
   * 
   * - **Active**: Active.
   * 
   * - **Deleting**: Deleting.
   * 
   * @example
   * Active
   */
  serviceStatus?: string;
  /**
   * @remarks
   * Specifies whether the endpoint service supports IPv6. Valid values:
   * 
   * - **true**: Yes.
   * - **false** (default): No.
   * 
   * @example
   * false
   * 
   * @deprecated
   */
  serviceSupportIPv6?: boolean;
  /**
   * @remarks
   * The endpoint type. Valid values:
   * 
   * - **Interface**: Interface endpoint. You can add service resource types such as Classic Load Balancer (CLB), Application Load Balancer (ALB), and Network Load Balancer (NLB).
   * - **GatewayLoadBalancer**: Gateway Load Balancer endpoint (GWLBe). You can add Gateway Load Balancer (GWLB) as a service resource.
   * 
   * @example
   * Interface
   */
  serviceType?: string;
  /**
   * @remarks
   * The list of regions supported by the endpoint service. Service consumers can initiate endpoint connections from the regions in the list.
   */
  supportedRegionSet?: GetVpcEndpointServiceAttributeResponseBodySupportedRegionSet[];
  /**
   * @remarks
   * Specifies whether zone affinity is enabled for the endpoint domain name. Valid values:
   * 
   * - **true** (default): Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  zoneAffinityEnabled?: boolean;
  /**
   * @remarks
   * The list of zones to which the service resources belong.
   */
  zones?: string[];
  static names(): { [key: string]: string } {
    return {
      addressIpVersion: 'AddressIpVersion',
      autoAcceptEnabled: 'AutoAcceptEnabled',
      connectBandwidth: 'ConnectBandwidth',
      createTime: 'CreateTime',
      maxBandwidth: 'MaxBandwidth',
      minBandwidth: 'MinBandwidth',
      payer: 'Payer',
      regionId: 'RegionId',
      requestId: 'RequestId',
      resourceGroupId: 'ResourceGroupId',
      serviceBusinessStatus: 'ServiceBusinessStatus',
      serviceDescription: 'ServiceDescription',
      serviceDomain: 'ServiceDomain',
      serviceId: 'ServiceId',
      serviceName: 'ServiceName',
      serviceResourceType: 'ServiceResourceType',
      serviceStatus: 'ServiceStatus',
      serviceSupportIPv6: 'ServiceSupportIPv6',
      serviceType: 'ServiceType',
      supportedRegionSet: 'SupportedRegionSet',
      zoneAffinityEnabled: 'ZoneAffinityEnabled',
      zones: 'Zones',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addressIpVersion: 'string',
      autoAcceptEnabled: 'boolean',
      connectBandwidth: 'number',
      createTime: 'string',
      maxBandwidth: 'number',
      minBandwidth: 'number',
      payer: 'string',
      regionId: 'string',
      requestId: 'string',
      resourceGroupId: 'string',
      serviceBusinessStatus: 'string',
      serviceDescription: 'string',
      serviceDomain: 'string',
      serviceId: 'string',
      serviceName: 'string',
      serviceResourceType: 'string',
      serviceStatus: 'string',
      serviceSupportIPv6: 'boolean',
      serviceType: 'string',
      supportedRegionSet: { 'type': 'array', 'itemType': GetVpcEndpointServiceAttributeResponseBodySupportedRegionSet },
      zoneAffinityEnabled: 'boolean',
      zones: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.supportedRegionSet)) {
      $dara.Model.validateArray(this.supportedRegionSet);
    }
    if(Array.isArray(this.zones)) {
      $dara.Model.validateArray(this.zones);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

