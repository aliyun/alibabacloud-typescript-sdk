// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeZoneDnsGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can generate the parameter value from your client to ensure that the value is unique across different requests. The ClientToken parameter only supports ASCII characters and cannot exceed 64 characters in length. For more information, see How to ensure idempotence.
   * 
   * @example
   * 85456erer657cfgfg3437
   */
  clientToken?: string;
  /**
   * @remarks
   * The built-in authoritative location zone. Valid values:
   * - NORMAL_ZONE: Normal zone.
   * - FAST_ZONE: Accelerated zone.
   * > <props="china">Starting April 30, 2025 (UTC+8), when users who newly activate Alibaba Cloud DNS PrivateZone create a zone, the zone is set to an accelerated zone by default.
   * 
   * This parameter is required.
   * 
   * @example
   * NORMAL_ZONE
   */
  dnsGroup?: string;
  /**
   * @remarks
   * The global ID of the zone.
   * 
   * This parameter is required.
   * 
   * @example
   * e0cff188756b1d4579b25e54b66cb830
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dnsGroup: 'DnsGroup',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dnsGroup: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

