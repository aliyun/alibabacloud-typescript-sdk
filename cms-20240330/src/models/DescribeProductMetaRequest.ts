// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProductMetaRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the description text for metrics and system events. Set this parameter to zh to prefer Chinese, or set it to en to prefer English.
   * 
   * @example
   * zh
   */
  aliyunLang?: string;
  /**
   * @remarks
   * The product specification category code of the metric used to filter Alibaba Cloud services. The match is case-insensitive.
   * 
   * @example
   * ecs
   */
  category?: string;
  /**
   * @remarks
   * The maximum number of products to return per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The metric namespace used to filter Alibaba Cloud services. The match is case-insensitive.
   * 
   * @example
   * acs_ecs_dashboard
   */
  namespace?: string;
  /**
   * @remarks
   * The pagination token used to query the next page. Leave this parameter empty for the first query. To query the next page, pass the nextToken value from the previous response as is and keep the filter conditions unchanged. Asterisks in the example indicate masked characters.
   * 
   * @example
   * 0a1b************************************************************************c2d3
   */
  nextToken?: string;
  /**
   * @remarks
   * The product code used to filter Alibaba Cloud services. The match is case-insensitive.
   * 
   * @example
   * ecs
   */
  productCode?: string;
  static names(): { [key: string]: string } {
    return {
      aliyunLang: 'aliyunLang',
      category: 'category',
      maxResults: 'maxResults',
      namespace: 'namespace',
      nextToken: 'nextToken',
      productCode: 'productCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliyunLang: 'string',
      category: 'string',
      maxResults: 'number',
      namespace: 'string',
      nextToken: 'string',
      productCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

