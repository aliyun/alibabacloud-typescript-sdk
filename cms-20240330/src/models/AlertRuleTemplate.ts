// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Tag } from "./Tag";


export class AlertRuleTemplate extends $dara.Model {
  /**
   * @remarks
   * The alert type.
   * 
   * @example
   * METRIC_SET
   */
  alertType?: string;
  /**
   * @remarks
   * The number of applied rules.
   * 
   * @example
   * 5
   */
  applyCount?: number;
  /**
   * @remarks
   * The business type.
   * 
   * @example
   * ALERT
   */
  bizType?: string;
  /**
   * @remarks
   * The data source (JSON string).
   * 
   * @example
   * {"type":"SLS","project":"my-project"}
   */
  datasource?: string;
  /**
   * @remarks
   * The template description.
   * 
   * @example
   * Triggers an alert when the CPU utilization of an ECS instance exceeds the threshold
   */
  description?: string;
  /**
   * @remarks
   * The creation time (UNIX timestamp in milliseconds).
   * 
   * @example
   * 1700000000000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The last modification time (UNIX timestamp in milliseconds).
   * 
   * @example
   * 1700000000000
   */
  gmtModified?: number;
  /**
   * @remarks
   * The template ID.
   * 
   * @example
   * 1001
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether the template is a system template. Valid values: 1: Yes. 0: No.
   * 
   * @example
   * 1
   */
  isSystem?: number;
  /**
   * @remarks
   * The labels (JSON string).
   * 
   * @example
   * {"env":"prod","team":"ops"}
   */
  labels?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * @example
   * acs_ecs_dashboard
   */
  namespace?: string;
  /**
   * @remarks
   * The cloud service category.
   * 
   * @example
   * ecs
   */
  productCategory?: string;
  /**
   * @remarks
   * The resource group to which the custom v2 template belongs, projected from labels. This field is not returned for system or runbook templates.
   * 
   * @example
   * rg-example
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The rule configurations (JSON string).
   * 
   * @example
   * {"threshold":80,"duration":60}
   */
  ruleConfigs?: string;
  /**
   * @remarks
   * The applicable scenarios.
   * 
   * @example
   * ECS
   */
  scenes?: string;
  /**
   * @remarks
   * The schema version.
   * 
   * @example
   * 1.0
   */
  schemaVersion?: string;
  /**
   * @remarks
   * The source type.
   * 
   * @example
   * SYSTEM
   */
  sourceType?: string;
  /**
   * @remarks
   * The template status. Valid values: 1: Enabled. 0: Disabled.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The subtype.
   * 
   * @example
   * THRESHOLD
   */
  subType?: string;
  /**
   * @remarks
   * The user tags for custom v2 templates, projected from labels. This field does not include tags with the _ prefix or acs:rm:rgId. This field is not returned for system or runbook templates.
   */
  tags?: Tag[];
  /**
   * @remarks
   * The template name.
   * 
   * @example
   * ECS CPU utilization alert template
   */
  templateName?: string;
  /**
   * @remarks
   * The ID of the owner user.
   * 
   * @example
   * 1234567890
   */
  userId?: string;
  /**
   * @remarks
   * The template UUID.
   * 
   * @example
   * a1b2c3d4-e5f6-7890-abcd-ef1234567890
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      alertType: 'alertType',
      applyCount: 'applyCount',
      bizType: 'bizType',
      datasource: 'datasource',
      description: 'description',
      gmtCreate: 'gmtCreate',
      gmtModified: 'gmtModified',
      id: 'id',
      isSystem: 'isSystem',
      labels: 'labels',
      namespace: 'namespace',
      productCategory: 'productCategory',
      resourceGroupId: 'resourceGroupId',
      ruleConfigs: 'ruleConfigs',
      scenes: 'scenes',
      schemaVersion: 'schemaVersion',
      sourceType: 'sourceType',
      status: 'status',
      subType: 'subType',
      tags: 'tags',
      templateName: 'templateName',
      userId: 'userId',
      uuid: 'uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertType: 'string',
      applyCount: 'number',
      bizType: 'string',
      datasource: 'string',
      description: 'string',
      gmtCreate: 'number',
      gmtModified: 'number',
      id: 'number',
      isSystem: 'number',
      labels: 'string',
      namespace: 'string',
      productCategory: 'string',
      resourceGroupId: 'string',
      ruleConfigs: 'string',
      scenes: 'string',
      schemaVersion: 'string',
      sourceType: 'string',
      status: 'number',
      subType: 'string',
      tags: { 'type': 'array', 'itemType': Tag },
      templateName: 'string',
      userId: 'string',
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

