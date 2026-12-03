// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddAutoCcWhitelistRequest extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * > This parameter specifies the validity period of a blacklisted IP address. Whitelisted IP addresses are permanently valid by default. You do not need to specify this parameter.
   * 
   * @example
   * 0
   */
  expireTime?: number;
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance to which you want to add the whitelisted IP address.
   * 
   * > You can call the [DescribeInstanceIds](https://help.aliyun.com/document_detail/157459.html) operation to query the IDs of all Anti-DDoS Pro or Anti-DDoS Premium instances.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-mp91j1ao****
   */
  instanceId?: string;
  /**
   * @remarks
   * The configuration of the IP address to be added to the whitelist. The value is a string that represents a JSON array. Each element in the JSON array is a whitelist IP address struct that contains the following parameters:
   * 
   * - **src**: String | Required | The IP address to be added to the whitelist.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"src":"192.XX.XX.1"},{"src":"192.XX.XX.2"}]
   */
  whitelist?: string;
  static names(): { [key: string]: string } {
    return {
      expireTime: 'ExpireTime',
      instanceId: 'InstanceId',
      whitelist: 'Whitelist',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expireTime: 'number',
      instanceId: 'string',
      whitelist: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

