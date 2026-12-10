// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAvailableModelsRequest extends $dara.Model {
  /**
   * @remarks
   * The deployment form used for filtering. Valid values: shared and dedicated. This parameter is independent of the ModelType asset type.
   * 
   * @example
   * dedicated
   */
  deployForm?: string;
  /**
   * @remarks
   * The Kubernetes cluster type, such as aideploy.
   * 
   * @example
   * aideploy
   */
  kubeType?: string;
  /**
   * @remarks
   * The model name for exact matching. For custom models, you can also query by the registered asset name CustomModelName.
   * 
   * @example
   * my-qwen3
   */
  modelName?: string;
  /**
   * @remarks
   * The model type. Valid values: custom and public. If this parameter is not specified, all models are returned.
   * 
   * @example
   * custom
   */
  modelType?: string;
  /**
   * @remarks
   * Specifies whether to query only the pricing catalog. If this parameter is set to true, ModelName must be specified, and ModelType must be set to public or custom. If this parameter is explicitly set to false, the value is passed through as is. If this parameter is omitted, no default value is injected.
   * 
   * @example
   * true
   */
  pricingOnly?: boolean;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The model fine-tuning architecture. If this parameter is omitted, the platform uses the default value.
   * 
   * @example
   * swift
   */
  tuneArch?: string;
  static names(): { [key: string]: string } {
    return {
      deployForm: 'DeployForm',
      kubeType: 'KubeType',
      modelName: 'ModelName',
      modelType: 'ModelType',
      pricingOnly: 'PricingOnly',
      regionId: 'RegionId',
      tuneArch: 'TuneArch',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deployForm: 'string',
      kubeType: 'string',
      modelName: 'string',
      modelType: 'string',
      pricingOnly: 'boolean',
      regionId: 'string',
      tuneArch: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

