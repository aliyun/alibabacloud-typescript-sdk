// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAiModelCardRequestAvailablePaths extends $dara.Model {
  /**
   * @remarks
   * The model invocation path, up to 2,048 characters in length.
   * 
   * @example
   * /v1/chat/completions
   */
  path?: string;
  /**
   * @remarks
   * The protocol type corresponding to the path, up to 64 characters in length.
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

export class UpdateAiModelCardRequestCredit extends $dara.Model {
  /**
   * @remarks
   * The cache hit token fee, in credits per million tokens. The value must be greater than or equal to 0. If not specified, the default value is 0.
   * 
   * @example
   * 0.5
   */
  cacheCost?: number;
  /**
   * @remarks
   * The input token fee, in credits per million tokens. The value must be greater than or equal to 0. If not specified, the default value is 0.
   * 
   * @example
   * 1.5
   */
  inputCost?: number;
  /**
   * @remarks
   * The output token fee, in credits per million tokens. The value must be greater than or equal to 0. If not specified, the default value is 0.
   * 
   * @example
   * 3
   */
  outputCost?: number;
  /**
   * @remarks
   * The billing type. Currently, only fixed is supported. If not specified, the default value is fixed.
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

export class UpdateAiModelCardRequestMetaMediaMetering extends $dara.Model {
  /**
   * @remarks
   * The display name of each metering metric. The keys must match the metric names in dimensions.
   * 
   * @example
   * {"pages":"页数"}
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The JSON object submitted to retain the original field names and nested structure of the rules. strategy specifies the reservation method, and dimensions defines the actual usage actual and the on-demand estimated usage estimate by metric. For fixed reservation, use fixed_micros, in millionths of a credit.
   * 
   * @example
   * {"strategy":"fixed","fixed_micros":1000000,"dimensions":{"pages":{"actual":{"op":"count","path":"output.pages"}}}}
   */
  program?: { [key: string]: any };
  /**
   * @remarks
   * The custom pricing tiers. Omit this field if no tiers are used.
   */
  tiers?: string[];
  /**
   * @remarks
   * The billing unit of each metering metric. The keys must match the metric names in dimensions.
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

export class UpdateAiModelCardRequestMeta extends $dara.Model {
  /**
   * @remarks
   * The maximum number of input tokens supported by the model. The value must be greater than or equal to 0.
   * 
   * @example
   * 131072
   */
  maxInputTokens?: number;
  /**
   * @remarks
   * The maximum number of output tokens supported by the model. The value must be greater than or equal to 0.
   * 
   * @example
   * 8192
   */
  maxOutputTokens?: number;
  /**
   * @remarks
   * The maximum total number of context tokens supported by the model. The value must be greater than or equal to 0.
   * 
   * @example
   * 131072
   */
  maxTokens?: number;
  /**
   * @remarks
   * The custom metering rules for out-of-catalog models. Both mediaTemplate and usageWeights must be configured.
   */
  mediaMetering?: UpdateAiModelCardRequestMetaMediaMetering;
  /**
   * @remarks
   * The standard model name from the same provider reused for out-of-catalog models. Use it together with usageWeights. Omit this field for standard models.
   * 
   * @example
   * wan2.7-image-pro
   */
  mediaTemplate?: string;
  /**
   * @remarks
   * The list of input modalities supported by the model. It can contain up to 16 items, and each item cannot be empty.
   */
  supportedInputModalities?: string[];
  /**
   * @remarks
   * The list of output modalities supported by the model. It can contain up to 16 items, and each item cannot be empty.
   */
  supportedOutputModalities?: string[];
  /**
   * @remarks
   * The itemized unit prices. The key is the metric name or metric name:tier, and the value is an integer from 0 to 1000000000000, in millionths of a credit.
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
      mediaMetering: UpdateAiModelCardRequestMetaMediaMetering,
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

export class UpdateAiModelCardRequest extends $dara.Model {
  /**
   * @remarks
   * The list of invocation paths supported by the model. Each item must include both path and type. The entire list is overwritten during an update.
   */
  availablePaths?: UpdateAiModelCardRequestAvailablePaths[];
  /**
   * @remarks
   * The credit billing information of the model. Currently, only the fixed type is supported, and the billing unit is credits per million tokens. If not specified, all fees default to 0.
   */
  credit?: UpdateAiModelCardRequestCredit;
  /**
   * @remarks
   * The model capability switches. The keys must be the names of model capabilities supported by the API gateway, and the values are Boolean.
   * 
   * @example
   * {"functionCalling":true,"toolChoice":true,"promptCaching":false}
   */
  features?: { [key: string]: any };
  /**
   * @remarks
   * The token limits and input and output modality information of the model.
   */
  meta?: UpdateAiModelCardRequestMeta;
  /**
   * @remarks
   * The model name. It must be unique within the same AI gateway instance and model provider, and be up to 256 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * qwen-plus
   */
  modelName?: string;
  /**
   * @remarks
   * The model provider identifier. It must reference an existing model provider in the target AI gateway instance and be up to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * qwen
   */
  modelProvider?: string;
  static names(): { [key: string]: string } {
    return {
      availablePaths: 'availablePaths',
      credit: 'credit',
      features: 'features',
      meta: 'meta',
      modelName: 'modelName',
      modelProvider: 'modelProvider',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availablePaths: { 'type': 'array', 'itemType': UpdateAiModelCardRequestAvailablePaths },
      credit: UpdateAiModelCardRequestCredit,
      features: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      meta: UpdateAiModelCardRequestMeta,
      modelName: 'string',
      modelProvider: 'string',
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

