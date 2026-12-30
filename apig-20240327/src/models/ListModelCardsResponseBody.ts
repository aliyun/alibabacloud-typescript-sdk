// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataPricingPerMillionTokensValue } from "./DataPricingPerMillionTokensValue";


export class ListModelCardsResponseBodyDataAvailablePaths extends $dara.Model {
  /**
   * @remarks
   * Specify /v1/chat/completions only during the conversion of new Messages.
   * 
   * @example
   * /v1/chat/completions
   */
  convertTo?: string;
  /**
   * @remarks
   * The request path of the API.
   * 
   * @example
   * /v1/chat/completions
   */
  path?: string;
  /**
   * @remarks
   * The type identifier of this availablePaths record. The set of valid values is not declared in the API definition.
   * 
   * @example
   * OpenAICompatible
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

export class ListModelCardsResponseBodyDataMediaPricing extends $dara.Model {
  /**
   * @remarks
   * Divides the extracted usage by the corresponding divisor to obtain the billable quantity used to calculate credits. The default value is 1.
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
   * The key is the metric name used when configuring usageWeights, and the value is the usage field path or extraction method.
   * 
   * @example
   * {"output_images":"image_count"}
   */
  metrics?: { [key: string]: string };
  /**
   * @remarks
   * Valid values: sync for synchronous, async for asynchronous, and both for both modes. The actual available modes depend on the published endpoints.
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
   * Billed by the number of generated images
   */
  note?: string;
  /**
   * @remarks
   * The source description of the usage or tiers.
   * 
   * @example
   * {"output_images":"usage.image_count"}
   */
  sources?: { [key: string]: string };
  /**
   * @remarks
   * When tiers exist, metric name:tier is used as the unit price key, preserving the original case. When no tiers exist, only the metric name is used.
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

export class ListModelCardsResponseBodyDataMeta extends $dara.Model {
  /**
   * @remarks
   * The description text of the model card.
   * 
   * @example
   * Sample description text for this model card
   */
  description?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListModelCardsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of availablePaths for the model card. Each element consists of the path and type members. The API definition does not specify the criteria for availability.
   */
  availablePaths?: ListModelCardsResponseBodyDataAvailablePaths[];
  /**
   * @remarks
   * The endpoint declaration version. A value of default or 1 follows the original rules, and 2 uses the confirmed invocation method.
   * 
   * @example
   * 2
   */
  endpointSchemaVersion?: number;
  /**
   * @remarks
   * The feature configuration of the model card. This is a key-value pair mapping structure. The set of keys is not declared in the API definition.
   * 
   * @example
   * {"functionCall":true}
   */
  features?: { [key: string]: any };
  /**
   * @remarks
   * The read-only pricing template. Omitted when no matching metering template is found.
   */
  mediaPricing?: ListModelCardsResponseBodyDataMediaPricing;
  /**
   * @remarks
   * The metadata container of the model card. The API definition in this document only declares the description member.
   */
  meta?: ListModelCardsResponseBodyDataMeta;
  /**
   * @remarks
   * The model name, such as qwen-plus.
   * 
   * @example
   * qwen-plus
   */
  modelName?: string;
  /**
   * @remarks
   * The pricing information of the model card. This is a key-value pair mapping structure. The set of keys and billing criteria are not declared in the API definition.
   * 
   * @example
   * {"input":0.004,"output":0.012}
   * 
   * @deprecated
   */
  pricing?: { [key: string]: any };
  /**
   * @remarks
   * The default credits unit price per million tokens, grouped by CNY and USD. The unit price for a new model card is previewed in this currency only when modelCardDualCurrencyPricingEnabled returned by GetGateway is true and modelCardDefaultCurrency is present. Unquoted items are omitted, and 0 indicates free.
   */
  pricingPerMillionTokens?: { [key: string]: DataPricingPerMillionTokensValue };
  /**
   * @remarks
   * The model provider identifier corresponding to the model card.
   * 
   * @example
   * qwen
   */
  provider?: string;
  /**
   * @remarks
   * The list of snapshots for the model card. The array items are mapping structures with undeclared members. The API definition does not specify the snapshot content and generation rules.
   */
  snapshots?: { [key: string]: any }[];
  /**
   * @remarks
   * The source identifier of the model card. The set of valid values is not declared in the API definition.
   * 
   * @example
   * user
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      availablePaths: 'availablePaths',
      endpointSchemaVersion: 'endpointSchemaVersion',
      features: 'features',
      mediaPricing: 'mediaPricing',
      meta: 'meta',
      modelName: 'modelName',
      pricing: 'pricing',
      pricingPerMillionTokens: 'pricingPerMillionTokens',
      provider: 'provider',
      snapshots: 'snapshots',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availablePaths: { 'type': 'array', 'itemType': ListModelCardsResponseBodyDataAvailablePaths },
      endpointSchemaVersion: 'number',
      features: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      mediaPricing: ListModelCardsResponseBodyDataMediaPricing,
      meta: ListModelCardsResponseBodyDataMeta,
      modelName: 'string',
      pricing: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      pricingPerMillionTokens: { 'type': 'map', 'keyType': 'string', 'valueType': DataPricingPerMillionTokensValue },
      provider: 'string',
      snapshots: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      source: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.availablePaths)) {
      $dara.Model.validateArray(this.availablePaths);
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
    if(this.pricing) {
      $dara.Model.validateMap(this.pricing);
    }
    if(this.pricingPerMillionTokens) {
      $dara.Model.validateMap(this.pricingPerMillionTokens);
    }
    if(Array.isArray(this.snapshots)) {
      $dara.Model.validateArray(this.snapshots);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListModelCardsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code. Returns Ok when the request is successful.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The response data, which contains the list of model cards.
   */
  data?: ListModelCardsResponseBodyData[];
  /**
   * @remarks
   * The response message, used to describe the request processing result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID used to track the call.
   * 
   * @example
   * 393E2630-DBE7-5221-AB35-9E740675491A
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
      data: { 'type': 'array', 'itemType': ListModelCardsResponseBodyData },
      message: 'string',
      requestId: 'string',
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

