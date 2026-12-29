// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeStrategyResponseBodyStrategiesConfigTargets extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the policy applies to the asset group. Valid values:
   * 
   * - **add**: The policy applies to the asset group.
   * - **del**: The policy does not apply to the asset group.
   * 
   * @example
   * add
   */
  flag?: string;
  /**
   * @remarks
   * The group ID or UUID of the asset to which the policy applies.
   * 
   * @example
   * 10099713
   */
  target?: string;
  /**
   * @remarks
   * The method used to add the assets to which the policy applies. Valid values:
   * 
   * - **groupId**: added by asset group
   * - **uuid**: added by individual asset
   * 
   * @example
   * groupId
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      flag: 'Flag',
      target: 'Target',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      flag: 'string',
      target: 'string',
      targetType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeStrategyResponseBodyStrategies extends $dara.Model {
  /**
   * @remarks
   * The information about the assets to which the policy applies.
   */
  configTargets?: DescribeStrategyResponseBodyStrategiesConfigTargets[];
  /**
   * @remarks
   * The type of the policy. Valid values:
   * 
   * - **common**: standard policy
   * - **custom**: custom policy
   * 
   * @example
   * custom
   */
  customType?: string;
  /**
   * @remarks
   * The cycle of the baseline check. Valid values:
   * 
   * - **1**: every day
   * - **3**: every 3 days
   * - **7**: every 7 days
   * - 30: every 30 days
   * 
   * @example
   * 1
   */
  cycleDays?: number;
  /**
   * @remarks
   * The start time of the baseline check. Valid values:
   * 
   * - **0**: 00:00 to 06:00
   * - **6**: 06:00 to 12:00
   * - **12**: 12:00 to 18:00
   * - **18**: 18:00 to 24:00
   * 
   * @example
   * 0
   */
  cycleStartTime?: number;
  /**
   * @remarks
   * The number of assets to which the policy applies.
   * 
   * @example
   * 50
   */
  ecsCount?: number;
  /**
   * @remarks
   * The end time of the baseline check policy execution. The format is HH:mm:ss.
   * 
   * @example
   * 03:00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The execution status of the baseline check policy. Valid values:
   * 
   * - **1**: not executed
   * - **2**: executing
   * 
   * @example
   * 1
   */
  execStatus?: number;
  /**
   * @remarks
   * The trigger method of the baseline scan. Valid values:
   * 
   * - **Schedule**: triggered by a periodic scheduled task
   * - **Manual**: triggered manually
   * 
   * @example
   * Manual
   */
  executionType?: string;
  /**
   * @remarks
   * The ID of the policy.
   * 
   * @example
   * 8164248
   */
  id?: number;
  /**
   * @remarks
   * The name of the policy.
   * 
   * @example
   * text2
   */
  name?: string;
  /**
   * @remarks
   * The percentage of baselines with risks detected by the baseline check policy.
   * 
   * @example
   * 0
   */
  passRate?: number;
  /**
   * @remarks
   * The check progress of the baseline. This parameter is returned only when ExecStatus is set to 2.
   * 
   * @example
   * 50%
   */
  percent?: string;
  /**
   * @remarks
   * The number of assets that have completed the baseline check.
   * 
   * @example
   * 20
   */
  processRate?: number;
  /**
   * @remarks
   * The number of baseline check items included in the policy.
   * 
   * @example
   * 23
   */
  riskCount?: number;
  /**
   * @remarks
   * The start time of the baseline check policy execution. The format is HH:mm:ss.
   * 
   * @example
   * 00:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The source type of the policy. Valid values:
   * 
   * - **1**: built-in policy. This is the default baseline check policy executed by Security Center.
   * - **2**: user-added policy. This includes standard policies and custom policies created by users.
   * 
   * @example
   * 2
   */
  type?: number;
  /**
   * @remarks
   * The last modification time of the baseline check policy. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1736218003000
   */
  userModifyTime?: number;
  static names(): { [key: string]: string } {
    return {
      configTargets: 'ConfigTargets',
      customType: 'CustomType',
      cycleDays: 'CycleDays',
      cycleStartTime: 'CycleStartTime',
      ecsCount: 'EcsCount',
      endTime: 'EndTime',
      execStatus: 'ExecStatus',
      executionType: 'ExecutionType',
      id: 'Id',
      name: 'Name',
      passRate: 'PassRate',
      percent: 'Percent',
      processRate: 'ProcessRate',
      riskCount: 'RiskCount',
      startTime: 'StartTime',
      type: 'Type',
      userModifyTime: 'UserModifyTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configTargets: { 'type': 'array', 'itemType': DescribeStrategyResponseBodyStrategiesConfigTargets },
      customType: 'string',
      cycleDays: 'number',
      cycleStartTime: 'number',
      ecsCount: 'number',
      endTime: 'string',
      execStatus: 'number',
      executionType: 'string',
      id: 'number',
      name: 'string',
      passRate: 'number',
      percent: 'string',
      processRate: 'number',
      riskCount: 'number',
      startTime: 'string',
      type: 'number',
      userModifyTime: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.configTargets)) {
      $dara.Model.validateArray(this.configTargets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeStrategyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 75C127E6-76CD-59A7-B6E4-1CBBDC98F2EB
   */
  requestId?: string;
  /**
   * @remarks
   * The details of the policies.
   */
  strategies?: DescribeStrategyResponseBodyStrategies[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      strategies: 'Strategies',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      strategies: { 'type': 'array', 'itemType': DescribeStrategyResponseBodyStrategies },
    };
  }

  validate() {
    if(Array.isArray(this.strategies)) {
      $dara.Model.validateArray(this.strategies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

