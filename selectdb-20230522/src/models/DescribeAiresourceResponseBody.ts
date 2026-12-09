// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAIResourceResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the resource is the built-in default resource.
   * 
   * @example
   * true
   */
  isDefault?: boolean;
  /**
   * @remarks
   * The list of model names.
   * 
   * @example
   * ["deepseek-v4.1-flash"]
   */
  models?: string[];
  /**
   * @remarks
   * The name of the AI resource.
   * 
   * @example
   * default_ai_resource
   */
  name?: string;
  /**
   * @remarks
   * The properties of the AI resource, which include multiple key-value pairs.
   * 
   * @example
   * {
   *   "ai.endpoint": "http://sdb-***test.selectdbaiapp.pre.apsaradb.com:8000/v1/chat",
   *   "ai.apiKey": "******",
   *   "ai.maxRetries": "3",
   *   "type": "ai",
   *   "version": "1",
   *   "ai.retryDelaySecond": "0",
   *   "ai.temperature": "-1",
   *   "ai.maxToken": "-1",
   *   "ai.anthropicVersion": "2023-06-01",
   *   "ai.providerType": "OPENAI",
   *   "ai.modelName": "deepseek-v4.1-flash",
   *   "id": "1795751636523",
   *   "ai.dimensions": "-1"
   * }
   */
  properties?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      isDefault: 'IsDefault',
      models: 'Models',
      name: 'Name',
      properties: 'Properties',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isDefault: 'boolean',
      models: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      properties: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(Array.isArray(this.models)) {
      $dara.Model.validateArray(this.models);
    }
    if(this.properties) {
      $dara.Model.validateMap(this.properties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAIResourceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the built-in AI resource is enabled.
   * 
   * @example
   * true
   */
  enableAIResource?: boolean;
  /**
   * @remarks
   * The list of resources.
   */
  items?: DescribeAIResourceResponseBodyDataItems[];
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 3
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      enableAIResource: 'EnableAIResource',
      items: 'Items',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableAIResource: 'boolean',
      items: { 'type': 'array', 'itemType': DescribeAIResourceResponseBodyDataItems },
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

export class DescribeAIResourceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   * 
   * @example
   * {}
   */
  data?: DescribeAIResourceResponseBodyData;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 06758CAB-1204-5852-A471-29C87D5C1D0F
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DescribeAIResourceResponseBodyData,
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

