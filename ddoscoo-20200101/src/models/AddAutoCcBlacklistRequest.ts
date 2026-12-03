// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddAutoCcBlacklistRequest extends $dara.Model {
  /**
   * @remarks
   * The details of the IP addresses to be added to the blacklist. The value is a JSON string in the following format:
   * - **src**: String. Required. The IP address to be added to the blacklist.
   * > You can manually add up to 2,000 IP addresses to the blacklist. Separate multiple IP addresses with spaces or line breaks.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"src":"198.51.XX.XX"},{"src":"198.52.XX.XX"}]
   */
  blacklist?: string;
  /**
   * @remarks
   * The expiration time of the blacklist. You can specify a custom value. Valid values: **300** to **604800**. Unit: seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 300
   */
  expireTime?: number;
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * > You can call the **DescribeInstanceIds** operation to query the IDs of all Anti-DDoS Pro or Anti-DDoS Premium instances.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-mp91j1ao****
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      blacklist: 'Blacklist',
      expireTime: 'ExpireTime',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blacklist: 'string',
      expireTime: 'number',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

