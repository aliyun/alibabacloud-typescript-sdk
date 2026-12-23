// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateBizConditionRequestCommandLogics extends $dara.Model {
  /**
   * @remarks
   * Required. The filter expression based on the source fields of this item, such as pay_status = 1. Do not include WHERE or a complete SELECT statement.
   * 
   * This parameter is required.
   * 
   * @example
   * rpc_amount > 0
   */
  expression?: string;
  /**
   * @remarks
   * Required. For a business object, select its associated dimension table. For a business activity, select its associated fact table. Pass the ID of a submitted logical table that you have permissions to view. Configure one logic for each timeliness. Streaming tables are not supported.
   * 
   * This parameter is required.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  static names(): { [key: string]: string } {
    return {
      expression: 'Expression',
      modelId: 'ModelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expression: 'string',
      modelId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateBizConditionRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the online business object or business activity in the current business unit. When a business object is selected, a dimension table is used. When a business activity is selected, a fact table is used.
   * 
   * This parameter is required.
   * 
   * @example
   * 223386
   */
  bizEntityId?: number;
  /**
   * @remarks
   * Optional. The business description.
   * 
   * @example
   * c21c3ac0ax
   */
  description?: string;
  /**
   * @remarks
   * Required. The non-empty Chinese name. It is displayed in the product console and used for name-based searches.
   * 
   * This parameter is required.
   * 
   * @example
   * Integration testing c21c3ac0ax
   */
  displayName?: string;
  /**
   * @remarks
   * Required. A non-empty array. Configure each timeliness only once. Only full-time filtering logic is supported. Segmented logic is not supported.
   * 
   * This parameter is required.
   */
  logics?: CreateBizConditionRequestCommandLogics[];
  /**
   * @remarks
   * Required. The complete English name. Use a unique English name that complies with naming conventions. The English name is used for reference in subsequent expressions.
   * 
   * This parameter is required.
   * 
   * @example
   * c21c3ac0ax
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      bizEntityId: 'BizEntityId',
      description: 'Description',
      displayName: 'DisplayName',
      logics: 'Logics',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizEntityId: 'number',
      description: 'string',
      displayName: 'string',
      logics: { 'type': 'array', 'itemType': CreateBizConditionRequestCommandLogics },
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

export class CreateBizConditionRequest extends $dara.Model {
  /**
   * @remarks
   * Required. Pass the parameters as a JSON object. Example: {"Name":"is_paid","DisplayName":"Paid","BizEntityId":202,"Logics":[{"ModelId":301,"Expression":"pay_status = 1"}]}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: CreateBizConditionRequestCommand;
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
      command: CreateBizConditionRequestCommand,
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

