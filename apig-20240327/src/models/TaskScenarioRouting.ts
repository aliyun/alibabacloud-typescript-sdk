// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TaskScenarioRoutingFallbackModel extends $dara.Model {
  /**
   * @remarks
   * The model name. This field is required when a target is specified. For Bring Your Own Key (BYOK), enter the model name in the service. For system targets, enter the systemModelName from the catalog.
   * 
   * @example
   * system/qwen-economy
   */
  modelName?: string;
  /**
   * @remarks
   * The provider. For system targets, set this parameter to aigw-system-default and specify the system alias in modelName. The alias is resolved to the actual execution model during publishing. Specify either this parameter or serviceId.
   * 
   * @example
   * aigw-system-default
   */
  provider?: string;
  /**
   * @remarks
   * The ID of the AI service to which the BYOK model belongs. Specify either this parameter or provider.
   * 
   * @example
   * svc-0123456789abcdef0123
   */
  serviceId?: string;
  static names(): { [key: string]: string } {
    return {
      modelName: 'modelName',
      provider: 'provider',
      serviceId: 'serviceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelName: 'string',
      provider: 'string',
      serviceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TaskScenarioRoutingScenariosTarget extends $dara.Model {
  /**
   * @remarks
   * The model name. This field is required when a target is specified. For Bring Your Own Key (BYOK), enter the model name in the service. For system targets, enter the systemModelName from the catalog.
   * 
   * @example
   * system/qwen-economy
   */
  modelName?: string;
  /**
   * @remarks
   * The provider. For system targets, set this parameter to aigw-system-default and specify the system alias in modelName. The alias is resolved to the actual execution model during publishing. Specify either this parameter or serviceId.
   * 
   * @example
   * aigw-system-default
   */
  provider?: string;
  /**
   * @remarks
   * The ID of the AI service to which the BYOK model belongs. Specify either this parameter or provider.
   * 
   * @example
   * svc-0123456789abcdef0123
   */
  serviceId?: string;
  static names(): { [key: string]: string } {
    return {
      modelName: 'modelName',
      provider: 'provider',
      serviceId: 'serviceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelName: 'string',
      provider: 'string',
      serviceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TaskScenarioRoutingScenarios extends $dara.Model {
  /**
   * @remarks
   * The category code. This field is required. The code must be 1 to 20 characters in length and cannot be the reserved value other.
   * 
   * @example
   * refund
   */
  code?: string;
  /**
   * @remarks
   * The category description. This field is required. The description must be 1 to 100 characters in length.
   * 
   * @example
   * Apply for a refund, return items, or check refund progress
   */
  description?: string;
  /**
   * @remarks
   * The target execution model bound to the custom category. This field is required.
   */
  target?: TaskScenarioRoutingScenariosTarget;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      description: 'description',
      target: 'target',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      description: 'string',
      target: TaskScenarioRoutingScenariosTarget,
    };
  }

  validate() {
    if(this.target && typeof (this.target as any).validate === 'function') {
      (this.target as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TaskScenarioRouting extends $dara.Model {
  /**
   * @remarks
   * The fallback model. This field is required when routing by task scenario. The system automatically binds it to the internal other option.
   */
  fallbackModel?: TaskScenarioRoutingFallbackModel;
  /**
   * @remarks
   * The custom categories for task scenario-based routing. Specify 1 to 10 categories.
   */
  scenarios?: TaskScenarioRoutingScenarios[];
  static names(): { [key: string]: string } {
    return {
      fallbackModel: 'fallbackModel',
      scenarios: 'scenarios',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fallbackModel: TaskScenarioRoutingFallbackModel,
      scenarios: { 'type': 'array', 'itemType': TaskScenarioRoutingScenarios },
    };
  }

  validate() {
    if(this.fallbackModel && typeof (this.fallbackModel as any).validate === 'function') {
      (this.fallbackModel as any).validate();
    }
    if(Array.isArray(this.scenarios)) {
      $dara.Model.validateArray(this.scenarios);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

