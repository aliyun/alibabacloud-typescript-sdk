// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCollaborationGroupBusinessScopeOptionsRequestDirectRelations extends $dara.Model {
  /**
   * @remarks
   * The technical name of the one-hop relation starting from the core object. It must be exactly one hop.
   * 
   * @example
   * ["belongs_to"]
   */
  relationPath?: string[];
  /**
   * @remarks
   * The technical name of the directly related object type.
   * 
   * @example
   * account
   */
  targetObjectType?: string;
  static names(): { [key: string]: string } {
    return {
      relationPath: 'relationPath',
      targetObjectType: 'targetObjectType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      relationPath: { 'type': 'array', 'itemType': 'string' },
      targetObjectType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.relationPath)) {
      $dara.Model.validateArray(this.relationPath);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupBusinessScopeOptionsRequest extends $dara.Model {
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
   * The ID of the collaboration space, such as cg_123456.
   * 
   * This parameter is required.
   * 
   * @example
   * cg_123456
   */
  collaborationGroupId?: string;
  /**
   * @remarks
   * The technical name of the core object type for the business scope. If omitted, only core object type candidates are returned.
   * 
   * @example
   * opportunity
   */
  coreObjectType?: string;
  /**
   * @remarks
   * The selected direct relations. After submission, the two-hop candidates that can be further expanded and the corresponding attribute whitelist are returned.
   * 
   * @example
   * [{"targetObjectType":"account","relationPath":["belongs_to"]}]
   */
  directRelations?: GetCollaborationGroupBusinessScopeOptionsRequestDirectRelations[];
  /**
   * @remarks
   * The technical name of the published semantic graph. If omitted, only configurable graphs are returned.
   * 
   * @example
   * sales_graph
   */
  graphName?: string;
  /**
   * @remarks
   * Specifies whether to return the attribute candidates for the core object, selected relations, and analysis views at the same time. Default value: true.
   * 
   * @example
   * true
   */
  includeAttributeOptions?: boolean;
  /**
   * @remarks
   * The identifier value of the proxy user, which corresponds to the identifier configured in the application credentials (winnexo_uid, source_uid, or user attribute code). Pass either this parameter or opsUserId. If both are passed, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The identifier value of the proxy user, which corresponds to the identifier configured in the application credentials (winnexo_uid, source_uid, or user attribute code). Pass either this parameter or opsUserCode. If both are passed, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. If not specified, the default tenant of the caller is used.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      collaborationGroupId: 'collaborationGroupId',
      coreObjectType: 'coreObjectType',
      directRelations: 'directRelations',
      graphName: 'graphName',
      includeAttributeOptions: 'includeAttributeOptions',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      collaborationGroupId: 'string',
      coreObjectType: 'string',
      directRelations: { 'type': 'array', 'itemType': GetCollaborationGroupBusinessScopeOptionsRequestDirectRelations },
      graphName: 'string',
      includeAttributeOptions: 'boolean',
      opsUserCode: 'string',
      opsUserId: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.directRelations)) {
      $dara.Model.validateArray(this.directRelations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

