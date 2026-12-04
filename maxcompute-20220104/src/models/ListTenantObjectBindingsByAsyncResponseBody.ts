// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTenantObjectBindingsByAsyncResponseBodyDataValuesSecurityPropertiesProjectProtection extends $dara.Model {
  /**
   * @remarks
   * The exception policy for project protection, represented as a JSON string.
   * 
   * @example
   * {"Version":"1","Statement":[]}
   */
  exceptionPolicy?: string;
  /**
   * @remarks
   * Indicates whether project protection is enabled.
   * 
   * @example
   * true
   */
  protected?: boolean;
  static names(): { [key: string]: string } {
    return {
      exceptionPolicy: 'exceptionPolicy',
      protected: 'protected',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exceptionPolicy: 'string',
      protected: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTenantObjectBindingsByAsyncResponseBodyDataValuesSecurityProperties extends $dara.Model {
  /**
   * @remarks
   * Indicates whether download permission control is enabled.
   * 
   * @example
   * true
   */
  enableDownloadPrivilege?: boolean;
  /**
   * @remarks
   * Indicates whether RAM resource-level access control is enabled.
   * 
   * @example
   * true
   */
  enableRAMResourceAccessControl?: boolean;
  /**
   * @remarks
   * Indicates whether tenant resource access control is enabled.
   * 
   * @example
   * true
   */
  enableTenantResourceAccessControl?: boolean;
  /**
   * @remarks
   * Indicates whether label-based access control is enabled.
   * 
   * @example
   * false
   */
  labelSecurity?: boolean;
  /**
   * @remarks
   * Indicates whether the object creator has access permissions for the objects they create.
   * 
   * @example
   * true
   */
  objectCreatorHasAccessPermission?: boolean;
  /**
   * @remarks
   * Indicates whether the object creator has grant permissions for the objects they create.
   * 
   * @example
   * true
   */
  objectCreatorHasGrantPermission?: boolean;
  /**
   * @remarks
   * The project protection configurations and exception policies.
   */
  projectProtection?: ListTenantObjectBindingsByAsyncResponseBodyDataValuesSecurityPropertiesProjectProtection;
  /**
   * @remarks
   * Indicates whether ACL authorization is enabled. A value of true indicates that it is enabled, and a value of false indicates that it is disabled.
   * 
   * @example
   * true
   */
  usingAcl?: boolean;
  /**
   * @remarks
   * Indicates whether policy authorization is enabled. A value of true indicates that it is enabled, and a value of false indicates that it is disabled.
   * 
   * @example
   * true
   */
  usingPolicy?: boolean;
  static names(): { [key: string]: string } {
    return {
      enableDownloadPrivilege: 'enableDownloadPrivilege',
      enableRAMResourceAccessControl: 'enableRAMResourceAccessControl',
      enableTenantResourceAccessControl: 'enableTenantResourceAccessControl',
      labelSecurity: 'labelSecurity',
      objectCreatorHasAccessPermission: 'objectCreatorHasAccessPermission',
      objectCreatorHasGrantPermission: 'objectCreatorHasGrantPermission',
      projectProtection: 'projectProtection',
      usingAcl: 'usingAcl',
      usingPolicy: 'usingPolicy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableDownloadPrivilege: 'boolean',
      enableRAMResourceAccessControl: 'boolean',
      enableTenantResourceAccessControl: 'boolean',
      labelSecurity: 'boolean',
      objectCreatorHasAccessPermission: 'boolean',
      objectCreatorHasGrantPermission: 'boolean',
      projectProtection: ListTenantObjectBindingsByAsyncResponseBodyDataValuesSecurityPropertiesProjectProtection,
      usingAcl: 'boolean',
      usingPolicy: 'boolean',
    };
  }

  validate() {
    if(this.projectProtection && typeof (this.projectProtection as any).validate === 'function') {
      (this.projectProtection as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTenantObjectBindingsByAsyncResponseBodyDataValues extends $dara.Model {
  /**
   * @remarks
   * The name of the tenant resource bound to the project.
   * 
   * @example
   * example_quota
   */
  name?: string;
  /**
   * @remarks
   * The name of the MaxCompute project bound to the resource.
   * 
   * @example
   * example_project
   */
  project?: string;
  /**
   * @remarks
   * The security configurations of the bound project. This field may be returned when querying projects bound to a resource.
   */
  securityProperties?: ListTenantObjectBindingsByAsyncResponseBodyDataValuesSecurityProperties;
  /**
   * @remarks
   * The current status of the bound project. A value of AVAILABLE indicates that the project is available.
   * 
   * @example
   * AVAILABLE
   */
  status?: string;
  /**
   * @remarks
   * The type of the returned object. The specific meaning depends on the query dimension. When projects are queried by resource, the project type is returned.
   * 
   * @example
   * MANAGED
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      project: 'project',
      securityProperties: 'securityProperties',
      status: 'status',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      project: 'string',
      securityProperties: ListTenantObjectBindingsByAsyncResponseBodyDataValuesSecurityProperties,
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.securityProperties && typeof (this.securityProperties as any).validate === 'function') {
      (this.securityProperties as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTenantObjectBindingsByAsyncResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The pagination cursor for the next page. This field is empty when no subsequent records exist.
   * 
   * @example
   * next-page-token
   */
  marker?: string;
  /**
   * @remarks
   * The actual number of bindings returned on the current page.
   * 
   * @example
   * 1
   */
  maxItem?: number;
  /**
   * @remarks
   * The list of bindings on the current page.
   */
  values?: ListTenantObjectBindingsByAsyncResponseBodyDataValues[];
  static names(): { [key: string]: string } {
    return {
      marker: 'marker',
      maxItem: 'maxItem',
      values: 'values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      marker: 'string',
      maxItem: 'number',
      values: { 'type': 'array', 'itemType': ListTenantObjectBindingsByAsyncResponseBodyDataValues },
    };
  }

  validate() {
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTenantObjectBindingsByAsyncResponseBody extends $dara.Model {
  /**
   * @remarks
   * The binding query results and pagination information.
   */
  data?: ListTenantObjectBindingsByAsyncResponseBodyData;
  /**
   * @remarks
   * The error code returned when the call fails.
   * 
   * @example
   * InvalidParameter
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID, which can be used to locate server-side call logs.
   * 
   * @example
   * EFAB5AA9-394A-5B28-81FB-A32F03C4DD13
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListTenantObjectBindingsByAsyncResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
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

