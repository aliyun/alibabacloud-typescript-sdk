// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFactTableRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of a single online event, snapshot, or process business activity in the current business unit. Combining multiple business activities to create a multi-transaction fact table is not supported.
   * 
   * This parameter is required.
   * 
   * @example
   * 223386
   */
  bizProcessId?: number;
  /**
   * @remarks
   * Optional. The business meaning of the fact table.
   * 
   * @example
   * c21c3ac0af
   */
  description?: string;
  /**
   * @remarks
   * Required. The non-empty Chinese name. This name is displayed in the product console and used for name-based searches.
   * 
   * This parameter is required.
   * 
   * @example
   * 联调c21c3ac0af
   */
  displayName?: string;
  /**
   * @remarks
   * Required. The full English name. Follow the table naming conventions of the target project and include the required prefixes to avoid name conflicts with existing tables.
   * 
   * This parameter is required.
   * 
   * @example
   * fct_c21c3ac0af
   */
  name?: string;
  /**
   * @remarks
   * Required. The time granularity. For event and snapshot tables, valid values are DAY, HOUR, and MINUTE. For process tables, only DAY is supported. AnalyticDB for PostgreSQL, OushuDB, and GaussDB support only DAY. SelectDB and Doris do not support MINUTE.
   * 
   * This parameter is required.
   * 
   * @example
   * DAY
   */
  periodType?: string;
  static names(): { [key: string]: string } {
    return {
      bizProcessId: 'BizProcessId',
      description: 'Description',
      displayName: 'DisplayName',
      name: 'Name',
      periodType: 'PeriodType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizProcessId: 'number',
      description: 'string',
      displayName: 'string',
      name: 'string',
      periodType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateFactTableRequest extends $dara.Model {
  /**
   * @remarks
   * Required. Pass this parameter as a JSON object. Example: {"BizProcessId":202,"Name":"fct_payment","DisplayName":"Payment fact table","PeriodType":"DAY"}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: CreateFactTableRequestCommand;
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
   * Required. The positive integer ID of the target project. In Basic mode, operations are performed in the production environment. In Standard mode, operations are performed in the development environment. You do not need to specify the Env parameter.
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
      command: CreateFactTableRequestCommand,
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

