// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ModelParameters } from "./ModelParameters";
import { PromptTemplateItem } from "./PromptTemplateItem";


export class ExperimentConfig extends $dara.Model {
  /**
   * @remarks
   * The ID of the endpoint connector. This parameter is required when the mode is set to user or agent.
   * 
   * @example
   * otv-odezh-1x1h75w7330v19783f2n4ootvro96751
   */
  endpointConnectorId?: string;
  /**
   * @remarks
   * The experiment label (A/B/C/D/E).
   * 
   * @example
   * A
   */
  label?: string;
  /**
   * @remarks
   * The model name. Set this parameter to agent for agent scenarios.
   * 
   * @example
   * qwen-max
   */
  modelName?: string;
  /**
   * @remarks
   * The model parameters.
   */
  modelParameters?: ModelParameters;
  /**
   * @remarks
   * The model provider. Valid values: dashscope (default), user, and agent.
   * 
   * @example
   * dashscope
   */
  modelProvider?: string;
  /**
   * @remarks
   * The experiment name.
   * 
   * @example
   * baseline
   */
  name?: string;
  /**
   * @remarks
   * The prompt message template. This template supports the {{variable name}} placeholder.
   * 
   * @example
   * [{"role":"user","content":"Please answer: {{question}}"}]
   */
  promptTemplate?: PromptTemplateItem[];
  /**
   * @remarks
   * The request body template for the agent. This parameter is required in agent mode and supports the {{variable name}} placeholder.
   * 
   * @example
   * {"input":"{{question}}"}
   */
  requestBodyTemplate?: string;
  /**
   * @remarks
   * The request header template for the agent. This parameter is optional in agent mode and supports the {{variable name}} placeholder.
   * 
   * @example
   * {"Content-Type: application/json" }
   */
  requestHeaderTemplate?: string;
  /**
   * @remarks
   * The request method for the agent. Valid values: POST (default) and GET.
   * 
   * @example
   * POST
   */
  requestMethod?: string;
  static names(): { [key: string]: string } {
    return {
      endpointConnectorId: 'endpointConnectorId',
      label: 'label',
      modelName: 'modelName',
      modelParameters: 'modelParameters',
      modelProvider: 'modelProvider',
      name: 'name',
      promptTemplate: 'promptTemplate',
      requestBodyTemplate: 'requestBodyTemplate',
      requestHeaderTemplate: 'requestHeaderTemplate',
      requestMethod: 'requestMethod',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpointConnectorId: 'string',
      label: 'string',
      modelName: 'string',
      modelParameters: ModelParameters,
      modelProvider: 'string',
      name: 'string',
      promptTemplate: { 'type': 'array', 'itemType': PromptTemplateItem },
      requestBodyTemplate: 'string',
      requestHeaderTemplate: 'string',
      requestMethod: 'string',
    };
  }

  validate() {
    if(this.modelParameters && typeof (this.modelParameters as any).validate === 'function') {
      (this.modelParameters as any).validate();
    }
    if(Array.isArray(this.promptTemplate)) {
      $dara.Model.validateArray(this.promptTemplate);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

