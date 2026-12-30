// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAiModelSourceModelsResponseBodyDataItemsAvailablePaths extends $dara.Model {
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
   * The call path of the model.
   * 
   * @example
   * /v1/chat/completions
   */
  path?: string;
  /**
   * @remarks
   * The protocol type used by the call path.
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

export class ListAiModelSourceModelsResponseBodyDataItemsCredit extends $dara.Model {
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
   * The pricing method. Currently, only fixed (fixed credit pricing) is supported.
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

export class ListAiModelSourceModelsResponseBodyDataItemsMetaMediaMetering extends $dara.Model {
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
   * Submit a JSON object and retain the original field names and nested structure of the rule. strategy specifies the pre-occupation method. dimensions defines the actual usage actual and the on-demand estimated usage estimate by metric. Fixed pre-occupation uses fixed_micros, in microcredits.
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

export class ListAiModelSourceModelsResponseBodyDataItemsMeta extends $dara.Model {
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
   * The custom metering rules for out-of-catalog models. Both mediaTemplate and usageWeights must be configured.
   */
  mediaMetering?: ListAiModelSourceModelsResponseBodyDataItemsMetaMediaMetering;
  /**
   * @remarks
   * The standard model name of the same provider reused by out-of-catalog models. Use this parameter together with usageWeights. Omit this parameter for standard models.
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
   * The itemized unit prices. The key is the metric name or Metric name:Tier, and the value is an integer from 0 to 1000000000000, in microcredits.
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
      mediaMetering: ListAiModelSourceModelsResponseBodyDataItemsMetaMediaMetering,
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

export class ListAiModelSourceModelsResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The protocols and call paths supported by the model.
   */
  availablePaths?: ListAiModelSourceModelsResponseBodyDataItemsAvailablePaths[];
  /**
   * @remarks
   * The full name used when calling this model, in the format of Valid call name prefix of the model source/Model name. When the model source uses the default prefix, the prefix is the provider identifier.
   * 
   * @example
   * qwen-prod/qwen-plus
   */
  callName?: string;
  /**
   * @remarks
   * The credit pricing configuration of the model.
   */
  credit?: ListAiModelSourceModelsResponseBodyDataItemsCredit;
  /**
   * @remarks
   * The endpoint declaration version. A default value or 1 follows the original rules, and 2 uses the confirmed call method.
   * 
   * @example
   * 2
   */
  endpointSchemaVersion?: number;
  /**
   * @remarks
   * The set of capabilities declared by the model. The key is the capability name, and the value indicates whether the capability is supported.
   * 
   * @example
   * {"nativeStreaming":true}
   */
  features?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the AI gateway instance to which the resource belongs.
   * 
   * @example
   * gw-d00000000000000000000
   */
  gatewayId?: string;
  /**
   * @remarks
   * The token limits and input and output modality information of the model.
   */
  meta?: ListAiModelSourceModelsResponseBodyDataItemsMeta;
  /**
   * @remarks
   * The model identifier. For standard models, the source model card ID is used. For logical model entries, the vm- prefix is used.
   * 
   * @example
   * msc-d00000000000000000000
   */
  modelCardId?: string;
  /**
   * @remarks
   * The actual model name used by the upstream service.
   * 
   * @example
   * qwen-plus
   */
  modelName?: string;
  /**
   * @remarks
   * The stable identifier of the provider to which the model belongs.
   * 
   * @example
   * qwen
   */
  modelProvider?: string;
  /**
   * @remarks
   * The ID of the model source. Use the modelSourceId returned by CreateAiModelSource.
   * 
   * @example
   * ms-d00000000000000000000
   */
  modelSourceId?: string;
  /**
   * @remarks
   * The display name of the model source.
   * 
   * @example
   * Model Studio model source
   */
  modelSourceName?: string;
  /**
   * @remarks
   * The current version of the associated model source.
   * 
   * @example
   * 1
   */
  modelSourceVersion?: number;
  /**
   * @remarks
   * The synchronization status of the model pricing configuration. Pending indicates that the current version is not yet synchronized, and Ready indicates that it is synchronized.
   * 
   * @example
   * Ready
   */
  pricingStatus?: string;
  /**
   * @remarks
   * The ID of the actual AI service bound to the model source.
   * 
   * @example
   * svc-d00000000000000000000
   */
  serviceId?: string;
  /**
   * @remarks
   * The source of the model asset. user indicates a user model, and builtin indicates a system built-in model.
   * 
   * @example
   * user
   */
  source?: string;
  /**
   * @remarks
   * The time of the last business update, in RFC 3339 format and UTC time zone.
   * 
   * @example
   * 2026-11-12T00:00:00Z
   */
  updateTime?: string;
  /**
   * @remarks
   * The current version of the object, which is used for conditional validation during updates or deletions.
   * 
   * @example
   * 1
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      availablePaths: 'availablePaths',
      callName: 'callName',
      credit: 'credit',
      endpointSchemaVersion: 'endpointSchemaVersion',
      features: 'features',
      gatewayId: 'gatewayId',
      meta: 'meta',
      modelCardId: 'modelCardId',
      modelName: 'modelName',
      modelProvider: 'modelProvider',
      modelSourceId: 'modelSourceId',
      modelSourceName: 'modelSourceName',
      modelSourceVersion: 'modelSourceVersion',
      pricingStatus: 'pricingStatus',
      serviceId: 'serviceId',
      source: 'source',
      updateTime: 'updateTime',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availablePaths: { 'type': 'array', 'itemType': ListAiModelSourceModelsResponseBodyDataItemsAvailablePaths },
      callName: 'string',
      credit: ListAiModelSourceModelsResponseBodyDataItemsCredit,
      endpointSchemaVersion: 'number',
      features: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      gatewayId: 'string',
      meta: ListAiModelSourceModelsResponseBodyDataItemsMeta,
      modelCardId: 'string',
      modelName: 'string',
      modelProvider: 'string',
      modelSourceId: 'string',
      modelSourceName: 'string',
      modelSourceVersion: 'number',
      pricingStatus: 'string',
      serviceId: 'string',
      source: 'string',
      updateTime: 'string',
      version: 'number',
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

export class ListAiModelSourceModelsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of models in the source returned on the current page.
   */
  items?: ListAiModelSourceModelsResponseBodyDataItems[];
  /**
   * @remarks
   * The maximum number of records returned per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token returned from the previous page. Do not specify this parameter when querying the first page.
   * 
   * @example
   * eyJvZmZzZXQiOjIwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of records that match the current query conditions.
   * 
   * @example
   * 4
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'items',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListAiModelSourceModelsResponseBodyDataItems },
      maxResults: 'number',
      nextToken: 'string',
      totalCount: 'number',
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

export class ListAiModelSourceModelsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code. A value of Ok indicates success, and a specific business error code indicates failure.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The business result returned for operations on models in a source.
   */
  data?: ListAiModelSourceModelsResponseBodyData;
  /**
   * @remarks
   * The response message that describes the request processing result.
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
      data: ListAiModelSourceModelsResponseBodyData,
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

