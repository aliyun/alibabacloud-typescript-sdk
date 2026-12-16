// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentModelsResponseBodyModelsReasoning extends $dara.Model {
  /**
   * @remarks
   * Specifies whether thinking can be disabled. Returned only when this capability is confirmed. A value of true allows using none to disable thinking, and a value of false indicates that thinking cannot be disabled. Absence of this field indicates that it is undeclared and cannot be inferred as false.
   * 
   * @example
   * true
   */
  canDisable?: boolean;
  /**
   * @remarks
   * Returned only when an authoritative default tier is declared, and the value must be one of the values in Efforts. Absence of this field does not mean that thinking is disabled.
   * 
   * @example
   * medium
   */
  defaultEffort?: string;
  /**
   * @remarks
   * Returns only the tiers actually supported by the current model. For models that are known to support thinking but can only toggle it on or off, this field can be omitted or return an empty array. none and default are control values, not depth tiers.
   * 
   * @example
   * ["low","medium","xhigh"]
   */
  efforts?: string[];
  /**
   * @remarks
   * A value of known indicates that the capability is confirmed. A value of unknown indicates that an authoritative declaration is currently missing. In this case, only Status is returned, and no inference is made about support or tiers.
   * 
   * This parameter is required.
   * 
   * @example
   * known
   */
  status?: string;
  /**
   * @remarks
   * Specifies whether thinking is supported. Returned when the status is known. A value of false indicates that thinking is confirmed to be unsupported. This field is not returned when the status is unknown.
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
   * The model display name.
   * 
   * This parameter is required.
   * 
   * @example
   * Qwen3.8 Max
   */
  displayName?: string;
  /**
   * @remarks
   * Returns the isDefaultFastModel Boolean value of the model in the current governance directory as is, without additionally inferring independent Fast models. This flag does not indicate that the model is exclusively for Fast use, nor does it indicate that it cannot be used for regular sessions.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  isDefaultFastModel?: boolean;
  /**
   * @remarks
   * The model identifier. You can directly specify a known valid model to create a session without calling this list first. The actual availability is subject to validation by the session API.
   * 
   * This parameter is required.
   * 
   * @example
   * qwen3.8-max
   */
  modelId?: string;
  /**
   * @remarks
   * Returned based on the current model, invocation protocol, and capability declaration. Unknown does not mean unsupported.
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
   * The recommended value for regular chat models available to the current caller and region. This is not the saved default model for the workspace, nor the current model for the session. This field is not returned when no regular models are available.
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
   * The authorized and enabled chat and Fast candidates on the current page.
   */
  models?: ListAgentModelsResponseBodyModels[];
  /**
   * @remarks
   * This field is omitted on the last page.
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

