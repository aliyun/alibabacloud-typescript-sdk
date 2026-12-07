// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCheckConfigsResponseBodyCheckConfigs extends $dara.Model {
  /**
   * @remarks
   * The number of check items.
   * 
   * @example
   * 100
   */
  checkItemCount?: number;
  /**
   * @remarks
   * The number of associated cloud services.
   * 
   * @example
   * 100
   */
  cloudProductCount?: number;
  /**
   * @remarks
   * The policy ID.
   * 
   * @example
   * 90b6d732-8fe2-4bac-980f-xxxxxxx
   */
  configId?: string;
  /**
   * @remarks
   * The specific days of the month for monthly reminders. Valid values: 1 to 31.
   * 
   * @example
   * [1,2]
   */
  daysOfMonth?: number[];
  /**
   * @remarks
   * The check cycle. You can specify multiple days, separated by commas. Valid values:
   * 
   * - **1**: Monday.
   * - **2**: Tuesday.
   * - **3**: Wednesday.
   * - **4**: Thursday.
   * - **5**: Friday.
   * - **6**: Saturday.
   * - **7**: Sunday.
   * 
   * @example
   * 1,4
   */
  daysOfWeek?: number[];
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
   * The end time of the check. The value is the hour of the day (on the hour, 0 to 24). Valid values:
   * 
   * - **6**: The check ends between 00:00 and 06:00.
   * - **12**: The check ends between 06:00 and 12:00.
   * - **18**: The check ends between 12:00 and 18:00.
   * - **24**: The check ends between 18:00 and 24:00.
   * 
   * @example
   * 6
   */
  endTime?: number;
  /**
   * @remarks
   * The end time of policy execution. Unit: seconds.
   * 
   * @example
   * 86399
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
   * 6HOURLY
   */
  frequency?: string;
  /**
   * @remarks
   * The creation time. Unit: milliseconds.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 1794559186000
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * The modification time. Unit: milliseconds.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 1796265447000
   */
  gmtModifiedTime?: string;
  /**
   * @remarks
   * Specifies whether the policy is the default policy.
   * 
   * @example
   * true
   */
  isDefault?: boolean;
  /**
   * @remarks
   * The start time of the check. The value is the hour of the day (on the hour, 0 to 23). Valid values:
   * 
   * - **0**: The check starts between 00:00 and 06:00.
   * - **6**: The check starts between 06:00 and 12:00.
   * - **12**: The check starts between 12:00 and 18:00.
   * - **18**: The check starts between 18:00 and 24:00.
   * 
   * @example
   * 0
   */
  startTime?: number;
  /**
   * @remarks
   * The start time of policy execution. Unit: seconds.
   * 
   * @example
   * 86399
   */
  startTimeSeconds?: number;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * default
   */
  strategyName?: string;
  /**
   * @remarks
   * Do not specify this parameter.
   * 
   * @example
   * user
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      checkItemCount: 'CheckItemCount',
      cloudProductCount: 'CloudProductCount',
      configId: 'ConfigId',
      daysOfMonth: 'DaysOfMonth',
      daysOfWeek: 'DaysOfWeek',
      enableAutoCheck: 'EnableAutoCheck',
      endTime: 'EndTime',
      endTimeSeconds: 'EndTimeSeconds',
      frequency: 'Frequency',
      gmtCreateTime: 'GmtCreateTime',
      gmtModifiedTime: 'GmtModifiedTime',
      isDefault: 'IsDefault',
      startTime: 'StartTime',
      startTimeSeconds: 'StartTimeSeconds',
      strategyName: 'StrategyName',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkItemCount: 'number',
      cloudProductCount: 'number',
      configId: 'string',
      daysOfMonth: { 'type': 'array', 'itemType': 'number' },
      daysOfWeek: { 'type': 'array', 'itemType': 'number' },
      enableAutoCheck: 'boolean',
      endTime: 'number',
      endTimeSeconds: 'number',
      frequency: 'string',
      gmtCreateTime: 'string',
      gmtModifiedTime: 'string',
      isDefault: 'boolean',
      startTime: 'number',
      startTimeSeconds: 'number',
      strategyName: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.daysOfMonth)) {
      $dara.Model.validateArray(this.daysOfMonth);
    }
    if(Array.isArray(this.daysOfWeek)) {
      $dara.Model.validateArray(this.daysOfWeek);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCheckConfigsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The collection of check policies.
   */
  checkConfigs?: ListCheckConfigsResponseBodyCheckConfigs[];
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 7BC55C8F-226E-5AF5-9A2C-2EC43864****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 20
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      checkConfigs: 'CheckConfigs',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkConfigs: { 'type': 'array', 'itemType': ListCheckConfigsResponseBodyCheckConfigs },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.checkConfigs)) {
      $dara.Model.validateArray(this.checkConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

