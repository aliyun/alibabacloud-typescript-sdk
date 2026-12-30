// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAiModelSourceModelRequestAvailablePaths extends $dara.Model {
  /**
   * @remarks
   * Specify /v1/chat/completions only when converting to the new Messages format.
   * 
   * @example
   * /v1/chat/completions
   */
  convertTo?: string;
  /**
   * @remarks
   * The invocation path of the model.
   * 
   * @example
   * /v1/chat/completions
   */
  path?: string;
  /**
   * @remarks
   * The protocol type used by the invocation path.
   * 
   * @example
   * OpenAI/v1
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      convertTo: 'convertTo',
      path: 'path',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      convertTo: 'string',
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

export class CreateAiModelSourceModelRequestCredit extends $dara.Model {
  /**
   * @remarks
   * The number of credits per million cached input tokens. The value must be a non-negative number. A value of 0 indicates that cached input is free of charge.
   * 
   * @example
   * 0.1
   */
  cacheCost?: number;
  /**
   * @remarks
   * The number of credits per million input tokens. The value must be a non-negative number. A value of 0 indicates that the input is free of charge.
   * 
   * @example
   * 1
   */
  inputCost?: number;
  /**
   * @remarks
   * The number of credits per million output tokens. The value must be a non-negative number. A value of 0 indicates that the output is free of charge.
   * 
   * @example
   * 2
   */
  outputCost?: number;
  /**
   * @remarks
   * The pricing method. Valid values: fixed (fixed credit pricing).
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

export class CreateAiModelSourceModelRequestMetaMediaMetering extends $dara.Model {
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
   * Submit a JSON object and retain the original field names and nested structure of the rules. strategy specifies the pre-authorization method. dimensions defines the actual usage actual and the on-demand estimated usage estimate by metric. For fixed pre-authorization, use fixed_micros, in microcredits.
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

export class CreateAiModelSourceModelRequestMeta extends $dara.Model {
  /**
   * @remarks
   * The maximum number of input tokens supported by the model.
   * 
   * @example
   * 32768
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
   * The maximum number of context tokens supported by the model.
   * 
   * @example
   * 40960
   */
  maxTokens?: number;
  /**
   * @remarks
   * The custom metering rules for non-catalog models. Both mediaTemplate and usageWeights must be configured.
   */
  mediaMetering?: CreateAiModelSourceModelRequestMetaMediaMetering;
  /**
   * @remarks
   * The standard model name from the same provider reused for non-catalog models. Use this parameter together with usageWeights. Omit this parameter for standard models.
   * 
   * @example
   * wan2.7-image-pro
   */
  mediaTemplate?: string;
  /**
   * @remarks
   * The input modalities supported by the model.
   */
  supportedInputModalities?: string[];
  /**
   * @remarks
   * The output modalities supported by the model.
   */
  supportedOutputModalities?: string[];
  /**
   * @remarks
   * The itemized unit prices. The key is the metric name or "metric name:tier", and the value is an integer from 0 to 1000000000000, in microcredits.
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
      mediaMetering: CreateAiModelSourceModelRequestMetaMediaMetering,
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

export class CreateAiModelSourceModelRequest extends $dara.Model {
  /**
   * @remarks
   * The protocols and invocation paths supported by the model.
   */
  availablePaths?: CreateAiModelSourceModelRequestAvailablePaths[];
  /**
   * @remarks
   * The credit pricing configuration for the model.
   */
  credit?: CreateAiModelSourceModelRequestCredit;
  /**
   * @remarks
   * The endpoint schema version. If this parameter is left empty or set to 1, the original rules are used. If this parameter is set to 2, the confirmed invocation method is used.
   * 
   * @example
   * 2
   */
  endpointSchemaVersion?: number;
  /**
   * @remarks
   * The confirmation basis returned in the preview after binding the model source. Submit this parameter together with the complete endpoint list when using the new schema.
   * 
   * @example
   * c3a9ef417bd28e6081f502db7a3649eaf2b804cd93a16f7e48d5b03cb7926ef1
   */
  expectedEndpointBasis?: string;
  /**
   * @remarks
   * The set of capabilities declared for the model. The key is the capability name, and the value indicates whether the capability is supported.
   * 
   * @example
   * {"nativeStreaming":true}
   */
  features?: { [key: string]: any };
  /**
   * @remarks
   * The token limits and input and output modality information of the model.
   */
  meta?: CreateAiModelSourceModelRequestMeta;
  /**
   * @remarks
   * The actual model name used by the upstream service.
   * 
   * This parameter is required.
   * 
   * @example
   * qwen-plus
   */
  modelName?: string;
  /**
   * @remarks
   * The model source ID. Use the modelSourceId returned by CreateAiModelSource.
   * 
   * This parameter is required.
   * 
   * @example
   * ms-d00000000000000000000
   */
  modelSourceId?: string;
  /**
   * @remarks
   * The idempotency token generated by the caller to identify the same creation or retry operation.
   * 
   * @example
   * b1907ca4-952c-4c5f-8d1f-0aa6ae339c96
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      availablePaths: 'availablePaths',
      credit: 'credit',
      endpointSchemaVersion: 'endpointSchemaVersion',
      expectedEndpointBasis: 'expectedEndpointBasis',
      features: 'features',
      meta: 'meta',
      modelName: 'modelName',
      modelSourceId: 'modelSourceId',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availablePaths: { 'type': 'array', 'itemType': CreateAiModelSourceModelRequestAvailablePaths },
      credit: CreateAiModelSourceModelRequestCredit,
      endpointSchemaVersion: 'number',
      expectedEndpointBasis: 'string',
      features: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      meta: CreateAiModelSourceModelRequestMeta,
      modelName: 'string',
      modelSourceId: 'string',
      clientToken: 'string',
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

