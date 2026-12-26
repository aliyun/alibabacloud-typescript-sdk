// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAiModelSourceModelsResponseBodyDataItemsAvailablePaths extends $dara.Model {
  /**
   * @remarks
   * The conversion path. Set this value to /v1/chat/completions only when converting new Messages.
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
   * The input modalities supported by the model.
   */
  supportedInputModalities?: string[];
  /**
   * @remarks
   * The output modalities supported by the model.
   */
  supportedOutputModalities?: string[];
  static names(): { [key: string]: string } {
    return {
      maxInputTokens: 'maxInputTokens',
      maxOutputTokens: 'maxOutputTokens',
      maxTokens: 'maxTokens',
      supportedInputModalities: 'supportedInputModalities',
      supportedOutputModalities: 'supportedOutputModalities',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxInputTokens: 'number',
      maxOutputTokens: 'number',
      maxTokens: 'number',
      supportedInputModalities: { 'type': 'array', 'itemType': 'string' },
      supportedOutputModalities: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.supportedInputModalities)) {
      $dara.Model.validateArray(this.supportedInputModalities);
    }
    if(Array.isArray(this.supportedOutputModalities)) {
      $dara.Model.validateArray(this.supportedOutputModalities);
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
   * The full name used to call the model, in the format of Valid call name prefix of the model source/Model name. If the model source uses the default prefix, the prefix is the provider identifier.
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
   * The endpoint schema version. A default value or 1 indicates that the original rules are used. A value of 2 indicates that the confirmed call method is used.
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
   * The model identifier. Common models use the source model card ID, and logical model entries use the vm- identifier.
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
   * The current version of the model source to which the model belongs.
   * 
   * @example
   * 1
   */
  modelSourceVersion?: number;
  /**
   * @remarks
   * The synchronization status of the model pricing configuration. A value of Pending indicates that the current version is not synchronized. A value of Ready indicates that the current version is synchronized.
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
   * The source of the model asset. A value of user indicates a user model, and a value of builtin indicates a system built-in model.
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
   * The pagination token returned from the previous page. Do not specify this parameter when you query the first page.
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
   * The response status code. The value is Ok for a successful request, or a specific business error code for a failed request.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The business result returned by the operation on models in the source.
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

