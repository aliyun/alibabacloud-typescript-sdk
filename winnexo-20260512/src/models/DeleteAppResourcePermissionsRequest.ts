// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAppResourcePermissionsRequestItems extends $dara.Model {
  /**
   * @remarks
   * The list of grantee principal IDs.
   */
  granteeIds?: string[];
  /**
   * @remarks
   * The tenant to which the grantee user belongs. This parameter can be omitted if the user belongs to the same tenant as the resource, and is required for cross-tenant users.
   * 
   * @example
   * 10000
   */
  granteeTenantId?: string;
  /**
   * @remarks
   * The grantee principal type.
   * 
   * @example
   * USER
   */
  granteeType?: string;
  /**
   * @remarks
   * Specifies whether to include dot-separated descendant resources for the RESOURCE scope. Default value: false.
   * 
   * @example
   * false
   */
  includeDescendants?: boolean;
  /**
   * @remarks
   * The dot-separated resource key whose first segment is the APP application key.
   * 
   * This parameter is required.
   * 
   * @example
   * app.demo.resource_1
   */
  resourceKey?: string;
  /**
   * @remarks
   * The resource type. Set the value to APP_RESOURCE.
   * 
   * This parameter is required.
   * 
   * @example
   * APP_RESOURCE
   */
  resourceType?: string;
  /**
   * @remarks
   * The deletion scope, which can be by resource or by principal.
   * 
   * This parameter is required.
   * 
   * @example
   * RESOURCE
   */
  scope?: string;
  static names(): { [key: string]: string } {
    return {
      granteeIds: 'granteeIds',
      granteeTenantId: 'granteeTenantId',
      granteeType: 'granteeType',
      includeDescendants: 'includeDescendants',
      resourceKey: 'resourceKey',
      resourceType: 'resourceType',
      scope: 'scope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      granteeIds: { 'type': 'array', 'itemType': 'string' },
      granteeTenantId: 'string',
      granteeType: 'string',
      includeDescendants: 'boolean',
      resourceKey: 'string',
      resourceType: 'string',
      scope: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.granteeIds)) {
      $dara.Model.validateArray(this.granteeIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DeleteAppResourcePermissionsRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If specified, the operation is executed as the user identified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The scope of permission revocation.
   * 
   * This parameter is required.
   */
  items?: DeleteAppResourcePermissionsRequestItems[];
  /**
   * @remarks
   * The proxy user code, which is unique within the tenant. This parameter is used only when the application credential is configured as source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user ID, which is the WINNEXO platform user ID. This parameter is used only when the application credential is configured as winnexo_uid.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The scope of permission revocation.
   * 
   * @example
   * 10000
   */
  resourceTenantId?: string;
  /**
   * @remarks
   * The ID of the tenant to which the resource belongs. If omitted, the current tenant of the caller is used.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      items: 'items',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      resourceTenantId: 'resourceTenantId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      items: { 'type': 'array', 'itemType': DeleteAppResourcePermissionsRequestItems },
      opsUserCode: 'string',
      opsUserId: 'string',
      resourceTenantId: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

