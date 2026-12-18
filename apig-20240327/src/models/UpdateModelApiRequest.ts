// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ModelSelection } from "./ModelSelection";
import { ModelSelectionDelta } from "./ModelSelectionDelta";
import { ModelApiPolicyConfig } from "./ModelApiPolicyConfig";


export class UpdateModelApiRequest extends $dara.Model {
  /**
   * @remarks
   * The access prefix of the API. The default value is / when created. If this parameter is omitted during an update, the original value is retained.
   * 
   * @example
   * /beta
   */
  basePath?: string;
  /**
   * @remarks
   * The description of the model API. If this parameter is omitted during an update, the original value is retained.
   * 
   * @example
   * Model API for business integration
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to enable the direct supply fallback. If this parameter is omitted during an update, the original value is retained. An explicit value of false disables the feature.
   * 
   * **if can be null:**
   * false
   */
  directSupplyFallbackEnabled?: boolean;
  /**
   * @remarks
   * The IDs of the selected custom or instance default domain names. This parameter must be explicitly non-empty when created. If this parameter is omitted during an update, the original value is retained. When submitted, the entire list is replaced and cannot be empty.
   * 
   * **if can be null:**
   * false
   */
  domainIds?: string[];
  /**
   * @remarks
   * Specifies whether to enable consumer API key authentication. If this parameter is omitted during an update, the original value is retained. The type is fixed to Apikey or Custom.
   */
  enableAuth?: boolean;
  /**
   * @remarks
   * The timeout period for waiting for the backend to return the first byte.
   * 
   * @example
   * 30000
   */
  firstByteTimeout?: number;
  /**
   * @remarks
   * The model selection. This parameter is required when created. If this parameter is omitted during an update, the original value is retained. When submitted, the entire list is replaced.
   * 
   * **if can be null:**
   * false
   */
  modelSelection?: ModelSelection;
  /**
   * @remarks
   * The model selection delta. This parameter is supported only by the new version of ModelAPI in minimalist mode. It merges the incremental operations of models and model groups in the current request into the current open scope. This parameter is mutually exclusive with modelSelection and cannot be null or an empty delta. The standard update and release process is followed.
   * 
   * **if can be null:**
   * false
   */
  modelSelectionDelta?: ModelSelectionDelta;
  /**
   * @remarks
   * The name of the model API. If this parameter is omitted or set to null, the original value is retained. When submitted, the value must not be empty after leading and trailing whitespaces are trimmed, must be up to 128 UTF-8 bytes in length, and cannot contain at signs (@) or forward slashes (/). Changing the name does not change the API ID or access prefix.
   * 
   * @example
   * beta-model-api
   */
  name?: string;
  /**
   * @remarks
   * The policy configurations, which apply only to AI request logs and AI security protection. If this parameter is omitted during an update, the original value is retained. When submitted, the two types of inline policies are entirely replaced. An empty array clears both types. Independent token quotas are not affected.
   * 
   * **if can be null:**
   * false
   */
  policyConfigs?: ModelApiPolicyConfig[];
  static names(): { [key: string]: string } {
    return {
      basePath: 'basePath',
      description: 'description',
      directSupplyFallbackEnabled: 'directSupplyFallbackEnabled',
      domainIds: 'domainIds',
      enableAuth: 'enableAuth',
      firstByteTimeout: 'firstByteTimeout',
      modelSelection: 'modelSelection',
      modelSelectionDelta: 'modelSelectionDelta',
      name: 'name',
      policyConfigs: 'policyConfigs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      basePath: 'string',
      description: 'string',
      directSupplyFallbackEnabled: 'boolean',
      domainIds: { 'type': 'array', 'itemType': 'string' },
      enableAuth: 'boolean',
      firstByteTimeout: 'number',
      modelSelection: ModelSelection,
      modelSelectionDelta: ModelSelectionDelta,
      name: 'string',
      policyConfigs: { 'type': 'array', 'itemType': ModelApiPolicyConfig },
    };
  }

  validate() {
    if(Array.isArray(this.domainIds)) {
      $dara.Model.validateArray(this.domainIds);
    }
    if(this.modelSelection && typeof (this.modelSelection as any).validate === 'function') {
      (this.modelSelection as any).validate();
    }
    if(this.modelSelectionDelta && typeof (this.modelSelectionDelta as any).validate === 'function') {
      (this.modelSelectionDelta as any).validate();
    }
    if(Array.isArray(this.policyConfigs)) {
      $dara.Model.validateArray(this.policyConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

