// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAtomicIndexRequestCommandLogics extends $dara.Model {
  /**
   * @remarks
   * Required. The calculation expression based on the source field of this item, such as SUM(amount). Do not pass a complete SELECT statement.
   * 
   * This parameter is required.
   * 
   * @example
   * COUNT(rpc_amount)
   */
  expression?: string;
  /**
   * @remarks
   * Required for each calculation logic. Pass the Boolean value true or false to specify whether the result can be accumulated. Do not omit this parameter instead of passing false.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  isAccSum?: boolean;
  /**
   * @remarks
   * Required. For a business object, select its associated dimension table. For a business activity, select its associated fact table. Pass the ID of a submitted logical table that you have view permissions for. Configure one logic for each time granularity. Streaming tables are not supported.
   * 
   * This parameter is required.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * Optional for event fact tables. Required for process fact tables. Pass the ID of the submitted event time field of the table. Required for dimension tables and snapshot fact tables. Pass the ID of the statistical period identifier field, and specify TimeFormat.
   * 
   * @example
   * 223393
   */
  timeColumnId?: number;
  /**
   * @remarks
   * Required for dimension tables and snapshot fact tables. Specify the time format consistent with the data in TimeColumnId, such as yyyyMMdd. Optional for event and process fact tables.
   * 
   * @example
   * yyyy-MM-dd HH:mm:ss
   */
  timeFormat?: string;
  static names(): { [key: string]: string } {
    return {
      expression: 'Expression',
      isAccSum: 'IsAccSum',
      modelId: 'ModelId',
      timeColumnId: 'TimeColumnId',
      timeFormat: 'TimeFormat',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expression: 'string',
      isAccSum: 'boolean',
      modelId: 'number',
      timeColumnId: 'number',
      timeFormat: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateAtomicIndexRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Optional. Cannot be blank if specified. The data type of the metric result, such as BIGINT or DOUBLE. It must match the calculation result and the project engine.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * Optional. The business meaning. If omitted, the current description is retained.
   * 
   * @example
   * c21c3ac0aa
   */
  description?: string;
  /**
   * @remarks
   * Optional. The new Chinese name. If you only modify the Chinese name, you must still retain other required parameters.
   * 
   * @example
   * Edit c21c3ac0aa
   */
  displayName?: string;
  /**
   * @remarks
   * Optional. If omitted, the original value is retained. If provided, it must be non-empty and completely replace the logic for each time granularity. Configure each time granularity only once. You must specify IsAccSum for each item, including false.
   */
  logics?: UpdateAtomicIndexRequestCommandLogics[];
  /**
   * @remarks
   * Optional. The business caliber description of the metric, such as "Statistics based on the actual paid amount of orders, excluding refunds". It is not used for calculation.
   * 
   * @example
   * Count the number of records with non-null joint debugging amounts
   */
  metricDefinition?: string;
  static names(): { [key: string]: string } {
    return {
      dataType: 'DataType',
      description: 'Description',
      displayName: 'DisplayName',
      logics: 'Logics',
      metricDefinition: 'MetricDefinition',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataType: 'string',
      description: 'string',
      displayName: 'string',
      logics: { 'type': 'array', 'itemType': UpdateAtomicIndexRequestCommandLogics },
      metricDefinition: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.logics)) {
      $dara.Model.validateArray(this.logics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateAtomicIndexRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the native atomic metric returned by CreateAtomicIndex.
   * 
   * This parameter is required.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
  /**
   * @remarks
   * Required. Pass the value as a JSON object. Specify at least one item to be modified. Unpassed fields retain their original values. The following example uses an event fact table. Example: {"Logics":[{"ModelId":301,"Expression":"SUM(net_amount)","IsAccSum":true}]}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: UpdateAtomicIndexRequestCommand;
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
   * Required. The positive integer ID of the target project. In Basic mode, operations are performed in the production environment. In Standard mode, operations are performed in the development environment. You do not need to pass the Env parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
      command: 'Command',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
      command: UpdateAtomicIndexRequestCommand,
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

