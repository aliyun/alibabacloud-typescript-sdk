// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ManageAgentEntitlementsRequest extends $dara.Model {
  /**
   * @remarks
   * 权益操作。QUERY 查询，UPGRADE 升级，DOWNGRADE 降级。
   * 
   * This parameter is required.
   * 
   * @example
   * QUERY
   */
  action?: string;
  /**
   * @remarks
   * 目标版本。升级和降级时必填。
   * 
   * @example
   * PROFESSIONAL
   */
  edition?: string;
  /**
   * @remarks
   * 幂等标识。升降级时必填。同一操作重试沿用原值，格式为 1 至 64 位字母、数字或 ._-。
   * 
   * @example
   * entitlement-change-001
   */
  operationId?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      edition: 'edition',
      operationId: 'operationId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      edition: 'string',
      operationId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

