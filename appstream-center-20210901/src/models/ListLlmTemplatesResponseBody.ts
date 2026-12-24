// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLlmTemplatesResponseBodyDataCreditMultiplier extends $dara.Model {
  /**
   * @remarks
   * The upper limit of the multiplier. If this field is empty, there is no upper limit. For example, if Min is 1 and Max is empty, it is displayed as starting from 1x.
   * 
   * @example
   * 3
   */
  max?: number;
  /**
   * @remarks
   * The lower limit of the multiplier. When this value is equal to the maximum multiplier, it is a fixed multiplier. For example, if Min and Max are both 2, it is displayed as 2x.
   * 
   * @example
   * 2
   */
  min?: number;
  static names(): { [key: string]: string } {
    return {
      max: 'Max',
      min: 'Min',
    };
  }

  static types(): { [key: string]: any } {
    return {
      max: 'number',
      min: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLlmTemplatesResponseBodyDataInferenceMetadata extends $dara.Model {
  /**
   * @remarks
   * The list of request modalities, such as Text, Image, and Audio.
   */
  requestModality?: string[];
  /**
   * @remarks
   * The list of response modalities, such as Text, Image, and Audio.
   */
  responseModality?: string[];
  static names(): { [key: string]: string } {
    return {
      requestModality: 'RequestModality',
      responseModality: 'ResponseModality',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestModality: { 'type': 'array', 'itemType': 'string' },
      responseModality: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.requestModality)) {
      $dara.Model.validateArray(this.requestModality);
    }
    if(Array.isArray(this.responseModality)) {
      $dara.Model.validateArray(this.responseModality);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLlmTemplatesResponseBodyDataPricesPrices extends $dara.Model {
  /**
   * @remarks
   * The price in string format, such as 0.2.
   * 
   * @example
   * 20
   */
  price?: string;
  /**
   * @remarks
   * The name of the price, such as input, output, or image generation.
   * 
   * @example
   * Input
   */
  priceName?: string;
  /**
   * @remarks
   * The price unit, such as per image or per 1,000 tokens.
   * 
   * @example
   * per million tokens
   */
  priceUnit?: string;
  static names(): { [key: string]: string } {
    return {
      price: 'Price',
      priceName: 'PriceName',
      priceUnit: 'PriceUnit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      price: 'string',
      priceName: 'string',
      priceUnit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLlmTemplatesResponseBodyDataPrices extends $dara.Model {
  /**
   * @remarks
   * The list of prices within the range.
   */
  prices?: ListLlmTemplatesResponseBodyDataPricesPrices[];
  /**
   * @remarks
   * The name of the range, such as Default or 0-1M tokens.
   * 
   * @example
   * Default
   */
  rangeName?: string;
  static names(): { [key: string]: string } {
    return {
      prices: 'Prices',
      rangeName: 'RangeName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      prices: { 'type': 'array', 'itemType': ListLlmTemplatesResponseBodyDataPricesPrices },
      rangeName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.prices)) {
      $dara.Model.validateArray(this.prices);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLlmTemplatesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * When querying by model group, only wuying-plan returns capability codes consistent with the model catalog. An empty array is returned if no matching capabilities are found, and the field is omitted if no model pool data is matched.
   */
  capabilities?: string[];
  /**
   * @remarks
   * The model configuration JSON object.
   * 
   * @example
   * {
   * 	"id": "qwen3.6-plus",
   * 	"cost": {
   * 		"input": 0,
   * 		"output": 0,
   * 		"cacheRead": 0,
   * 		"cacheWrite": 0
   * 	},
   * 	"name": "Qwen3.6-Plus",
   * 	"input": ["image", "text"],
   * 	"compat": {
   * 		"supportsUsageInStreaming": true
   * 	},
   * 	"maxTokens": 65536,
   * 	"reasoning": false,
   * 	"contextWindow": 1000000
   * }
   */
  config?: string;
  /**
   * @remarks
   * The credit consumption multiplier. If this field is empty, the model does not participate in credit billing.
   */
  creditMultiplier?: ListLlmTemplatesResponseBodyDataCreditMultiplier;
  /**
   * @remarks
   * The template description.
   * 
   * @example
   * Qwen Plus series models
   */
  description?: string;
  /**
   * @remarks
   * The list of model features, such as function-calling, web-search, and structured-outputs.
   */
  features?: string[];
  /**
   * @remarks
   * The inference metadata, including request and response modalities.
   */
  inferenceMetadata?: ListLlmTemplatesResponseBodyDataInferenceMetadata;
  /**
   * @remarks
   * Specifies whether the model is the default model in the associated model group.
   * 
   * @example
   * true
   */
  isDefaultModel?: boolean;
  /**
   * @remarks
   * The model code.
   * 
   * @example
   * qwen3.6-plus
   */
  llmCode?: string;
  /**
   * @remarks
   * The model template ID.
   * 
   * @example
   * llmt-xxxx
   */
  llmTemplateId?: string;
  /**
   * @remarks
   * The model information, such as the context window size and the maximum number of input/output tokens.
   * 
   * @example
   * {"contextWindow":1000000,"maxInputTokens":1048576,"maxOutputTokens":1048576,"maxReasoningTokens":1048576,"reasoningMaxInputTokens":1048576,"reasoningMaxOutputTokens":1048576}
   */
  modelInfo?: { [key: string]: any };
  /**
   * @remarks
   * The template name.
   * 
   * @example
   * Qwen3.6-Plus
   */
  name?: string;
  /**
   * @remarks
   * The list of pricing information.
   */
  prices?: ListLlmTemplatesResponseBodyDataPrices[];
  /**
   * @remarks
   * The ID of the parent model provider template.
   * 
   * @example
   * mpt-xxxx
   */
  providerTemplateId?: string;
  /**
   * @remarks
   * The time when the model was published. The time follows the ISO 8601 standard, such as 2026-03-04T06:25:17.000+00:00.
   * 
   * @example
   * 2026-03-04T06:25:17.000+00:00
   */
  publishedTime?: string;
  /**
   * @remarks
   * The authorization scope of the associated model group. This field is returned only when SmartModel is set to true. Valid values: ALL_USER (all users), USER_MIXED (specified users and user groups), and RESOURCE_MIXED (specified resources).
   * 
   * @example
   * ALL_USER
   */
  refScope?: string;
  /**
   * @remarks
   * The number of route policies configured for the model tier. This field is returned only when SmartModel is set to true. If no policies are configured for the tier, 0 is returned.
   * 
   * @example
   * 1
   */
  routePolicyCount?: number;
  /**
   * @remarks
   * The listing status of the model in the associated provider directory when you query common groups by ModelTemplateId. Enabled indicates that the model is listed. Disabled indicates that the model is explicitly delisted. This field is omitted when no authoritative basis is available.
   * 
   * @example
   * Enabled
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      capabilities: 'Capabilities',
      config: 'Config',
      creditMultiplier: 'CreditMultiplier',
      description: 'Description',
      features: 'Features',
      inferenceMetadata: 'InferenceMetadata',
      isDefaultModel: 'IsDefaultModel',
      llmCode: 'LlmCode',
      llmTemplateId: 'LlmTemplateId',
      modelInfo: 'ModelInfo',
      name: 'Name',
      prices: 'Prices',
      providerTemplateId: 'ProviderTemplateId',
      publishedTime: 'PublishedTime',
      refScope: 'RefScope',
      routePolicyCount: 'RoutePolicyCount',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capabilities: { 'type': 'array', 'itemType': 'string' },
      config: 'string',
      creditMultiplier: ListLlmTemplatesResponseBodyDataCreditMultiplier,
      description: 'string',
      features: { 'type': 'array', 'itemType': 'string' },
      inferenceMetadata: ListLlmTemplatesResponseBodyDataInferenceMetadata,
      isDefaultModel: 'boolean',
      llmCode: 'string',
      llmTemplateId: 'string',
      modelInfo: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      name: 'string',
      prices: { 'type': 'array', 'itemType': ListLlmTemplatesResponseBodyDataPrices },
      providerTemplateId: 'string',
      publishedTime: 'string',
      refScope: 'string',
      routePolicyCount: 'number',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.capabilities)) {
      $dara.Model.validateArray(this.capabilities);
    }
    if(this.creditMultiplier && typeof (this.creditMultiplier as any).validate === 'function') {
      (this.creditMultiplier as any).validate();
    }
    if(Array.isArray(this.features)) {
      $dara.Model.validateArray(this.features);
    }
    if(this.inferenceMetadata && typeof (this.inferenceMetadata as any).validate === 'function') {
      (this.inferenceMetadata as any).validate();
    }
    if(this.modelInfo) {
      $dara.Model.validateMap(this.modelInfo);
    }
    if(Array.isArray(this.prices)) {
      $dara.Model.validateArray(this.prices);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLlmTemplatesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of returned data objects.
   */
  data?: ListLlmTemplatesResponseBodyData[];
  /**
   * @remarks
   * The current page number of the query results.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of query results per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of query results.
   * 
   * @example
   * 20
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListLlmTemplatesResponseBodyData },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

