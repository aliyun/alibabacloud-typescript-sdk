// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigNetworkRegionBlockRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration of the location blacklist, expressed as a JSON string with the following structure:
   * - **RegionBlockSwitch**: String type. Required. The switch status of the location blacklist. Valid values:
   *     - **on**: enabled
   *     - **off**: disabled
   * - **Countries**: Array type. Optional. The list of international region codes to block.
   *     > For more information about international region codes, see [Parameters for China and international regions](https://help.aliyun.com/document_detail/167926.html).
   * 
   * 
   * - **Provinces**: Array type. Optional. The list of China region codes to block.
   * 
   *     > For more information about China region codes, see [Parameters for China and international regions](https://help.aliyun.com/document_detail/167926.html).
   * 
   *     For example, `[11,12]` indicates Beijing and Tianjin.
   * 
   * This parameter is required.
   * 
   * @example
   * {"RegionBlockSwitch":"on","Countries":[],"Provinces":[11,12,13,14,15,21,22,23,31,32,33,34,35,36,37,41,42,43,44,45,46,50,51,52,53,54,61,62,63,64,65,71,81,82]}
   */
  config?: string;
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * > You can call [DescribeInstanceIds](https://help.aliyun.com/document_detail/157459.html) to query the IDs of all Anti-DDoS Pro or Anti-DDoS Premium instances.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-mp91j1ao****
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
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

