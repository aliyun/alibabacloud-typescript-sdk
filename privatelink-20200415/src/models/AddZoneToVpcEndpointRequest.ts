// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddZoneToVpcEndpointRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the token, but you must make sure that the token is unique among different requests. The token can contain only ASCII characters.
   * 
   * @example
   * 0c593ea1-3bea-11e9-b96b-88e9fe637760
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run. Valid values:
   * - **true**: performs a dry run without adding the zone. The system checks required parameters, request syntax, and service limits. If the request fails the dry run, the corresponding error is returned. If the request passes the dry run, the error code `DryRunOperation` is returned.
   * - **false** (default): performs a dry run and sends the request. If the request passes the dry run, an HTTP 2xx status code is returned and the operation is performed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the endpoint to which you want to add a zone.
   * 
   * This parameter is required.
   * 
   * @example
   * ep-hp33b2e43fays7s8****
   */
  endpointId?: string;
  /**
   * @remarks
   * The IPv6 address of the endpoint elastic network interface (ENI) in the zone to add. You can specify an active IPv6 address in the vSwitch of the zone. The system automatically assigns an IPv6 address to the endpoint elastic network interface (ENI) from the network interface controller (NIC) if you do not specify one.
   * 
   * @example
   * 2408:4005:3b6:****:6955:c3cb:34c:****
   */
  ipv6Address?: string;
  /**
   * @remarks
   * The region ID of the endpoint to which you want to add a zone.
   * 
   * You can call [DescribeRegions](https://help.aliyun.com/document_detail/120468.html) to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The vSwitch in the zone to add. The system automatically creates an endpoint elastic network interface (ENI) in this vSwitch.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-hjkshjvdkdvd****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The ID of the zone to add.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou-b
   */
  zoneId?: string;
  /**
   * @remarks
   * The IP address of the endpoint elastic network interface (ENI) in the zone to add. You can specify an active IP address in the vSwitch of the zone. The system automatically assigns an IP address to the endpoint elastic network interface (ENI) from the network interface controller (NIC) if you do not specify one.
   * 
   * @example
   * 192.XX.XX.32
   */
  ip?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      endpointId: 'EndpointId',
      ipv6Address: 'Ipv6Address',
      regionId: 'RegionId',
      vSwitchId: 'VSwitchId',
      zoneId: 'ZoneId',
      ip: 'ip',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      endpointId: 'string',
      ipv6Address: 'string',
      regionId: 'string',
      vSwitchId: 'string',
      zoneId: 'string',
      ip: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

