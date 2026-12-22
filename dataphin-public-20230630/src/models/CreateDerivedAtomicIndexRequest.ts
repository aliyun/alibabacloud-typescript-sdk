// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDerivedAtomicIndexRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the data domain in the business unit to which the target project belongs. Do not pass the project ID or business unit ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * Required. The data type of the metric result, such as BIGINT or DOUBLE. It must match the computing result and the project engine.
   * 
   * This parameter is required.
   * 
   * @example
   * DOUBLE
   */
  dataType?: string;
  /**
   * @remarks
   * Optional. The business meaning of the metric.
   * 
   * @example
   * c21c3ac0ab
   */
  description?: string;
  /**
   * @remarks
   * Required. The non-empty Chinese name. It is used for display in the product console and for name-based search.
   * 
   * This parameter is required.
   * 
   * @example
   * Integration testing c21c3ac0ab
   */
  displayName?: string;
  /**
   * @remarks
   * Required. The formula written by using the English names of submitted atomic metrics in the same business unit, such as pay_amount / pay_order_count. Reference at least one metric. Do not pass @ID, the metric itself, or unsubmitted metrics.
   * 
   * This parameter is required.
   * 
   * @example
   * c21c3ac0aa / 100
   */
  expression?: string;
  /**
   * @remarks
   * Optional. The business definition of the metric, such as "Calculated based on the actual paid amount of orders, excluding refunds". It is not used for computation.
   * 
   * @example
   * Divide the value of atomic metric c21c3ac0aa by 100
   */
  metricDefinition?: string;
  /**
   * @remarks
   * Required. The complete English name. Use a unique English name that complies with the naming conventions. The English name is used for subsequent expression references.
   * 
   * This parameter is required.
   * 
   * @example
   * c21c3ac0ab
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      dataDomainId: 'DataDomainId',
      dataType: 'DataType',
      description: 'Description',
      displayName: 'DisplayName',
      expression: 'Expression',
      metricDefinition: 'MetricDefinition',
      name: 'Name',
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
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDerivedAtomicIndexRequest extends $dara.Model {
  /**
   * @remarks
   * Required. Pass a JSON object. Example: {"Name":"avg_payment","DisplayName":"Average payment amount","DataType":"DOUBLE","DataDomainId":401,"Expression":"pay_amount / pay_order_count"}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: CreateDerivedAtomicIndexRequestCommand;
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
   * The operator user ID.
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
      command: 'Command',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: CreateDerivedAtomicIndexRequestCommand,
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

