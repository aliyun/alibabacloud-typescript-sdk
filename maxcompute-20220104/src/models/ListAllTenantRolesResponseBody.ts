// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAllTenantRolesResponseBodyDataRolesAclFunction extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  actions?: string[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      actions: 'actions',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actions: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.actions)) {
      $dara.Model.validateArray(this.actions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAllTenantRolesResponseBodyDataRolesAclInstance extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  actions?: string[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      actions: 'actions',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actions: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.actions)) {
      $dara.Model.validateArray(this.actions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAllTenantRolesResponseBodyDataRolesAclPackage extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  actions?: string[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      actions: 'actions',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actions: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.actions)) {
      $dara.Model.validateArray(this.actions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAllTenantRolesResponseBodyDataRolesAclProject extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  actions?: string[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      actions: 'actions',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actions: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.actions)) {
      $dara.Model.validateArray(this.actions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAllTenantRolesResponseBodyDataRolesAclResource extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  actions?: string[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      actions: 'actions',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actions: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.actions)) {
      $dara.Model.validateArray(this.actions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAllTenantRolesResponseBodyDataRolesAclTable extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  actions?: string[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      actions: 'actions',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actions: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.actions)) {
      $dara.Model.validateArray(this.actions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAllTenantRolesResponseBodyDataRolesAcl extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  function?: ListAllTenantRolesResponseBodyDataRolesAclFunction[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  instance?: ListAllTenantRolesResponseBodyDataRolesAclInstance[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  package?: ListAllTenantRolesResponseBodyDataRolesAclPackage[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  project?: ListAllTenantRolesResponseBodyDataRolesAclProject[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  resource?: ListAllTenantRolesResponseBodyDataRolesAclResource[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  table?: ListAllTenantRolesResponseBodyDataRolesAclTable[];
  static names(): { [key: string]: string } {
    return {
      function: 'function',
      instance: 'instance',
      package: 'package',
      project: 'project',
      resource: 'resource',
      table: 'table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      function: { 'type': 'array', 'itemType': ListAllTenantRolesResponseBodyDataRolesAclFunction },
      instance: { 'type': 'array', 'itemType': ListAllTenantRolesResponseBodyDataRolesAclInstance },
      package: { 'type': 'array', 'itemType': ListAllTenantRolesResponseBodyDataRolesAclPackage },
      project: { 'type': 'array', 'itemType': ListAllTenantRolesResponseBodyDataRolesAclProject },
      resource: { 'type': 'array', 'itemType': ListAllTenantRolesResponseBodyDataRolesAclResource },
      table: { 'type': 'array', 'itemType': ListAllTenantRolesResponseBodyDataRolesAclTable },
    };
  }

  validate() {
    if(Array.isArray(this.function)) {
      $dara.Model.validateArray(this.function);
    }
    if(Array.isArray(this.instance)) {
      $dara.Model.validateArray(this.instance);
    }
    if(Array.isArray(this.package)) {
      $dara.Model.validateArray(this.package);
    }
    if(Array.isArray(this.project)) {
      $dara.Model.validateArray(this.project);
    }
    if(Array.isArray(this.resource)) {
      $dara.Model.validateArray(this.resource);
    }
    if(Array.isArray(this.table)) {
      $dara.Model.validateArray(this.table);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAllTenantRolesResponseBodyDataRoles extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  acl?: ListAllTenantRolesResponseBodyDataRolesAcl;
  /**
   * @remarks
   * The name of the tenant role. You can query the name by calling ListAllTenantRoles.
   * 
   * @example
   * example_reader
   */
  name?: string;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. Query policies by calling GetTenantRolePolicy.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  policy?: string;
  /**
   * @remarks
   * The role type. A value of admin indicates an administrator role, and a value of resource indicates a resource role.
   * 
   * @example
   * resource
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      acl: 'acl',
      name: 'name',
      policy: 'policy',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acl: ListAllTenantRolesResponseBodyDataRolesAcl,
      name: 'string',
      policy: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.acl && typeof (this.acl as any).validate === 'function') {
      (this.acl as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAllTenantRolesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The existing roles in the tenant.
   */
  roles?: ListAllTenantRolesResponseBodyDataRoles[];
  static names(): { [key: string]: string } {
    return {
      roles: 'roles',
    };
  }

  static types(): { [key: string]: any } {
    return {
      roles: { 'type': 'array', 'itemType': ListAllTenantRolesResponseBodyDataRoles },
    };
  }

  validate() {
    if(Array.isArray(this.roles)) {
      $dara.Model.validateArray(this.roles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAllTenantRolesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of tenant roles.
   */
  data?: ListAllTenantRolesResponseBodyData;
  /**
   * @remarks
   * The unique ID of the API request. You can provide this ID to troubleshoot API call issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListAllTenantRolesResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

