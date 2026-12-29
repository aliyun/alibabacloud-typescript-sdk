// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataPricingPerMillionTokensValue } from "./DataPricingPerMillionTokensValue";


export class ListModelCardsResponseBodyDataAvailablePaths extends $dara.Model {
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
   * The request path of the API.
   * 
   * @example
   * /v1/chat/completions
   */
  path?: string;
  /**
   * @remarks
   * The type identifier of the available path record. The set of valid values is not declared in the API definition.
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

export class ListModelCardsResponseBodyDataMeta extends $dara.Model {
  /**
   * @remarks
   * The description text of the model card.
   * 
   * @example
   * Sample description text for the model card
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
   * The list of available paths for the model card. Each element consists of the path and type members. The API definition does not specify the criteria for determining availability.
   */
  availablePaths?: ListModelCardsResponseBodyDataAvailablePaths[];
  /**
   * @remarks
   * The endpoint declaration version. A default value or 1 follows the original rules, and 2 uses the confirmed invocation method.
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
   * The metadata container of the model card. The API definition in this document declares only the description member.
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
   * The pricing information of the model card. This is a key-value pair mapping structure. The set of keys and the billing criteria are not declared in the API definition.
   * 
   * @example
   * {"input":0.004,"output":0.012}
   * 
   * @deprecated
   */
  pricing?: { [key: string]: any };
  /**
   * @remarks
   * The default credits unit price per million tokens, grouped by CNY and USD. The unit price for a new model card is previewed in this currency only when modelCardDualCurrencyPricingEnabled returned by GetGateway is true and modelCardDefaultCurrency is present. Unquoted items are omitted, and 0 indicates free of charge.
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
   * The list of snapshots for the model card. Array items are mapping structures with undeclared members. The API definition does not specify the snapshot content and generation rules.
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
   * The response status code. Returns OK when the request is successful.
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
   * The response message that describes the request processing result.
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

