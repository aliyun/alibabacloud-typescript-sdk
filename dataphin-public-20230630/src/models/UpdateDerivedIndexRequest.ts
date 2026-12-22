// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDerivedIndexRequestCommandParents extends $dara.Model {
  /**
   * @remarks
   * Required for each source. Pass the corresponding Parents[].AtomicIndexId returned by GetDerivedIndexOptions. Each source can appear only once. For derived atomic metrics, you must specify the actual source IDs separately.
   * 
   * This parameter is required.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
  /**
   * @remarks
   * You can select at most one business filter for each source. You can only use a BizConditionId from the BizConditions list of the same source. If Parents is provided, leaving this field empty or omitting the source clears its original filter.
   * 
   * @example
   * 223544
   */
  bizConditionId?: number;
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
      bizConditionId: 'BizConditionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
      bizConditionId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDerivedIndexRequestCommandSchedule extends $dara.Model {
  /**
   * @remarks
   * Optional. The cron expression for scheduling the derived metric. It must match the scheduling period set in this request. If the period is not modified, it must match the original period. If omitted, the original expression is retained.
   * 
   * @example
   * 0 0 0 * * ?
   */
  cronExpression?: string;
  /**
   * @remarks
   * Optional. The scheduling period of the derived metric. Valid values:
   * - DAILY: Daily.
   * - HOURLY: Hourly.
   * - MINUTELY: Minutely.
   * When adjusting the period, you must also provide a CronExpression that matches the new period. If omitted, the original period is retained.
   * 
   * @example
   * DAILY
   */
  scheduleIntervalType?: string;
  static names(): { [key: string]: string } {
    return {
      cronExpression: 'CronExpression',
      scheduleIntervalType: 'ScheduleIntervalType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cronExpression: 'string',
      scheduleIntervalType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDerivedIndexRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Optional. The business meaning of the metric. If omitted, the current description is retained. Maximum length: 1,000 characters.
   * 
   * @example
   * Debug c21c3ac0ad
   */
  description?: string;
  /**
   * @remarks
   * Optional. The new Chinese name. If you only modify the Chinese name, you must still provide other required parameters. Maximum length: 128 characters.
   * 
   * @example
   * Update c21c3ac0ad
   */
  displayName?: string;
  /**
   * @remarks
   * Optional. The business definition of the metric, such as "Statistics by actual paid amount of orders, excluding refunds". This field is not used for calculation. Maximum length: 1,000 characters.
   * 
   * @example
   * Definition c21c3ac0ad
   */
  metricDefinition?: string;
  /**
   * @remarks
   * Optional. If omitted, the original filters are retained. If provided, it replaces the filters for all sources. An empty array [] clears all filters, and sources not listed will also have their filters cleared. This does not change dimensions and statistical paths.
   */
  parents?: UpdateDerivedIndexRequestCommandParents[];
  /**
   * @remarks
   * Optional. Updates the existing scheduling configuration as needed. Omitted sub-fields retain their original values. You must provide at least one scheduling field to modify the schedule.
   */
  schedule?: UpdateDerivedIndexRequestCommandSchedule;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      displayName: 'DisplayName',
      metricDefinition: 'MetricDefinition',
      parents: 'Parents',
      schedule: 'Schedule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      displayName: 'string',
      metricDefinition: 'string',
      parents: { 'type': 'array', 'itemType': UpdateDerivedIndexRequestCommandParents },
      schedule: UpdateDerivedIndexRequestCommandSchedule,
    };
  }

  validate() {
    if(Array.isArray(this.parents)) {
      $dara.Model.validateArray(this.parents);
    }
    if(this.schedule && typeof (this.schedule as any).validate === 'function') {
      (this.schedule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDerivedIndexRequest extends $dara.Model {
  /**
   * @remarks
   * Required. Pass this parameter as a JSON object. Specify at least one field to modify. Unspecified fields retain their original values. Example: {"MetricDefinition":"Statistics by actual paid amount"}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: UpdateDerivedIndexRequestCommand;
  /**
   * @remarks
   * Required. The ID of a single automatically calculated derived metric. Obtain this value from Data.Items[].DerivedIndexId in the response of BatchCreateDerivedIndexes or from ListDerivedIndex.
   * 
   * This parameter is required.
   * 
   * @example
   * 223556
   */
  derivedIndexId?: number;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The ID of the operator.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The positive integer ID of the target project. In basic mode, operations are performed in the production environment. In standard mode, operations are performed in the development environment. You do not need to specify the Env parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      command: 'Command',
      derivedIndexId: 'DerivedIndexId',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: UpdateDerivedIndexRequestCommand,
      derivedIndexId: 'number',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
    };
  }

  validate() {
    if(this.command && typeof (this.command as any).validate === 'function') {
      (this.command as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

