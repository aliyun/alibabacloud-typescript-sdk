// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAlertRuleShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the alert rule. This parameter is required. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The ID of the alert rule to update. You can obtain the ID from the PagingInfo.AlertRules[].Id parameter returned by the [ListAlertRules](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListAlertRules) operation.
   * 
   * @example
   * 105412
   */
  id?: number;
  /**
   * @remarks
   * The name of the alert rule. This parameter is required.
   * 
   * @example
   * collection_name
   */
  name?: string;
  /**
   * @remarks
   * The alert notification configuration.
   */
  notificationShrink?: string;
  /**
   * @remarks
   * The UID of the Alibaba Cloud account of the alert rule owner. This parameter is required.
   * 
   * @example
   * 193379****
   */
  owner?: string;
  /**
   * @remarks
   * The condition that triggers the alert. This parameter is required.
   */
  triggerConditionShrink?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      id: 'Id',
      name: 'Name',
      notificationShrink: 'Notification',
      owner: 'Owner',
      triggerConditionShrink: 'TriggerCondition',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      id: 'number',
      name: 'string',
      notificationShrink: 'string',
      owner: 'string',
      triggerConditionShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

