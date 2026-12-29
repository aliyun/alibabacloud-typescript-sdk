// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAtomicIndexRequestCommandLogics extends $dara.Model {
  /**
   * @remarks
   * Required. The computing expression based on the source field of this item, such as SUM(amount). Do not pass a complete SELECT statement.
   * 
   * This parameter is required.
   * 
   * @example
   * SUM(rpc_amount)
   */
  expression?: string;
  /**
   * @remarks
   * Required for each computing logic. Pass a Boolean value of true or false to indicate whether the result can be accumulated. Do not omit this parameter instead of passing false.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  isAccSum?: boolean;
  /**
   * @remarks
   * Required. Select the associated dimension table for a business object, and the associated fact table for a business activity. Pass the ID of a submitted logical table that you have view permissions for. Configure one logic for each time granularity. Streaming tables are not supported.
   * 
   * This parameter is required.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * Optional for event fact tables. Required for process fact tables. Pass the ID of the submitted event time field of the table. Required for dimension tables and snapshot fact tables. Pass the ID of the statistical period identifier field and specify TimeFormat.
   * 
   * @example
   * 223393
   */
  timeColumnId?: number;
  /**
   * @remarks
   * Required for dimension tables and snapshot fact tables. Specify a time format that matches the data in TimeColumnId, such as yyyyMMdd. Optional for event and process fact tables.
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

export class CreateAtomicIndexRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the online business object or business activity in the current business unit. Dimension tables are used when a business object is selected, and fact tables are used when a business activity is selected.
   * 
   * This parameter is required.
   * 
   * @example
   * 223386
   */
  bizEntityId?: number;
  /**
   * @remarks
   * Required. The data type of the metric result, such as BIGINT or DOUBLE. It must match the computing result and the project engine.
   * 
   * This parameter is required.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * Optional. The business meaning of the metric.
   * 
   * @example
   * c21c3ac0aa
   */
  description?: string;
  /**
   * @remarks
   * Required. A non-empty Chinese name used for display in the product console and search by name.
   * 
   * This parameter is required.
   * 
   * @example
   * Integration test c21c3ac0aa
   */
  displayName?: string;
  /**
   * @remarks
   * Required. A non-empty array. Configure each time granularity only once. You must specify IsAccSum for each item, including false.
   * 
   * This parameter is required.
   */
  logics?: CreateAtomicIndexRequestCommandLogics[];
  /**
   * @remarks
   * Optional. The business definition of the metric, such as "Calculated based on the actual paid amount of orders, excluding refunds". It is not used for execution.
   * 
   * @example
   * Total integration test amount
   */
  metricDefinition?: string;
  /**
   * @remarks
   * Required. The full English name. Use a unique English name that complies with naming conventions. Use the English name for subsequent expression references.
   * 
   * This parameter is required.
   * 
   * @example
   * c21c3ac0aa
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      bizEntityId: 'BizEntityId',
      dataType: 'DataType',
      description: 'Description',
      displayName: 'DisplayName',
      logics: 'Logics',
      metricDefinition: 'MetricDefinition',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizEntityId: 'number',
      dataType: 'string',
      description: 'string',
      displayName: 'string',
      logics: { 'type': 'array', 'itemType': CreateAtomicIndexRequestCommandLogics },
      metricDefinition: 'string',
      name: 'string',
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

export class CreateAtomicIndexRequest extends $dara.Model {
  /**
   * @remarks
   * Required. Pass as a JSON object. The following example uses an event fact table. Example: {"Name":"pay_amount","DisplayName":"Payment amount","BizEntityId":202,"DataType":"DOUBLE","Logics":[{"ModelId":301,"Expression":"SUM(amount)","IsAccSum":true}]}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: CreateAtomicIndexRequestCommand;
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
   * Required. The positive integer ID of the destination project. Basic mode operates on the production environment, and standard mode operates on the development environment. You do not need to specify Env.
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
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: CreateAtomicIndexRequestCommand,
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

