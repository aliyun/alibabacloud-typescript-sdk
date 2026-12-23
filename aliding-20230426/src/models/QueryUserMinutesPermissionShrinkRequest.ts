// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryUserMinutesPermissionShrinkRequest extends $dara.Model {
  tenantContextShrink?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * 352519
   */
  staffId?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * 76327569xxxxxxx3633305f35
   */
  taskUuid?: string;
  static names(): { [key: string]: string } {
    return {
      tenantContextShrink: 'TenantContext',
      staffId: 'staffId',
      taskUuid: 'taskUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tenantContextShrink: 'string',
      staffId: 'string',
      taskUuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

