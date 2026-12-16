// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveCommonBandwidthPackageIpsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Internet Shared Bandwidth instance from which you want to remove public IP addresses.
   * 
   * This parameter is required.
   * 
   * @example
   * cbwp-2ze2ic1xd2qeqk145****
   */
  bandwidthPackageId?: string;
  /**
   * @remarks
   * The client token that is used to ensure idempotence. To retry a request, use the same ClientToken. To send a different request, use a different ClientToken.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The list of IDs of the public IP resource instances to be removed. You can specify up to 10 IDs in each request, and all IDs must correspond to the same resource type specified by IpType.
   * 
   * This parameter is required.
   */
  ipInstanceIds?: string[];
  /**
   * @remarks
   * The type of the public IP resource to be removed. Valid values:
   * 
   * - EIP (default): elastic IP address.
   * - VpcIpv6: VPC IPv6 address.
   * 
   * @example
   * EIP
   */
  ipType?: string;
  /**
   * @remarks
   * The region ID of the Internet Shared Bandwidth instance. You can call the DescribeRegions operation to query region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      bandwidthPackageId: 'BandwidthPackageId',
      clientToken: 'ClientToken',
      ipInstanceIds: 'IpInstanceIds',
      ipType: 'IpType',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bandwidthPackageId: 'string',
      clientToken: 'string',
      ipInstanceIds: { 'type': 'array', 'itemType': 'string' },
      ipType: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ipInstanceIds)) {
      $dara.Model.validateArray(this.ipInstanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

