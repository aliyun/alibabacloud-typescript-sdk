// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentModelsResponseBodyModelsReasoning extends $dara.Model {
  /**
   * @remarks
   * This field is returned only when the capability is confirmed. A value of `true` means you can use `none` to disable reasoning. A value of `false` means reasoning cannot be disabled. If the field is omitted, the capability is undeclared.
   * 
   * @example
   * true
   */
  canDisable?: boolean;
  /**
   * @remarks
   * The default reasoning effort level. This field is returned only when an authoritative declaration specifies a default level, and its value is one of the entries in `Efforts`. If the field is omitted, you cannot infer whether reasoning is disabled.
   * 
   * @example
   * medium
   */
  defaultEffort?: string;
  /**
   * @remarks
   * The reasoning effort levels supported by the current model. For models that support reasoning only as an on or off setting, the field may be omitted or returned as an empty array. The control values `none` and `default` are excluded from the effort levels.
   * 
   * @example
   * ["low","medium","xhigh"]
   */
  efforts?: string[];
  /**
   * @remarks
   * The capability confirmation status. A value of `known` means the capability is confirmed. A value of `unknown` means no authoritative declaration is available. In that case, the response returns only `Status` for the reasoning capability, leaving support and effort levels undetermined.
   * 
   * This parameter is required.
   * 
   * @example
   * known
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the model supports reasoning. This field is returned when `Status` is `known`. A value of `false` means the model is confirmed to lack reasoning support. The field is omitted when `Status` is `unknown`.
   * 
   * @example
   * true
   */
  supported?: boolean;
  static names(): { [key: string]: string } {
    return {
      canDisable: 'CanDisable',
      defaultEffort: 'DefaultEffort',
      efforts: 'Efforts',
      status: 'Status',
      supported: 'Supported',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canDisable: 'boolean',
      defaultEffort: 'string',
      efforts: { 'type': 'array', 'itemType': 'string' },
      status: 'string',
      supported: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.efforts)) {
      $dara.Model.validateArray(this.efforts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgentModelsResponseBodyModels extends $dara.Model {
  /**
   * @remarks
   * The display name of the model.
   * 
   * This parameter is required.
   * 
   * @example
   * Qwen3.8 Max
   */
  displayName?: string;
  /**
   * @remarks
   * The model\"s `isDefaultFastModel` Boolean value, taken directly from the current governance directory. The API does not infer a separate Fast model. This flag alone does not determine whether the model can be used in regular sessions.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  isDefaultFastModel?: boolean;
  /**
   * @remarks
   * The model identifier. You can specify a known valid model when creating a session without calling this operation first. The session API validates whether the model is available for use.
   * 
   * This parameter is required.
   * 
   * @example
   * qwen3.8-max
   */
  modelId?: string;
  /**
   * @remarks
   * Reasoning capabilities for the current model, invocation protocol, and declared capabilities. When support is unknown, whether the model supports reasoning is unconfirmed.
   * 
   * This parameter is required.
   */
  reasoning?: ListAgentModelsResponseBodyModelsReasoning;
  static names(): { [key: string]: string } {
    return {
      displayName: 'DisplayName',
      isDefaultFastModel: 'IsDefaultFastModel',
      modelId: 'ModelId',
      reasoning: 'Reasoning',
    };
  }

  static types(): { [key: string]: any } {
    return {
      displayName: 'string',
      isDefaultFastModel: 'boolean',
      modelId: 'string',
      reasoning: ListAgentModelsResponseBodyModelsReasoning,
    };
  }

  validate() {
    if(this.reasoning && typeof (this.reasoning as any).validate === 'function') {
      (this.reasoning as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgentModelsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The recommended regular chat model available to the current caller in the current region. This recommendation is independent of the workspace\"s saved default model and the session\"s current model. The field is omitted if no regular chat model is available.
   * 
   * @example
   * qwen3.8-max
   */
  defaultModelId?: string;
  /**
   * @remarks
   * The actual maximum page size.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The chat and Fast candidate models on this page that are enabled and authorized for use.
   */
  models?: ListAgentModelsResponseBodyModels[];
  /**
   * @remarks
   * The token for the next page. This field is omitted on the last page.
   * 
   * @example
   * cXdlbjMuOC1tYXg
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 01A0B455-286E-5169-8EEF-D81513AB28ED
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      defaultModelId: 'DefaultModelId',
      maxResults: 'MaxResults',
      models: 'Models',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultModelId: 'string',
      maxResults: 'number',
      models: { 'type': 'array', 'itemType': ListAgentModelsResponseBodyModels },
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.models)) {
      $dara.Model.validateArray(this.models);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

