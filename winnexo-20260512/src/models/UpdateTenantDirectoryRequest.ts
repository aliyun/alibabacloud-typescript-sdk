// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTenantDirectoryRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application credential. Pass this parameter when using the application proxy mode, and specify the operator by using opsUserId or opsUserCode based on the application configuration. Do not use real credentials in logs or public examples.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * Specifies whether to generate AI version summaries for subsequent content updates. Valid values: true: enabled. false: disabled. If this parameter is omitted or set to null, the configuration is not modified. Disabling this feature does not delete existing summaries. This parameter is supported only for standard enterprise knowledge base root directories.
   */
  changeRecordEnabled?: boolean;
  /**
   * @remarks
   * The new directory description. If this parameter is omitted or set to null, the original value is retained.
   * 
   * @example
   * Team product materials and operation guides
   */
  description?: string;
  /**
   * @remarks
   * The business ID of the enterprise knowledge base directory for the current tenant. This is not an internal primary key. When digital employee associations or version summary configurations are included, the target must be a standard enterprise knowledge base root directory.
   * 
   * @example
   * kb-example
   */
  directoryId?: string;
  /**
   * @remarks
   * The new directory name. The name can be up to 256 characters in length. If this parameter is omitted or set to null, the original value is retained.
   * 
   * @example
   * Product Knowledge Base
   */
  name?: string;
  /**
   * @remarks
   * The digital employee association mode. Valid values: ALL: indicates that the directory is visible to all digital employees, and operatingObjectNames can only be omitted, set to null, or set to an empty array. SPECIFIED: indicates that the directory is associated based on a list, and operatingObjectNames must be explicitly provided. An empty array indicates that no employees are associated. If this parameter is omitted or set to null, the association configuration is not modified. This parameter is supported only for standard enterprise knowledge base root directories.
   * 
   * @example
   * SPECIFIED
   */
  ooVisibilityMode?: string;
  /**
   * @remarks
   * The list of internal names of the specified associated digital employees. This parameter must be used together with ooVisibilityMode. This parameter is required when ooVisibilityMode is set to SPECIFIED. An empty array indicates that all associations are cleared. When ooVisibilityMode is set to ALL, this parameter can only be omitted, set to null, or set to an empty array. A maximum of 100 items are allowed. Each item must be 1 to 256 characters in length after leading and trailing spaces are removed. The server validates that the employees exist and are available in the current tenant, and fully replaces the associations after deduplication.
   */
  operatingObjectNames?: string[];
  /**
   * @remarks
   * The unique code of the proxied user within the tenant. This parameter is used only when the identity mapping mode of the application credential is source_uid. You cannot use this parameter to bypass tenant or knowledge base permission validation.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The ID of the proxied WINNEXO platform user. This parameter is used only when the identity mapping mode of the application credential is winnexo_uid. You cannot use this parameter to bypass tenant or knowledge base permission validation.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The internal primary key of the new parent folder. If this parameter is omitted or set to null, the original parent folder is retained. If a non-null value is passed, knowledge base management permissions on the knowledge base to which the target parent folder belongs are required. This parameter cannot be committed together with digital employee associate or version summary configurations.
   * 
   * @example
   * 1001
   */
  parentId?: number;
  /**
   * @remarks
   * The new directory path. If this parameter is omitted or set to null, a new path is not explicitly specified and is processed by the directory service.
   * 
   * @example
   * /Product Knowledge Base
   */
  path?: string;
  /**
   * @remarks
   * The ID of the target tenant. This parameter is used for tenant routing in public requests. The server authentication chain validates access permissions based on this parameter. You cannot use this parameter to access unauthorized tenants.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      changeRecordEnabled: 'changeRecordEnabled',
      description: 'description',
      directoryId: 'directoryId',
      name: 'name',
      ooVisibilityMode: 'ooVisibilityMode',
      operatingObjectNames: 'operatingObjectNames',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      parentId: 'parentId',
      path: 'path',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      changeRecordEnabled: 'boolean',
      description: 'string',
      directoryId: 'string',
      name: 'string',
      ooVisibilityMode: 'string',
      operatingObjectNames: { 'type': 'array', 'itemType': 'string' },
      opsUserCode: 'string',
      opsUserId: 'string',
      parentId: 'number',
      path: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.operatingObjectNames)) {
      $dara.Model.validateArray(this.operatingObjectNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

