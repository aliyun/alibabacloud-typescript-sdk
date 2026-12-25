// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEnabledExtensionsForProjectResponseBodyExtensions extends $dara.Model {
  /**
   * @remarks
   * The ID of the user who created the extension.
   * 
   * @example
   * 21323672****5500
   */
  createUser?: string;
  /**
   * @remarks
   * The unique code of the extension. You can use this value to verify the query results after enabling or disabling the extension.
   * 
   * @example
   * a12bc3456789426e9f013ab456789def
   */
  extensionCode?: string;
  /**
   * @remarks
   * The description of the extension.
   * 
   * @example
   * Checks whether the code complies with team specifications before submitting an SQL file
   */
  extensionDesc?: string;
  /**
   * @remarks
   * The name of the extension.
   * 
   * @example
   * SQL submission specification check
   */
  extensionName?: string;
  /**
   * @remarks
   * The ID of the user who last modified the extension. This field may not be returned if the modifier information is not provided.
   * 
   * @example
   * 21323672****5501
   */
  modifyUser?: string;
  /**
   * @remarks
   * The user ID of the extension owner.
   * 
   * @example
   * 21323672****5500
   */
  owner?: string;
  /**
   * @remarks
   * The parameter settings of the extension. This field may be absent when querying extensions that apply to an event. To view the settings, call the GetExtension operation.
   * 
   * @example
   * extension.project.disabled=123458
   */
  parameterSetting?: string;
  /**
   * @remarks
   * The ID of the tenant to which the extension belongs.
   * 
   * @example
   * 123456789012345
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      createUser: 'CreateUser',
      extensionCode: 'ExtensionCode',
      extensionDesc: 'ExtensionDesc',
      extensionName: 'ExtensionName',
      modifyUser: 'ModifyUser',
      owner: 'Owner',
      parameterSetting: 'ParameterSetting',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createUser: 'string',
      extensionCode: 'string',
      extensionDesc: 'string',
      extensionName: 'string',
      modifyUser: 'string',
      owner: 'string',
      parameterSetting: 'string',
      tenantId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEnabledExtensionsForProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of extensions that take effect under the specified conditions. An empty array is returned if no matches are found.
   */
  extensions?: ListEnabledExtensionsForProjectResponseBodyExtensions[];
  /**
   * @remarks
   * The unique identifier of the request. Provide this value when troubleshooting issues.
   * 
   * @example
   * 4BFA702A-9F6B-4ACF-81B5-0E6EF10EE825
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      extensions: 'Extensions',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extensions: { 'type': 'array', 'itemType': ListEnabledExtensionsForProjectResponseBodyExtensions },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.extensions)) {
      $dara.Model.validateArray(this.extensions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

