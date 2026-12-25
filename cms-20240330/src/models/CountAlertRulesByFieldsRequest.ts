// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleLabelFilter } from "./AlertRuleLabelFilter";
import { AlertRuleNotificationFilter } from "./AlertRuleNotificationFilter";


export class CountAlertRulesByFieldsRequest extends $dara.Model {
  /**
   * @remarks
   * The business source, which is the monitoring type. The valid values are the same as the app codes in CloudMonitor 2.0.
   * 
   * @example
   * CMS_ENT
   */
  bizSource?: string;
  /**
   * @remarks
   * Filters alert rules by data source type. For example, `ENTITY_DS` indicates an entity data source.
   * 
   * @example
   * ENTITY_DS
   */
  datasourceType?: string;
  /**
   * @remarks
   * The keyword contained in the display name of the rule.
   * 
   * @example
   * Container
   */
  displayNameKeyWord?: string;
  /**
   * @remarks
   * Specifies whether the rule is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The names of the fields used for aggregation. Valid values: status, level, workspace, enabled, and bizSource.
   */
  fieldList?: string[];
  /**
   * @remarks
   * The filter condition for rule tags.
   */
  labelFilter?: AlertRuleLabelFilter;
  /**
   * @remarks
   * The filter list for notification recipients.
   */
  notificationFilter?: AlertRuleNotificationFilter;
  /**
   * @remarks
   * Filters alert rules by the scope of monitored resources. A value of `true` includes only rules that monitor all resources. A value of `false` includes only rules that monitor specific resources, and you must also specify observeResourceInstanceId. If observeResourceInstanceId is specified, this parameter is processed as `false`.
   */
  observeResourceGlobalScope?: boolean;
  /**
   * @remarks
   * Filters alert rules by resource instance ID. If specified, only rules that do not monitor all resources and include this ID in the monitored resource list are included in the statistics.
   * 
   * @example
   * pc-j6ca1b2c3d4e5f6g7
   */
  observeResourceInstanceId?: string;
  /**
   * @remarks
   * Filters alert rules by the type of monitored resources. For example, `acs.polardb.cluster` indicates a PolarDB cluster.
   * 
   * @example
   * acs.polardb.cluster
   */
  observeResourceType?: string;
  /**
   * @remarks
   * Filters alert rules by the configured severity levels. Valid values: `CRITICAL`, `ERROR`, `WARNING`, and `INFO`. Separate multiple levels with commas (`,`). Rules that match any of the specified levels are included in the statistics.
   * 
   * @example
   * CRITICAL,ERROR
   */
  severityLevels?: string;
  /**
   * @remarks
   * The status used to filter alert rules. Valid values: OK, ALARM, and NODATA.
   * 
   * @example
   * Ok
   */
  status?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * @example
   * workspace-test
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      bizSource: 'bizSource',
      datasourceType: 'datasourceType',
      displayNameKeyWord: 'displayNameKeyWord',
      enabled: 'enabled',
      fieldList: 'fieldList',
      labelFilter: 'labelFilter',
      notificationFilter: 'notificationFilter',
      observeResourceGlobalScope: 'observeResourceGlobalScope',
      observeResourceInstanceId: 'observeResourceInstanceId',
      observeResourceType: 'observeResourceType',
      severityLevels: 'severityLevels',
      status: 'status',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizSource: 'string',
      datasourceType: 'string',
      displayNameKeyWord: 'string',
      enabled: 'boolean',
      fieldList: { 'type': 'array', 'itemType': 'string' },
      labelFilter: AlertRuleLabelFilter,
      notificationFilter: AlertRuleNotificationFilter,
      observeResourceGlobalScope: 'boolean',
      observeResourceInstanceId: 'string',
      observeResourceType: 'string',
      severityLevels: 'string',
      status: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.fieldList)) {
      $dara.Model.validateArray(this.fieldList);
    }
    if(this.labelFilter && typeof (this.labelFilter as any).validate === 'function') {
      (this.labelFilter as any).validate();
    }
    if(this.notificationFilter && typeof (this.notificationFilter as any).validate === 'function') {
      (this.notificationFilter as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

