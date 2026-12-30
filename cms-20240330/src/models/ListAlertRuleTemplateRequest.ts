// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Tag } from "./Tag";


export class ListAlertRuleTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The filter condition for the alert type. Performs an exact match on the alertType of the template. Examples: SLS, APM, Prometheus, CMS, and RUM.
   * 
   * @example
   * CMS
   */
  alertType?: string;
  /**
   * @remarks
   * The filter condition for the data source type. Performs an exact match and ignores case. A non-empty filter.datasourceType.eq in filterBody takes precedence over this parameter.
   * 
   * @example
   * PROMETHEUS
   */
  datasource?: string;
  /**
   * @remarks
   * The combined filter conditions in the form of a JSON string. Supports filter.datasourceType.eq, as well as entityDomain.eq, entityType.in, entityType.notIn, namespace.eq, and productCategory.eq under filter.observeResourceConfig. Conditions at the same level are combined by using the AND logic. Non-empty conditions for the data source, namespace, and service category take precedence over the corresponding query parameters.
   * 
   * @example
   * {"filter":{"datasourceType":{"eq":"PROMETHEUS"}}}
   */
  filterBody?: string;
  /**
   * @remarks
   * The source of the template. A value of 0 indicates custom templates of the current user, including synchronized ARMS templates. A value of 1 indicates system templates. Default value: 0.
   * 
   * @example
   * 0
   */
  isSystem?: number;
  /**
   * @remarks
   * The compatible label filter parameter. The value is a JSON object string consisting of label key-value pairs. Multiple key-value pairs must be matched at the same time. If the labels parameter is also specified and not empty, the labels parameter takes precedence.
   * 
   * @example
   * {"env":"prod"}
   */
  label?: string;
  /**
   * @remarks
   * The label filter condition.
   * 
   * @example
   * {"env":"prod"}
   */
  labels?: string;
  /**
   * @remarks
   * The display language for system templates. This parameter takes effect only when isSystem is set to 1. A value of zh indicates Chinese, and en indicates English. Default value: zh. Values such as en-US and en_US are also processed as English. Other values fall back to Chinese.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * This parameter is not used for pagination in the current template query. Use pageSize to specify the number of items per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The CloudMonitor product namespace of the template. Performs an exact match based on the value. If this parameter is not specified, no filtering is performed based on the namespace.
   * 
   * @example
   * acs_ecs_dashboard
   */
  namespace?: string;
  /**
   * @remarks
   * This parameter is not used for pagination in the current template query. Use pageNumber to specify the page number.
   * 
   * @example
   * Mit2bmtzZGpodDQzby01dTQ5OHU2aGZkanMma2J2Z2ZqZXI=
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number for the paging query. Default value: 1. If you specify 0, the value is processed as 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of templates to return per page. Default value: 20. If you specify a value less than 1, the value is processed as 20. If you specify a value greater than 100, the value is processed as 100.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The cloud service category of the template. Performs an exact match based on the value. If this parameter is not specified, no filtering is performed based on the service category.
   * 
   * @example
   * ecs
   */
  productCategory?: string;
  /**
   * @remarks
   * The exact filter condition based on the resource group to which the custom v2 template belongs. This condition is executed together with tag and business conditions before pagination. System and Runbook templates do not match resource group conditions.
   * 
   * @example
   * rg-example
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The keyword for filtering applicable scenarios of the template. Performs a partial match on the scenario content.
   * 
   * @example
   * Runbook
   */
  scenes?: string;
  /**
   * @remarks
   * The historical compatibility parameter. This parameter is not used for filtering and does not change the response format. The returned ruleConfigs uniformly use the v2 format.
   * 
   * @example
   * v2
   */
  schemaVersion?: string;
  /**
   * @remarks
   * The filter condition for the template subtype. Performs an exact match on the subType of the template.
   * 
   * @example
   * acs.ecs.instance
   */
  subType?: string;
  /**
   * @remarks
   * The JSON array of user tags, such as [{"key":"env","value":"prod"}]. You can specify up to 20 tags. The key and value can be up to 64 characters in length. The key cannot be empty, duplicate, start with an underscore (_), or be acs:rm:rgId. All tag and resource group conditions are matched by using the exact AND logic and are executed together with existing business filters before pagination. System and Runbook templates do not match tag conditions.
   * 
   * @example
   * [{"key":"env","value":"prod"}]
   */
  tags?: Tag[];
  /**
   * @remarks
   * The keyword for filtering template names. Performs a partial match on the template name.
   * 
   * @example
   * ECS CPU usage alert template
   */
  templateName?: string;
  /**
   * @remarks
   * The UUID of the template. If this parameter is not empty, an exact query is performed based on the UUID, and other filter and pagination conditions are ignored. Only templates that you have permissions to read are returned, and a maximum of one result is returned.
   * 
   * @example
   * template-2a5f9e12-9e4c-4eb4-96e5-22f64e46b213
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      alertType: 'alertType',
      datasource: 'datasource',
      filterBody: 'filterBody',
      isSystem: 'isSystem',
      label: 'label',
      labels: 'labels',
      lang: 'lang',
      maxResults: 'maxResults',
      namespace: 'namespace',
      nextToken: 'nextToken',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      productCategory: 'productCategory',
      resourceGroupId: 'resourceGroupId',
      scenes: 'scenes',
      schemaVersion: 'schemaVersion',
      subType: 'subType',
      tags: 'tags',
      templateName: 'templateName',
      uuid: 'uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertType: 'string',
      datasource: 'string',
      filterBody: 'string',
      isSystem: 'number',
      label: 'string',
      labels: 'string',
      lang: 'string',
      maxResults: 'number',
      namespace: 'string',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      productCategory: 'string',
      resourceGroupId: 'string',
      scenes: 'string',
      schemaVersion: 'string',
      subType: 'string',
      tags: { 'type': 'array', 'itemType': Tag },
      templateName: 'string',
      uuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

