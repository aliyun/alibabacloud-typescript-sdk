// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAiModelCardResponseBodyDataAvailablePaths extends $dara.Model {
  /**
   * @remarks
   * The model invocation path. The maximum length is 2,048 characters.
   * 
   * @example
   * /v1/chat/completions
   */
  path?: string;
  /**
   * @remarks
   * The protocol type corresponding to the path. The maximum length is 64 characters.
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

export class GetAiModelCardResponseBodyDataCredit extends $dara.Model {
  /**
   * @remarks
   * The cache hit token cost in credits per million tokens.
   * 
   * @example
   * 0.5
   */
  cacheCost?: number;
  /**
   * @remarks
   * The input token cost in credits per million tokens.
   * 
   * @example
   * 1.5
   */
  inputCost?: number;
  /**
   * @remarks
   * The output token cost in credits per million tokens.
   * 
   * @example
   * 3
   */
  outputCost?: number;
  /**
   * @remarks
   * The billing type. Only fixed is supported.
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

export class GetAiModelCardResponseBodyDataMediaPricing extends $dara.Model {
  /**
   * @remarks
   * The pricing divisors of the metrics. Divide the extracted usage by the corresponding divisor to obtain the billable quantity used to calculate credits. The default value is 1.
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
   * The invocation mode. Valid values: sync for synchronous, async for asynchronous, and both if the template supports both modes. The actual available modes depend on the published endpoints.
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
   * The pricing tiers. If tiers exist, use metric name:tier as the unit price key and retain the original case. If no tiers exist, use only the metric name.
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

export class GetAiModelCardResponseBodyDataMetaMediaMetering extends $dara.Model {
  /**
   * @remarks
   * The display name of each metering metric. The key must match the metric name in dimensions.
   * 
   * @example
   * {"pages":"页数"}
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The JSON object that defines the custom usage extraction rules. Retain the original field names and nested structure of the rules. strategy specifies the reservation method. dimensions defines the actual usage actual and the on-demand estimated usage estimate by metric. Fixed reservation uses fixed_micros in millionths of a credit.
   * 
   * @example
   * {"strategy":"fixed","fixed_micros":1000000,"dimensions":{"pages":{"actual":{"op":"count","path":"output.pages"}}}}
   */
  program?: { [key: string]: any };
  /**
   * @remarks
   * The custom pricing tiers. Omit this field if no tiers are defined.
   */
  tiers?: string[];
  /**
   * @remarks
   * The pricing unit of each metering metric. The key must match the metric name in dimensions.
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

export class GetAiModelCardResponseBodyDataMeta extends $dara.Model {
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
   * The custom metering rules for out-of-catalog models. Both mediaTemplate and usageWeights must be configured.
   */
  mediaMetering?: GetAiModelCardResponseBodyDataMetaMediaMetering;
  /**
   * @remarks
   * The standard model name of the same provider reused by out-of-catalog models. Use it together with usageWeights. Omit this field for standard models.
   * 
   * @example
   * wan2.7-image-pro
   */
  mediaTemplate?: string;
  /**
   * @remarks
   * The list of input modalities supported by the model. The list contains up to 16 items, and each item cannot be empty.
   */
  supportedInputModalities?: string[];
  /**
   * @remarks
   * The list of output modalities supported by the model. The list contains up to 16 items, and each item cannot be empty.
   */
  supportedOutputModalities?: string[];
  /**
   * @remarks
   * The itemized unit prices. The key is the metric name or metric name:tier, and the value is an integer from 0 to 1000000000000 in millionths of a credit.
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
      mediaMetering: GetAiModelCardResponseBodyDataMetaMediaMetering,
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

export class GetAiModelCardResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of invocation paths supported by the model. Each item includes both path and type.
   */
  availablePaths?: GetAiModelCardResponseBodyDataAvailablePaths[];
  /**
   * @remarks
   * The credit billing information of the model. The unit is credits per million tokens.
   */
  credit?: GetAiModelCardResponseBodyDataCredit;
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
   * The read-only pricing template. Omit this field if no matching metering template exists.
   */
  mediaPricing?: GetAiModelCardResponseBodyDataMediaPricing;
  /**
   * @remarks
   * The token limits and input and output modality information of the model.
   */
  meta?: GetAiModelCardResponseBodyDataMeta;
  /**
   * @remarks
   * The model card ID. It is generated by the system and starts with mc-.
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
   * The model provider identifier.
   * 
   * @example
   * qwen
   */
  modelProvider?: string;
  /**
   * @remarks
   * The source of the model card. user is returned for current instance-level model cards.
   * 
   * @example
   * user
   */
  source?: string;
  /**
   * @remarks
   * The last update time of the model card, in the yyyy-MM-dd HH:mm:ss format.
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
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availablePaths: { 'type': 'array', 'itemType': GetAiModelCardResponseBodyDataAvailablePaths },
      credit: GetAiModelCardResponseBodyDataCredit,
      features: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      gatewayId: 'string',
      mediaPricing: GetAiModelCardResponseBodyDataMediaPricing,
      meta: GetAiModelCardResponseBodyDataMeta,
      modelCardId: 'string',
      modelName: 'string',
      modelProvider: 'string',
      source: 'string',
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

export class GetAiModelCardResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code. Ok is returned if the request succeeds.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The model card details.
   */
  data?: GetAiModelCardResponseBodyData;
  /**
   * @remarks
   * The response message. success is returned if the request succeeds.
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
      data: GetAiModelCardResponseBodyData,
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

