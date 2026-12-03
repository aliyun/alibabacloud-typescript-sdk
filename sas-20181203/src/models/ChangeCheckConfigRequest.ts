// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeCheckConfigRequestAddedCheck extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the check item ID.
   * 
   * @example
   * 5
   */
  checkId?: number;
  /**
   * @remarks
   * The section ID of the check item.
   * 
   * @example
   * 69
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

export class ChangeCheckConfigRequestConfigRequirementIds extends $dara.Model {
  /**
   * @remarks
   * The list of requirement IDs to be added to the policy.
   */
  addIds?: number[];
  /**
   * @remarks
   * The list of requirement IDs to be removed from the policy.
   */
  removeIds?: number[];
  static names(): { [key: string]: string } {
    return {
      addIds: 'AddIds',
      removeIds: 'RemoveIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addIds: { 'type': 'array', 'itemType': 'number' },
      removeIds: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.addIds)) {
      $dara.Model.validateArray(this.addIds);
    }
    if(Array.isArray(this.removeIds)) {
      $dara.Model.validateArray(this.removeIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChangeCheckConfigRequestConfigStandardIds extends $dara.Model {
  /**
   * @remarks
   * The list of standard IDs to be added to the policy.
   */
  addIds?: number[];
  /**
   * @remarks
   * The list of standard IDs to be removed from the policy.
   */
  removeIds?: number[];
  static names(): { [key: string]: string } {
    return {
      addIds: 'AddIds',
      removeIds: 'RemoveIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addIds: { 'type': 'array', 'itemType': 'number' },
      removeIds: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.addIds)) {
      $dara.Model.validateArray(this.addIds);
    }
    if(Array.isArray(this.removeIds)) {
      $dara.Model.validateArray(this.removeIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChangeCheckConfigRequestRemovedCheck extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the check item ID.
   * 
   * @example
   * 19
   */
  checkId?: number;
  /**
   * @remarks
   * The section ID of the check item.
   * 
   * @example
   * 69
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

export class ChangeCheckConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The list of check items to be added to the policy.
   * <notice> If the ConfigStandardIds or ConfigRequirementIds parameter is configured, this parameter does not take effect. </notice>
   */
  addedCheck?: ChangeCheckConfigRequestAddedCheck[];
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You must use different tokens for different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * The policy ID.
   * 
   * @example
   * 22222f91-57af-4907-87f1-f9046da*****
   */
  configId?: string;
  /**
   * @remarks
   * Configures the check policy by using the IDs of the passed requirements.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the requirement IDs. If the ConfigStandardIds parameter is configured, this parameter does not take effect.
   */
  configRequirementIds?: ChangeCheckConfigRequestConfigRequirementIds;
  /**
   * @remarks
   * Configures the check policy by using the IDs of the passed standards.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the standard IDs.
   */
  configStandardIds?: ChangeCheckConfigRequestConfigStandardIds;
  /**
   * @remarks
   * The field configuration. Valid values:
   * 
   * - **all**: Add all check items.
   * 
   * @example
   * all
   */
  configure?: string;
  /**
   * @remarks
   * The periodic check time.
   */
  cycleDays?: number[];
  /**
   * @remarks
   * The list of days of the month when the policy cycle is set to monthly.
   */
  daysOfMonth?: number[];
  /**
   * @remarks
   * Specifies whether to only precheck the request. A value of true indicates that only the request is checked and no actual operations are performed. A value of false indicates that the request is normally executed. Default value: false.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies whether to check new check items by default when new check items are added to the selected requirements. Valid values:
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
   * Specifies whether to enable automatic periodic checks. Valid values:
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
   * The end time of the check time period, which indicates the hour of the day. The start time and end time can only be selected from the following time intervals. Valid values: 6, 12, 18, and 24.
   * 
   * - **0 to 6**: If the start time is 0, the end time must be set to 6 on the same day.
   * - **6 to 12**: If the start time is 6, the end time must be set to 12 on the same day.
   * - **12 to 18**: If the start time is 12, the end time must be set to 18 on the same day.
   * - **18 to 24**: If the start time is 18, the end time must be set to 24 on the same day.
   * 
   * @example
   * 6
   */
  endTime?: number;
  /**
   * @remarks
   * The end time of policy execution.
   * 
   * @example
   * 32399
   */
  endTimeSeconds?: number;
  /**
   * @remarks
   * The frequency type. Valid values: DAILY, WEEKLY, MONTHLY, and 6HOURLY (every 6 hours).
   * 
   * @example
   * DAILY
   */
  frequency?: string;
  /**
   * @remarks
   * The region of the Security Center instance. Valid values:
   * 
   * - **cn-hangzhou**: Center
   * - **ap-southeast-1**: Singapore
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The list of check items to be removed from the policy.
   * <notice> If the ConfigStandardIds or ConfigRequirementIds parameter is configured, this parameter does not take effect. </notice>
   */
  removedCheck?: ChangeCheckConfigRequestRemovedCheck[];
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 1232428423234****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * This parameter is deprecated and can be ignored.
   */
  standardIds?: number[];
  /**
   * @remarks
   * The start time of the check time period, which indicates the hour of the day. The start time and end time can only be selected from the following time intervals. Valid values: 0, 6, 12, and 18.
   * 
   * - **0 to 6**: If the start time is 0, the end time must be set to 6 on the same day.
   * - **6 to 12**: If the start time is 6, the end time must be set to 12 on the same day.
   * - **12 to 18**: If the start time is 12, the end time must be set to 18 on the same day.
   * - **18 to 24**: If the start time is 18, the end time must be set to 24 on the same day.
   * 
   * @example
   * 0
   */
  startTime?: number;
  /**
   * @remarks
   * The start time of policy execution.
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
   * sas-demo-strategy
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
   * The list of cloud service providers.
   */
  vendors?: string[];
  static names(): { [key: string]: string } {
    return {
      addedCheck: 'AddedCheck',
      clientToken: 'ClientToken',
      configId: 'ConfigId',
      configRequirementIds: 'ConfigRequirementIds',
      configStandardIds: 'ConfigStandardIds',
      configure: 'Configure',
      cycleDays: 'CycleDays',
      daysOfMonth: 'DaysOfMonth',
      dryRun: 'DryRun',
      enableAddCheck: 'EnableAddCheck',
      enableAutoCheck: 'EnableAutoCheck',
      endTime: 'EndTime',
      endTimeSeconds: 'EndTimeSeconds',
      frequency: 'Frequency',
      regionId: 'RegionId',
      removedCheck: 'RemovedCheck',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      standardIds: 'StandardIds',
      startTime: 'StartTime',
      startTimeSeconds: 'StartTimeSeconds',
      strategyName: 'StrategyName',
      systemConfig: 'SystemConfig',
      vendors: 'Vendors',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addedCheck: { 'type': 'array', 'itemType': ChangeCheckConfigRequestAddedCheck },
      clientToken: 'string',
      configId: 'string',
      configRequirementIds: ChangeCheckConfigRequestConfigRequirementIds,
      configStandardIds: ChangeCheckConfigRequestConfigStandardIds,
      configure: 'string',
      cycleDays: { 'type': 'array', 'itemType': 'number' },
      daysOfMonth: { 'type': 'array', 'itemType': 'number' },
      dryRun: 'boolean',
      enableAddCheck: 'boolean',
      enableAutoCheck: 'boolean',
      endTime: 'number',
      endTimeSeconds: 'number',
      frequency: 'string',
      regionId: 'string',
      removedCheck: { 'type': 'array', 'itemType': ChangeCheckConfigRequestRemovedCheck },
      resourceDirectoryAccountId: 'number',
      standardIds: { 'type': 'array', 'itemType': 'number' },
      startTime: 'number',
      startTimeSeconds: 'number',
      strategyName: 'string',
      systemConfig: 'boolean',
      vendors: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.addedCheck)) {
      $dara.Model.validateArray(this.addedCheck);
    }
    if(this.configRequirementIds && typeof (this.configRequirementIds as any).validate === 'function') {
      (this.configRequirementIds as any).validate();
    }
    if(this.configStandardIds && typeof (this.configStandardIds as any).validate === 'function') {
      (this.configStandardIds as any).validate();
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
    if(Array.isArray(this.standardIds)) {
      $dara.Model.validateArray(this.standardIds);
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

