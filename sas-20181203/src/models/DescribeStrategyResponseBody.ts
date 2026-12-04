// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeStrategyResponseBodyStrategiesConfigTargets extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the strategy applies to the asset group. Valid values:
   * 
   * - **add**: The strategy applies to the asset group.
   * - **del**: The strategy does not apply to the asset group.
   * 
   * @example
   * add
   */
  flag?: string;
  /**
   * @remarks
   * The group ID or UUID of the asset to which the strategy applies.
   * 
   * @example
   * 10099713
   */
  target?: string;
  /**
   * @remarks
   * The method used to add the assets to which the strategy applies. Valid values:
   * 
   * - **groupId**: Add by asset group.
   * - **uuid**: Add by individual asset.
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
   * The information about the assets to which the strategy applies.
   */
  configTargets?: DescribeStrategyResponseBodyStrategiesConfigTargets[];
  /**
   * @remarks
   * The type of the strategy. Valid values:
   * 
   * - **common**: standard strategy
   * - **custom**: custom strategy
   * 
   * @example
   * custom
   */
  customType?: string;
  /**
   * @remarks
   * The cycle of the baseline check. Valid values:
   * 
   * - **1**: every 1 day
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
   * The number of assets to which the strategy applies.
   * 
   * @example
   * 50
   */
  ecsCount?: number;
  /**
   * @remarks
   * The end time of the baseline check strategy execution. The format is HH:mm:ss.
   * 
   * @example
   * 03:00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The execution status of the baseline check strategy. Valid values:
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
   * - **Schedule**: Triggered by a periodic scheduled task.
   * - **Manual**: Triggered manually.
   * 
   * @example
   * Manual
   */
  executionType?: string;
  /**
   * @remarks
   * The ID of the strategy.
   * 
   * @example
   * 8164248
   */
  id?: number;
  /**
   * @remarks
   * The name of the strategy.
   * 
   * @example
   * text2
   */
  name?: string;
  /**
   * @remarks
   * The percentage of baselines with risks detected by the baseline check strategy.
   * 
   * @example
   * 0
   */
  passRate?: number;
  /**
   * @remarks
   * The check progress of the baselines being checked. This parameter is returned only when ExecStatus is set to 2.
   * 
   * @example
   * 50%
   */
  percent?: string;
  /**
   * @remarks
   * The number of assets for which the baseline check is completed.
   * 
   * @example
   * 20
   */
  processRate?: number;
  /**
   * @remarks
   * The number of baseline check items included in the strategy.
   * 
   * @example
   * 23
   */
  riskCount?: number;
  /**
   * @remarks
   * The start time of the baseline check strategy execution. The format is HH:mm:ss.
   * 
   * @example
   * 00:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The source type of the strategy. Valid values:
   * 
   * - **1**: System-provided strategy. This is the default baseline check strategy executed by Security Center.
   * - **2**: User-added strategy. This includes standard and custom strategies created by users.
   * 
   * @example
   * 2
   */
  type?: number;
  /**
   * @remarks
   * The last modification time of the baseline check strategy. The value is a UNIX timestamp in milliseconds.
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
   * The ID of the request. The ID is generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 75C127E6-76CD-59A7-B6E4-1CBBDC98F2EB
   */
  requestId?: string;
  /**
   * @remarks
   * The details of the strategies.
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

