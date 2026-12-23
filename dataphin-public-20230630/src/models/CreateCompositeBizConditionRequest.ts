// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCompositeBizConditionRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the online business object or business activity in the current business unit. All conditions referenced in the expression must belong to this entity.
   * 
   * This parameter is required.
   * 
   * @example
   * 223386
   */
  bizEntityId?: number;
  /**
   * @remarks
   * Optional. The business meaning of the condition.
   * 
   * @example
   * c21c3ac0az
   */
  description?: string;
  /**
   * @remarks
   * Required. A non-empty Chinese name used for display in the product console and for name-based searches.
   * 
   * This parameter is required.
   * 
   * @example
   * Integration test c21c3ac0az
   */
  displayName?: string;
  /**
   * @remarks
   * Required. At least two unique, submitted condition English names that belong to the same entity, separated by spaces. Use only AND or only OR, such as is_paid AND is_online. Names are limited to 1 to 64 letters, digits, and underscores, and are case-insensitive. Do not mix operators, use parentheses, use NOT, or reference the condition itself. All conditions must share exactly one set of common source tables and timeliness.
   * 
   * This parameter is required.
   * 
   * @example
   * c21c3ac0ax AND c21c3ac0ay
   */
  expression?: string;
  /**
   * @remarks
   * Required. The complete English name. Use a unique English name that complies with naming conventions. The English name is used for subsequent expression references.
   * 
   * This parameter is required.
   * 
   * @example
   * c21c3ac0az
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      bizEntityId: 'BizEntityId',
      description: 'Description',
      displayName: 'DisplayName',
      expression: 'Expression',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizEntityId: 'number',
      description: 'string',
      displayName: 'string',
      expression: 'string',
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

export class CreateCompositeBizConditionRequest extends $dara.Model {
  /**
   * @remarks
   * Required. Pass this parameter as a JSON object. Example: {"Name":"paid_online","DisplayName":"Paid online","BizEntityId":202,"Expression":"is_paid AND is_online"}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: CreateCompositeBizConditionRequestCommand;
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
   * Required. The positive integer ID of the target project. In Basic mode, this operates on the production environment. In Standard mode, this operates on the development environment. You do not need to pass the Env parameter.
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
      command: CreateCompositeBizConditionRequestCommand,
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

