// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCompositeBizConditionShrinkRequest extends $dara.Model {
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
  commandShrink?: string;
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
      commandShrink: 'Command',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizConditionId: 'number',
      commandShrink: 'string',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

