// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListModelProviderTemplatesResponseBodyDataModelTemplates extends $dara.Model {
  /**
   * @remarks
   * The model group ID.
   * 
   * @example
   * mt-123456
   */
  modelTemplateId?: string;
  /**
   * @remarks
   * The current name of the model group.
   * 
   * @example
   * R&D group
   */
  modelTemplateName?: string;
  static names(): { [key: string]: string } {
    return {
      modelTemplateId: 'ModelTemplateId',
      modelTemplateName: 'ModelTemplateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelTemplateId: 'string',
      modelTemplateName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListModelProviderTemplatesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The JSON object of the model provider configuration.
   * 
   * @example
   * {
   * 	"api": "openai-completions",
   * 	"apiKey": "sk-xxxx",
   * 	"baseUrl": "https://dashscope.aliyuncs.com/compatible-mode/v1"
   * }
   */
  config?: string;
  /**
   * @remarks
   * The description of the model provider template.
   * 
   * @example
   * Alibaba Cloud Model Studio provider
   */
  description?: string;
  /**
   * @remarks
   * Indicates whether the Wuying security gateway proxy is enabled.
   * 
   * @example
   * true
   */
  enableWuyingProxy?: boolean;
  /**
   * @remarks
   * The number of added models visible to the caller under this configuration. If the configuration is empty, 0 is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  modelCount?: number;
  /**
   * @remarks
   * The visible model groups that the provider configuration has joined. The groups are sorted by group ID in ascending order. If no groups are joined, an empty array is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"ModelTemplateId":"mt-123456","ModelTemplateName":"研发组"}]
   */
  modelTemplates?: ListModelProviderTemplatesResponseBodyDataModelTemplates[];
  /**
   * @remarks
   * The name of the model provider template.
   * 
   * @example
   * Alibaba Cloud Model Studio
   */
  name?: string;
  /**
   * @remarks
   * The name of the model provider.
   * 
   * @example
   * bailian
   */
  providerName?: string;
  /**
   * @remarks
   * The model provider template ID.
   * 
   * @example
   * mpt-xxxx
   */
  providerTemplateId?: string;
  /**
   * @remarks
   * The model provider type.
   * 
   * @example
   * WuyingCredit
   */
  providerType?: string;
  /**
   * @remarks
   * Indicates whether the platform supports connection tests for the provider configuration. A value of true indicates that connection tests are supported. A value of false indicates that connection tests are not supported. This field does not indicate whether the current credentials are valid.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  supportConnectionTest?: boolean;
  /**
   * @remarks
   * The ProviderKey of the Wuying security gateway proxy.
   * 
   * @example
   * wuying-key-12345
   */
  wuyingProviderKey?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      description: 'Description',
      enableWuyingProxy: 'EnableWuyingProxy',
      modelCount: 'ModelCount',
      modelTemplates: 'ModelTemplates',
      name: 'Name',
      providerName: 'ProviderName',
      providerTemplateId: 'ProviderTemplateId',
      providerType: 'ProviderType',
      supportConnectionTest: 'SupportConnectionTest',
      wuyingProviderKey: 'WuyingProviderKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      description: 'string',
      enableWuyingProxy: 'boolean',
      modelCount: 'number',
      modelTemplates: { 'type': 'array', 'itemType': ListModelProviderTemplatesResponseBodyDataModelTemplates },
      name: 'string',
      providerName: 'string',
      providerTemplateId: 'string',
      providerType: 'string',
      supportConnectionTest: 'boolean',
      wuyingProviderKey: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.modelTemplates)) {
      $dara.Model.validateArray(this.modelTemplates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListModelProviderTemplatesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of returned data objects.
   */
  data?: ListModelProviderTemplatesResponseBodyData[];
  /**
   * @remarks
   * The current page number of the query results.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of query results.
   * 
   * @example
   * 30
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListModelProviderTemplatesResponseBodyData },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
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

