// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetConsumerAccessOverviewRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the target AI gateway. Quotas and resources are isolated by instance.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-123456
   */
  gatewayId?: string;
  /**
   * @remarks
   * Specifies whether to query the model concurrency limits. Default value: false. When set to true, modelConcurrencyLimits is returned for dedicated instances.
   * 
   * @example
   * true
   */
  includeModelConcurrency?: boolean;
  /**
   * @remarks
   * Specifies whether to also query the model RPM limits. Default value: false. If set to true, modelRpmLimits is returned for dedicated instances.
   * 
   * @example
   * true
   */
  includeModelRpm?: boolean;
  /**
   * @remarks
   * Specifies whether to also query the model TPM limits. Default value: false. If set to true, modelTpmLimits is returned for dedicated instances.
   * 
   * @example
   * true
   */
  includeModelTpm?: boolean;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'gatewayId',
      includeModelConcurrency: 'includeModelConcurrency',
      includeModelRpm: 'includeModelRpm',
      includeModelTpm: 'includeModelTpm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      includeModelConcurrency: 'boolean',
      includeModelRpm: 'boolean',
      includeModelTpm: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

