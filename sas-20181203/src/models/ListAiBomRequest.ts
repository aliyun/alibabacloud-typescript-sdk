// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAiBomRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the BOM asset, which is the asset subtype identifier. Fuzzy match is supported. The translated name is also reverse-looked up as an identifier for matching based on the Lang parameter. Sample values: ecsInstance, serverless, linJun, ecsImage, ecsSnapshot, containerImage, pai, modelArts, tiOne, sageMaker, azureAiService, and azureMachineLearning. For AI services and tools, specify the specific service or tool name.
   * 
   * @example
   * ecsInstance
   */
  bomName?: string;
  /**
   * @remarks
   * The BOM type. Valid values:
   * - **0**: AI workload.
   * - **1**: AI image artifact.
   * - **2**: AI development and training.
   * - **3**: AI service.
   * - **4**: AI tool and component.
   * If you do not specify this parameter, all types are queried.
   * 
   * @example
   * 0
   */
  bomType?: number;
  /**
   * @remarks
   * The page number of the current page. Default value: 1. This parameter takes effect only when the value is greater than 0.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies the language type for requests and response messages. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries per page for token-based pagination. This is a reserved parameter and does not take effect in the current version. Use CurrentPage and PageSize for pagination.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for token-based pagination. This is a reserved parameter and does not take effect in the current version. Use CurrentPage and PageSize for pagination.
   * 
   * @example
   * demo-next-token
   */
  nextToken?: string;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 20. This parameter takes effect only when the value is greater than 0 and does not exceed 100. Otherwise, the default value 20 is used.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies whether to filter records by risk status. Valid values:
   * - **YES**: Returns only records with risks.
   * - **NO**: Returns only records without risks.
   * If you do not specify this parameter, no filtering is performed.
   * 
   * @example
   * YES
   */
  riskStatus?: string;
  static names(): { [key: string]: string } {
    return {
      bomName: 'BomName',
      bomType: 'BomType',
      currentPage: 'CurrentPage',
      lang: 'Lang',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageSize: 'PageSize',
      riskStatus: 'RiskStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bomName: 'string',
      bomType: 'number',
      currentPage: 'number',
      lang: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageSize: 'number',
      riskStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

