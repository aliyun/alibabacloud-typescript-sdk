// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateBizConditionRequestCommandLogics extends $dara.Model {
  /**
   * @remarks
   * Required. The filter expression based on the source field of this item, such as pay_status = 1. Do not include WHERE or a complete SELECT statement.
   * 
   * This parameter is required.
   * 
   * @example
   * rpc_amount > 10
   */
  expression?: string;
  /**
   * @remarks
   * Required. For a business object, select its associated dimension table. For a business activity, select its associated fact table. Pass the ID of a submitted logical table that you have permissions to view. Configure one logic for each time period. Streaming tables are not supported.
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

export class UpdateBizConditionRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the published business object or business activity in the current business unit. You must pass the original ID even if you only modify the description. You can switch entities only in the DRAFT state. When switching, you must pass the complete Logics.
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
   * c21c3ac0ax
   */
  description?: string;
  /**
   * @remarks
   * Optional. The new Chinese name. You must retain other required parameters even if you only modify the Chinese name.
   * 
   * @example
   * 编辑c21c3ac0ax
   */
  displayName?: string;
  /**
   * @remarks
   * Optional. If omitted, the current logic is retained. If provided, it must be non-empty and fully replace the logic for each time period. Configure each time period only once. Only full-time filter logic is supported. Segmented logic is not supported.
   */
  logics?: UpdateBizConditionRequestCommandLogics[];
  static names(): { [key: string]: string } {
    return {
      bizEntityId: 'BizEntityId',
      description: 'Description',
      displayName: 'DisplayName',
      logics: 'Logics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizEntityId: 'number',
      description: 'string',
      displayName: 'string',
      logics: { 'type': 'array', 'itemType': UpdateBizConditionRequestCommandLogics },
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

export class UpdateBizConditionRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the basic business condition. You can obtain this ID from the CreateBizCondition operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 223532
   */
  bizConditionId?: number;
  /**
   * @remarks
   * Required. The command passed as a JSON object. You must provide at least one change in addition to BizEntityId. Example: {"BizEntityId":202,"Logics":[{"ModelId":301,"Expression":"pay_status = 1"}]}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: UpdateBizConditionRequestCommand;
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
   * The ID of the user who performs the operation.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The positive integer ID of the target project. In Basic mode, this operation applies to the production environment. In Standard mode, it applies to the development environment. You do not need to pass the Env parameter.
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
      command: UpdateBizConditionRequestCommand,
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

