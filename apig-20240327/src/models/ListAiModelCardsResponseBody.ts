// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAiModelCardsResponseBodyDataItemsAvailablePaths extends $dara.Model {
  /**
   * @remarks
   * The model call path, up to 2,048 characters in length.
   * 
   * @example
   * /v1/chat/completions
   */
  path?: string;
  /**
   * @remarks
   * The protocol type for the path, up to 64 characters in length.
   * 
   * @example
   * OpenAICompatible
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      path: 'path',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      path: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAiModelCardsResponseBodyDataItemsCredit extends $dara.Model {
  /**
   * @remarks
   * The cache hit token cost. The unit is credits per million tokens.
   * 
   * @example
   * 0.5
   */
  cacheCost?: number;
  /**
   * @remarks
   * The input token cost. The unit is credits per million tokens.
   * 
   * @example
   * 1.5
   */
  inputCost?: number;
  /**
   * @remarks
   * The output token cost. The unit is credits per million tokens.
   * 
   * @example
   * 3
   */
  outputCost?: number;
  /**
   * @remarks
   * The billing type. Only the value fixed is supported.
   * 
   * @example
   * fixed
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      cacheCost: 'cacheCost',
      inputCost: 'inputCost',
      outputCost: 'outputCost',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cacheCost: 'number',
      inputCost: 'number',
      outputCost: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAiModelCardsResponseBodyDataItemsMediaPricing extends $dara.Model {
  /**
   * @remarks
   * Divides the extracted usage by the corresponding divisor to obtain the billable quantity used to calculate credits. Default value: 1.
   */
  divisors?: { [key: string]: number };
  /**
   * @remarks
   * The model type corresponding to the template. Valid values: image, video, audio, and text.
   * 
   * @example
   * image
   */
  kind?: string;
  /**
   * @remarks
   * The display names of the metrics.
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The metering metrics. The key is the metric name used when configuring usageWeights, and the value is the usage field path or extraction method.
   * 
   * @example
   * {"output_images":"image_count"}
   */
  metrics?: { [key: string]: string };
  /**
   * @remarks
   * The invocation mode. sync indicates synchronous invocation, async indicates asynchronous invocation, and both indicates that the template supports both modes. The actual available modes depend on the published endpoints.
   * 
   * @example
   * sync
   */
  mode?: string;
  /**
   * @remarks
   * The template description.
   * 
   * @example
   * Billed based on the number of generated images
   */
  note?: string;
  /**
   * @remarks
   * The source descriptions of the usage or tiers.
   * 
   * @example
   * {"output_images":"usage.image_count"}
   */
  sources?: { [key: string]: string };
  /**
   * @remarks
   * The pricing tiers. If tiers exist, metric name:tier is used as the unit price key, and the original case is retained. If no tiers exist, only the metric name is used.
   */
  tiers?: string[];
  /**
   * @remarks
   * The pricing units of the metrics.
   */
  units?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      divisors: 'divisors',
      kind: 'kind',
      labels: 'labels',
      metrics: 'metrics',
      mode: 'mode',
      note: 'note',
      sources: 'sources',
      tiers: 'tiers',
      units: 'units',
    };
  }

  static types(): { [key: string]: any } {
    return {
      divisors: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
      kind: 'string',
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      metrics: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      mode: 'string',
      note: 'string',
      sources: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      tiers: { 'type': 'array', 'itemType': 'string' },
      units: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.divisors) {
      $dara.Model.validateMap(this.divisors);
    }
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    if(this.metrics) {
      $dara.Model.validateMap(this.metrics);
    }
    if(this.sources) {
      $dara.Model.validateMap(this.sources);
    }
    if(Array.isArray(this.tiers)) {
      $dara.Model.validateArray(this.tiers);
    }
    if(this.units) {
      $dara.Model.validateMap(this.units);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAiModelCardsResponseBodyDataItemsMetaMediaMetering extends $dara.Model {
  /**
   * @remarks
   * The display name of each metering metric. The key is consistent with the metric name in dimensions.
   * 
   * @example
   * {"pages":"页数"}
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The JSON object that retains the original field names and nested structure of the rules. The strategy field specifies the reservation method. The dimensions field defines the actual usage actual and the on-demand estimated usage estimate by metric. For fixed reservation, fixed_micros is used. The unit is one millionth of a credit.
   * 
   * @example
   * {"strategy":"fixed","fixed_micros":1000000,"dimensions":{"pages":{"actual":{"op":"count","path":"output.pages"}}}}
   */
  program?: { [key: string]: any };
  /**
   * @remarks
   * The custom pricing tiers. This parameter is omitted if no tiers are configured.
   */
  tiers?: string[];
  /**
   * @remarks
   * The pricing unit of each metering metric. The key is consistent with the metric name in dimensions.
   * 
   * @example
   * {"pages":"页"}
   */
  units?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      labels: 'labels',
      program: 'program',
      tiers: 'tiers',
      units: 'units',
    };
  }

  static types(): { [key: string]: any } {
    return {
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      program: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      tiers: { 'type': 'array', 'itemType': 'string' },
      units: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    if(this.program) {
      $dara.Model.validateMap(this.program);
    }
    if(Array.isArray(this.tiers)) {
      $dara.Model.validateArray(this.tiers);
    }
    if(this.units) {
      $dara.Model.validateMap(this.units);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAiModelCardsResponseBodyDataItemsMeta extends $dara.Model {
  /**
   * @remarks
   * The maximum number of input tokens supported by the model. The value is greater than or equal to 0.
   * 
   * @example
   * 131072
   */
  maxInputTokens?: number;
  /**
   * @remarks
   * The maximum number of output tokens supported by the model. The value is greater than or equal to 0.
   * 
   * @example
   * 8192
   */
  maxOutputTokens?: number;
  /**
   * @remarks
   * The maximum total number of context tokens supported by the model. The value is greater than or equal to 0.
   * 
   * @example
   * 131072
   */
  maxTokens?: number;
  /**
   * @remarks
   * The custom metering rules for out-of-catalog models. You must configure both mediaTemplate and usageWeights.
   */
  mediaMetering?: ListAiModelCardsResponseBodyDataItemsMetaMediaMetering;
  /**
   * @remarks
   * The standard model name of the same provider reused for out-of-catalog models. Use this parameter together with usageWeights. Omit this parameter for standard models.
   * 
   * @example
   * wan2.7-image-pro
   */
  mediaTemplate?: string;
  /**
   * @remarks
   * The list of input modalities supported by the model. The list can contain up to 16 items, and each item cannot be empty.
   */
  supportedInputModalities?: string[];
  /**
   * @remarks
   * The list of output modalities supported by the model. The list can contain up to 16 items, and each item cannot be empty.
   */
  supportedOutputModalities?: string[];
  /**
   * @remarks
   * The itemized unit prices. The key is the metric name or metric name:tier, and the value is an integer from 0 to 1,000,000,000,000. The unit is one millionth of a credit.
   * 
   * @example
   * {"output_images":500000}
   */
  usageWeights?: { [key: string]: number };
  static names(): { [key: string]: string } {
    return {
      maxInputTokens: 'maxInputTokens',
      maxOutputTokens: 'maxOutputTokens',
      maxTokens: 'maxTokens',
      mediaMetering: 'mediaMetering',
      mediaTemplate: 'mediaTemplate',
      supportedInputModalities: 'supportedInputModalities',
      supportedOutputModalities: 'supportedOutputModalities',
      usageWeights: 'usageWeights',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxInputTokens: 'number',
      maxOutputTokens: 'number',
      maxTokens: 'number',
      mediaMetering: ListAiModelCardsResponseBodyDataItemsMetaMediaMetering,
      mediaTemplate: 'string',
      supportedInputModalities: { 'type': 'array', 'itemType': 'string' },
      supportedOutputModalities: { 'type': 'array', 'itemType': 'string' },
      usageWeights: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
    };
  }

  validate() {
    if(this.mediaMetering && typeof (this.mediaMetering as any).validate === 'function') {
      (this.mediaMetering as any).validate();
    }
    if(Array.isArray(this.supportedInputModalities)) {
      $dara.Model.validateArray(this.supportedInputModalities);
    }
    if(Array.isArray(this.supportedOutputModalities)) {
      $dara.Model.validateArray(this.supportedOutputModalities);
    }
    if(this.usageWeights) {
      $dara.Model.validateMap(this.usageWeights);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAiModelCardsResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The list of call paths supported by the model. Each item includes both a path and a type.
   */
  availablePaths?: ListAiModelCardsResponseBodyDataItemsAvailablePaths[];
  /**
   * @remarks
   * The credit billing information of the model. The billing unit is credits per million tokens.
   */
  credit?: ListAiModelCardsResponseBodyDataItemsCredit;
  /**
   * @remarks
   * The model capability switches. The key is the name of a model capability supported by the API gateway, and the value is a Boolean value.
   * 
   * @example
   * {"functionCalling":true,"toolChoice":true}
   */
  features?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the AI gateway instance to which the model card belongs.
   * 
   * @example
   * gw-8c13d2b4f8a1
   */
  gatewayId?: string;
  /**
   * @remarks
   * The read-only pricing template. This parameter is omitted if no matching metering template is found.
   */
  mediaPricing?: ListAiModelCardsResponseBodyDataItemsMediaPricing;
  /**
   * @remarks
   * The token limits and the input and output modality information of the model.
   */
  meta?: ListAiModelCardsResponseBodyDataItemsMeta;
  /**
   * @remarks
   * The model card ID generated by the system. The ID starts with mc-.
   * 
   * @example
   * mc-8c13d2b4f8a1
   */
  modelCardId?: string;
  /**
   * @remarks
   * The model name.
   * 
   * @example
   * qwen-plus
   */
  modelName?: string;
  /**
   * @remarks
   * The identifier of the model provider.
   * 
   * @example
   * qwen
   */
  modelProvider?: string;
  /**
   * @remarks
   * The source of the model card. The value user is returned for instance-level model cards.
   * 
   * @example
   * user
   */
  source?: string;
  /**
   * @remarks
   * The link to the model metadata.
   * 
   * @example
   * http://https://dashscope-intl.aliyuncs.com
   */
  sourceURL?: string;
  /**
   * @remarks
   * The most recent update time of the model card, in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2026-07-14 18:30:00
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      availablePaths: 'availablePaths',
      credit: 'credit',
      features: 'features',
      gatewayId: 'gatewayId',
      mediaPricing: 'mediaPricing',
      meta: 'meta',
      modelCardId: 'modelCardId',
      modelName: 'modelName',
      modelProvider: 'modelProvider',
      source: 'source',
      sourceURL: 'sourceURL',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availablePaths: { 'type': 'array', 'itemType': ListAiModelCardsResponseBodyDataItemsAvailablePaths },
      credit: ListAiModelCardsResponseBodyDataItemsCredit,
      features: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      gatewayId: 'string',
      mediaPricing: ListAiModelCardsResponseBodyDataItemsMediaPricing,
      meta: ListAiModelCardsResponseBodyDataItemsMeta,
      modelCardId: 'string',
      modelName: 'string',
      modelProvider: 'string',
      source: 'string',
      sourceURL: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.availablePaths)) {
      $dara.Model.validateArray(this.availablePaths);
    }
    if(this.credit && typeof (this.credit as any).validate === 'function') {
      (this.credit as any).validate();
    }
    if(this.features) {
      $dara.Model.validateMap(this.features);
    }
    if(this.mediaPricing && typeof (this.mediaPricing as any).validate === 'function') {
      (this.mediaPricing as any).validate();
    }
    if(this.meta && typeof (this.meta as any).validate === 'function') {
      (this.meta as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAiModelCardsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of model cards.
   */
  items?: ListAiModelCardsResponseBodyDataItems[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of model cards that match the query conditions.
   * 
   * @example
   * 2
   */
  totalSize?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'items',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalSize: 'totalSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListAiModelCardsResponseBodyDataItems },
      pageNumber: 'number',
      pageSize: 'number',
      totalSize: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAiModelCardsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code. The value Ok is returned if the request is successful.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The response data.
   */
  data?: ListAiModelCardsResponseBodyData;
  /**
   * @remarks
   * The response message. The value success is returned if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID generated by the system to trace the call.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListAiModelCardsResponseBodyData,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

