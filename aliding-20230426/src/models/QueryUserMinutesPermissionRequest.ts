// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryUserMinutesPermissionRequestTenantContext extends $dara.Model {
  /**
   * @example
   * xxxxxx
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryUserMinutesPermissionRequest extends $dara.Model {
  tenantContext?: QueryUserMinutesPermissionRequestTenantContext;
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
      tenantContext: 'TenantContext',
      staffId: 'staffId',
      taskUuid: 'taskUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tenantContext: QueryUserMinutesPermissionRequestTenantContext,
      staffId: 'string',
      taskUuid: 'string',
    };
  }

  validate() {
    if(this.tenantContext && typeof (this.tenantContext as any).validate === 'function') {
      (this.tenantContext as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

