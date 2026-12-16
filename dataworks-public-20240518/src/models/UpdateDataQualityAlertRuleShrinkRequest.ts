// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDataQualityAlertRuleShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The alert condition of the data quality monitoring alert rule.
   * 
   * @example
   * results.any { r -> r.status == \"fail\" && r.rule.severity == \"High\" }
   */
  condition?: string;
  /**
   * @remarks
   * The ID of the data quality monitoring alert rule. You can obtain the ID from the `PageInfo.DataQualityAlertRules[].Id` parameter returned by the [ListDataQualityAlertRules](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataQualityAlertRules) operation.
   * 
   * @example
   * 105412
   */
  id?: number;
  /**
   * @remarks
   * The alert notification configuration.
   */
  notificationShrink?: string;
  /**
   * @remarks
   * The ID of the DataWorks workspace.
   * 
   * @example
   * 1000
   */
  projectId?: number;
  /**
   * @remarks
   * The target of the data quality monitoring alert rule.
   */
  targetShrink?: string;
  static names(): { [key: string]: string } {
    return {
      condition: 'Condition',
      id: 'Id',
      notificationShrink: 'Notification',
      projectId: 'ProjectId',
      targetShrink: 'Target',
    };
  }

  static types(): { [key: string]: any } {
    return {
      condition: 'string',
      id: 'number',
      notificationShrink: 'string',
      projectId: 'number',
      targetShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

