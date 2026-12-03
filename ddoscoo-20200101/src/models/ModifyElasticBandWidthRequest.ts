// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyElasticBandWidthRequest extends $dara.Model {
  /**
   * @remarks
   * The burstable protection bandwidth that you want to set. Unit: Gbps.
   * > You can call [DescribeElasticBandwidthSpec](https://help.aliyun.com/document_detail/91502.html) to query the available burstable protection bandwidth specifications.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
   */
  elasticBandwidth?: number;
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * > The instance must be in a normal state. You can call [DescribeInstanceIds](https://help.aliyun.com/document_detail/157459.html) to query the IDs of all Anti-DDoS Pro or Anti-DDoS Premium instances.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-mp91j1ao****
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      elasticBandwidth: 'ElasticBandwidth',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      elasticBandwidth: 'number',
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

