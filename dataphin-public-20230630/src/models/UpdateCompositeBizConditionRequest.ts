// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCompositeBizConditionRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the online business object or business activity in the current business unit. You must pass the original ID even if you only modify the description. You can switch entities only when the status is DRAFT. When switching, you must also pass a new Expression.
   * 
   * This parameter is required.
   * 
   * @example
   * 223386
   */
  bizEntityId?: number;
  /**
   * @remarks
   * Optional. The business meaning. If omitted, the current description is retained.
   * 
   * @example
   * c21c3ac0az
   */
  description?: string;
  /**
   * @remarks
   * Optional. The new Chinese name. If you only modify the Chinese name, you must still retain other required parameters.
   * 
   * @example
   * Edit c21c3ac0az
   */
  displayName?: string;
  /**
   * @remarks
   * Optional when modifying only basic information. Required when switching business entities. Specify at least two submitted, unique English names of conditions that belong to the same entity, separated by spaces. Use only AND or only OR, such as is_paid AND is_online. Each name must be 1 to 64 characters in length and can contain only letters, digits, and underscores. It is case-insensitive. Do not mix operators, use parentheses, use NOT, or reference the condition itself. All conditions must have exactly one set of common source tables and validity periods.
   * 
   * @example
   * c21c3ac0ax OR c21c3ac0ay
   */
  expression?: string;
  static names(): { [key: string]: string } {
    return {
      bizEntityId: 'BizEntityId',
      description: 'Description',
      displayName: 'DisplayName',
      expression: 'Expression',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizEntityId: 'number',
      description: 'string',
      displayName: 'string',
      expression: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateCompositeBizConditionRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the composite business condition. You can obtain this ID from CreateCompositeBizCondition.
   * 
   * This parameter is required.
   * 
   * @example
   * 223544
   */
  bizConditionId?: number;
  /**
   * @remarks
   * Required. Pass this parameter as a JSON object. You must provide at least one change in addition to BizEntityId. Example: {"BizEntityId":202,"Expression":"is_paid AND is_online"}. Replace the ID, name, and expression in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: UpdateCompositeBizConditionRequestCommand;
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
   * Required. The positive integer ID of the target project. In Basic mode, operations are performed in the production environment. In Standard mode, operations are performed in the development environment. You do not need to pass Env separately.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      bizConditionId: 'BizConditionId',
      command: 'Command',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizConditionId: 'number',
      command: UpdateCompositeBizConditionRequestCommand,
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

