// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCheckConfigShrinkRequestAddedCheck extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the check item ID.
   * 
   * @example
   * 3
   */
  checkId?: number;
  /**
   * @remarks
   * The section ID of the check item.
   * 
   * @example
   * 513
   */
  sectionId?: number;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      sectionId: 'SectionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      sectionId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCheckConfigShrinkRequestRemovedCheck extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the check item ID.
   * 
   * @example
   * 3
   */
  checkId?: number;
  /**
   * @remarks
   * The section ID of the check item.
   * 
   * @example
   * 513
   */
  sectionId?: number;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      sectionId: 'SectionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      sectionId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCheckConfigShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of check items added to the policy.
   * 
   * @example
   * [{"CheckId":"3","SectionId":513}]
   */
  addedCheck?: CreateCheckConfigShrinkRequestAddedCheck[];
  /**
   * @remarks
   * Configures the check policy by using the specified regulation IDs.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the regulation IDs. If the ConfigStandardIds parameter is configured, this parameter does not take effect.
   */
  configRequirementIdsShrink?: string;
  /**
   * @remarks
   * Configures the check policy by using the specified standard IDs.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the standard IDs.
   * 
   * @example
   * {"AddIds":[17,20,5,2,9]}
   */
  configStandardIdsShrink?: string;
  /**
   * @remarks
   * The execution time in a cycle. The value indicates the day of the week.
   * 
   * @example
   * [1, 2, 3, 4, 5]
   */
  cycleDays?: number[];
  /**
   * @remarks
   * The specific days of the month for reminders. Valid values: 1 to 31.
   * 
   * @example
   * [1,2]
   */
  daysOfMonth?: number[];
  /**
   * @remarks
   * Specifies whether to check new check items by default when new check items are added to the selected regulations. Valid values:
   * 
   * - **true**: Enabled.
   * - **false**: Disabled.
   * 
   * @example
   * false
   */
  enableAddCheck?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic periodic detection. Valid values:
   * 
   * - **true**: Enabled.
   * - **false**: Disabled.
   * 
   * @example
   * true
   */
  enableAutoCheck?: boolean;
  /**
   * @remarks
   * The timestamp of the end time. Unit: milliseconds.
   * 
   * > The interval between the start timestamp and the end timestamp cannot exceed **7** days.
   * 
   * @example
   * 12
   */
  endTime?: number;
  /**
   * @remarks
   * The end time of the policy execution.
   * 
   * @example
   * 32399
   */
  endTimeSeconds?: number;
  /**
   * @remarks
   * The frequency type. Valid values:
   * - DAILY: Daily.
   * - WEEKLY: Weekly.
   * - MONTHLY: Monthly.
   * - 6HOURLY: Every 6 hours.
   * 
   * @example
   * DAILY
   */
  frequency?: string;
  /**
   * @remarks
   * The list of check items removed from the policy.
   * 
   * @example
   * [{"CheckId":"3","SectionId":513}]
   */
  removedCheck?: CreateCheckConfigShrinkRequestRemovedCheck[];
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 1766185894104xxx
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The timestamp of the start time. Unit: milliseconds.
   * 
   * > The interval between the start timestamp and the end timestamp cannot exceed **7** days.
   * 
   * @example
   * 6
   */
  startTime?: number;
  /**
   * @remarks
   * The start time of the policy execution.
   * 
   * @example
   * 25200
   */
  startTimeSeconds?: number;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * Custom baseline policy
   */
  strategyName?: string;
  /**
   * @remarks
   * Specifies whether to use the automatically generated system configuration. Valid values:
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  systemConfig?: boolean;
  /**
   * @remarks
   * This parameter is not required.
   * 
   * @example
   * user
   */
  type?: string;
  /**
   * @remarks
   * The list of cloud service providers.
   * 
   * @example
   * ["ALIYUN"]
   */
  vendors?: string[];
  static names(): { [key: string]: string } {
    return {
      addedCheck: 'AddedCheck',
      configRequirementIdsShrink: 'ConfigRequirementIds',
      configStandardIdsShrink: 'ConfigStandardIds',
      cycleDays: 'CycleDays',
      daysOfMonth: 'DaysOfMonth',
      enableAddCheck: 'EnableAddCheck',
      enableAutoCheck: 'EnableAutoCheck',
      endTime: 'EndTime',
      endTimeSeconds: 'EndTimeSeconds',
      frequency: 'Frequency',
      removedCheck: 'RemovedCheck',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      startTime: 'StartTime',
      startTimeSeconds: 'StartTimeSeconds',
      strategyName: 'StrategyName',
      systemConfig: 'SystemConfig',
      type: 'Type',
      vendors: 'Vendors',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addedCheck: { 'type': 'array', 'itemType': CreateCheckConfigShrinkRequestAddedCheck },
      configRequirementIdsShrink: 'string',
      configStandardIdsShrink: 'string',
      cycleDays: { 'type': 'array', 'itemType': 'number' },
      daysOfMonth: { 'type': 'array', 'itemType': 'number' },
      enableAddCheck: 'boolean',
      enableAutoCheck: 'boolean',
      endTime: 'number',
      endTimeSeconds: 'number',
      frequency: 'string',
      removedCheck: { 'type': 'array', 'itemType': CreateCheckConfigShrinkRequestRemovedCheck },
      resourceDirectoryAccountId: 'number',
      startTime: 'number',
      startTimeSeconds: 'number',
      strategyName: 'string',
      systemConfig: 'boolean',
      type: 'string',
      vendors: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.addedCheck)) {
      $dara.Model.validateArray(this.addedCheck);
    }
    if(Array.isArray(this.cycleDays)) {
      $dara.Model.validateArray(this.cycleDays);
    }
    if(Array.isArray(this.daysOfMonth)) {
      $dara.Model.validateArray(this.daysOfMonth);
    }
    if(Array.isArray(this.removedCheck)) {
      $dara.Model.validateArray(this.removedCheck);
    }
    if(Array.isArray(this.vendors)) {
      $dara.Model.validateArray(this.vendors);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

