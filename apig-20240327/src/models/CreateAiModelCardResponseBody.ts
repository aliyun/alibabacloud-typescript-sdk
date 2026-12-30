// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAiModelCardResponseBodyDataAvailablePaths extends $dara.Model {
  /**
   * @remarks
   * The model invocation path.
   * 
   * @example
   * /v1/chat/completions
   */
  path?: string;
  /**
   * @remarks
   * The protocol type corresponding to the path.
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

export class CreateAiModelCardResponseBodyDataCredit extends $dara.Model {
  /**
   * @remarks
   * The cache hit token cost, in Credits per million tokens.
   * 
   * @example
   * 0.5
   */
  cacheCost?: number;
  /**
   * @remarks
   * The input token cost, in Credits per million tokens.
   * 
   * @example
   * 1.5
   */
  inputCost?: number;
  /**
   * @remarks
   * The output token cost, in Credits per million tokens.
   * 
   * @example
   * 3
   */
  outputCost?: number;
  /**
   * @remarks
   * The billing type. The current value is fixed.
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

export class CreateAiModelCardResponseBodyDataMetaMediaMetering extends $dara.Model {
  /**
   * @remarks
   * The display name of each metering metric. The key must be consistent with the metric name in dimensions.
   * 
   * @example
   * {"pages":"页数"}
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The custom usage extraction rules. Submit a JSON object and retain the original field names and nested structure of the rules. The strategy field specifies the reservation method. The dimensions field defines the actual usage as actual and the on-demand estimated usage as estimate based on metrics. For fixed reservation, use fixed_micros, in millionths of a Credit.
   * 
   * @example
   * {"strategy":"fixed","fixed_micros":1000000,"dimensions":{"pages":{"actual":{"op":"count","path":"output.pages"}}}}
   */
  program?: { [key: string]: any };
  /**
   * @remarks
   * The custom pricing tiers. Omit this parameter if no tiers are defined.
   */
  tiers?: string[];
  /**
   * @remarks
   * The pricing unit of each metering metric. The key must be consistent with the metric name in dimensions.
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

export class CreateAiModelCardResponseBodyDataMeta extends $dara.Model {
  /**
   * @remarks
   * The maximum number of input tokens supported by the model.
   * 
   * @example
   * 131072
   */
  maxInputTokens?: number;
  /**
   * @remarks
   * The maximum number of output tokens supported by the model.
   * 
   * @example
   * 8192
   */
  maxOutputTokens?: number;
  /**
   * @remarks
   * The maximum total number of context tokens supported by the model.
   * 
   * @example
   * 131072
   */
  maxTokens?: number;
  /**
   * @remarks
   * The custom metering rules for out-of-catalog models. Both mediaTemplate and usageWeights must be configured.
   */
  mediaMetering?: CreateAiModelCardResponseBodyDataMetaMediaMetering;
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
   * The list of input modalities supported by the model.
   * 
   * @example
   * ["text","image"]
   */
  supportedInputModalities?: string[];
  /**
   * @remarks
   * The list of output modalities supported by the model.
   * 
   * @example
   * ["text"]
   */
  supportedOutputModalities?: string[];
  /**
   * @remarks
   * The itemized unit prices. The key is the metric name or "metric name:tier", and the value is an integer from 0 to 1,000,000,000,000, in millionths of a Credit.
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
      mediaMetering: CreateAiModelCardResponseBodyDataMetaMediaMetering,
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

export class CreateAiModelCardResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of invocation paths supported by the model.
   * 
   * @example
   * [{"path":"/v1/chat/completions","type":"OpenAICompatible"}]
   */
  availablePaths?: CreateAiModelCardResponseBodyDataAvailablePaths[];
  /**
   * @remarks
   * The credit billing information of the model.
   * 
   * @example
   * {"type":"fixed","inputCost":1.5,"outputCost":3,"cacheCost":0.5}
   */
  credit?: CreateAiModelCardResponseBodyDataCredit;
  /**
   * @remarks
   * The model feature switches.
   * 
   * @example
   * {"functionCalling":true,"toolChoice":true}
   */
  features?: { [key: string]: any };
  /**
   * @remarks
   * The instance ID of the AI gateway to which the model card belongs.
   * 
   * @example
   * gw-8c13d2b4f8a1
   */
  gatewayId?: string;
  /**
   * @remarks
   * The token limits and input and output modality information of the model.
   * 
   * @example
   * {"maxInputTokens":131072,"maxOutputTokens":8192,"maxTokens":131072,"supportedInputModalities":["text","image"],"supportedOutputModalities":["text"]}
   */
  meta?: CreateAiModelCardResponseBodyDataMeta;
  /**
   * @remarks
   * The model card ID.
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
   * The source of the model card. The current value is user.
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
      availablePaths: { 'type': 'array', 'itemType': CreateAiModelCardResponseBodyDataAvailablePaths },
      credit: CreateAiModelCardResponseBodyDataCredit,
      features: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      gatewayId: 'string',
      meta: CreateAiModelCardResponseBodyDataMeta,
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
    if(this.meta && typeof (this.meta as any).validate === 'function') {
      (this.meta as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAiModelCardResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The model card information returned upon successful creation.
   * 
   * @example
   * {"modelCardId":"mc-8c13d2b4f8a1","gatewayId":"gw-8c13d2b4f8a1","modelProvider":"qwen","modelName":"qwen-plus","source":"user","credit":{"type":"fixed","inputCost":1.5,"outputCost":3,"cacheCost":0.5},"features":{"functionCalling":true,"toolChoice":true},"meta":{"maxInputTokens":131072,"maxOutputTokens":8192,"maxTokens":131072,"supportedInputModalities":["text","image"],"supportedOutputModalities":["text"]},"availablePaths":[{"path":"/v1/chat/completions","type":"OpenAICompatible"}],"updateTime":"2026-07-14 18:30:00"}
   */
  data?: CreateAiModelCardResponseBodyData;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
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
      data: CreateAiModelCardResponseBodyData,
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

