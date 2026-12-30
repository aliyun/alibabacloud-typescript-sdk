// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Tag } from "./Tag";


export class AlertRuleTemplateBody extends $dara.Model {
  /**
   * @remarks
   * The template description.
   * 
   * @example
   * Alert template for CPU usage consistently exceeding 80%
   */
  description?: string;
  /**
   * @remarks
   * Business-level key-value labels, represented as a JSON object string, such as {"env":"prod"}. The default value is an empty object. An empty string is equivalent to not passing this parameter.
   * 
   * @example
   * {"env":"prod"}
   */
  labels?: string;
  /**
   * @remarks
   * Supported only for custom v2 templates. You can specify a resource group when creating a template, which must be confirmed through pre-authentication. If omitted, it is determined by pre-checks. When updating an existing template, you can only omit this parameter or pass the original resource group. To migrate a resource group, use ChangeResourceGroup. You cannot set or modify the resource group through labels.
   * 
   * @example
   * rg-example
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The rule configuration, represented as a v2 wire JSON object string. The top level must contain datasourceConfig.
   * 
   * @example
   * {"datasourceConfig":{"type":"PROMETHEUS","regionId":"cn-hangzhou"},"queryConfig":{"type":"PROMQL_QUERY","expr":"up == 0"}}
   */
  ruleConfigs?: string;
  /**
   * @remarks
   * Scenario tags, represented as a JSON array string, such as ["Runbook"]. The default value is an empty array. An empty string is equivalent to not passing this parameter.
   * 
   * @example
   * ["Runbook"]
   */
  scenes?: string;
  /**
   * @remarks
   * The schema version of the template. The default value is v2. v1 is rejected by the backend.
   * 
   * @example
   * v2
   */
  schemaVersion?: string;
  /**
   * @remarks
   * The enabling status of the template. Valid values:
   * - 1: Enabled.
   * - 0: Disabled.
   * Default value: 1.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * Supported only for custom v2 templates. If omitted, user tags are not additionally replaced. An empty array clears user tags. A non-empty array replaces the entire set of user tags. If a key has different values in tags and labels, a parameter error is returned. A maximum of 20 tags are allowed. The key and value can be up to 64 characters in length. The key cannot be empty, duplicate, start with an underscore (_), or be acs:rm:rgId. Internal tags and resource group fields are not returned as user tags.
   * 
   * @example
   * [{"key":"env","value":"prod"}]
   */
  tags?: Tag[];
  /**
   * @remarks
   * The template name.
   * 
   * @example
   * prod-cpu-high-template
   */
  templateName?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      labels: 'labels',
      resourceGroupId: 'resourceGroupId',
      ruleConfigs: 'ruleConfigs',
      scenes: 'scenes',
      schemaVersion: 'schemaVersion',
      status: 'status',
      tags: 'tags',
      templateName: 'templateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      labels: 'string',
      resourceGroupId: 'string',
      ruleConfigs: 'string',
      scenes: 'string',
      schemaVersion: 'string',
      status: 'number',
      tags: { 'type': 'array', 'itemType': Tag },
      templateName: 'string',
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

