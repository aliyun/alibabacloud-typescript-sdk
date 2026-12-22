// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDerivedAtomicIndexRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Optional. If omitted, the original data domain is retained. Pass the ID of the data domain in the business unit to which the target project belongs. Do not pass the project or business unit ID.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * Optional. Cannot be empty if specified. The data type of the metric result, such as BIGINT or DOUBLE. Must match the calculation result and the project engine.
   * 
   * @example
   * DOUBLE
   */
  dataType?: string;
  /**
   * @remarks
   * Optional. The business meaning. If omitted, the current description is retained.
   * 
   * @example
   * c21c3ac0ab
   */
  description?: string;
  /**
   * @remarks
   * Optional. The new Chinese name. If you only modify the Chinese name, you must still provide other required parameters.
   * 
   * @example
   * Edit c21c3ac0ab
   */
  displayName?: string;
  /**
   * @remarks
   * Optional. If omitted, the original formula is retained. Write the formula using the English names of submitted atomic metrics in the same business unit, such as pay_amount / pay_order_count. Reference at least one metric. Do not pass @ID, the metric itself, or unsubmitted metrics.
   * 
   * @example
   * c21c3ac0aa / 10
   */
  expression?: string;
  /**
   * @remarks
   * Optional. The business definition of the metric, such as "Calculated based on the actual paid amount of orders, excluding refunds". Not used for calculation.
   * 
   * @example
   * Divide the value of atomic metric c21c3ac0aa by 10
   */
  metricDefinition?: string;
  static names(): { [key: string]: string } {
    return {
      dataDomainId: 'DataDomainId',
      dataType: 'DataType',
      description: 'Description',
      displayName: 'DisplayName',
      expression: 'Expression',
      metricDefinition: 'MetricDefinition',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataDomainId: 'number',
      dataType: 'string',
      description: 'string',
      displayName: 'string',
      expression: 'string',
      metricDefinition: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDerivedAtomicIndexRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the derived atomic metric returned by CreateDerivedAtomicIndex.
   * 
   * This parameter is required.
   * 
   * @example
   * 223538
   */
  atomicIndexId?: number;
  /**
   * @remarks
   * Required. Pass a JSON object. Specify at least one field to modify. Unspecified fields retain their original values. Example: {"Expression":"pay_amount / pay_order_count"}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: UpdateDerivedAtomicIndexRequestCommand;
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
      command: UpdateDerivedAtomicIndexRequestCommand,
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

