// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetCollaborationGroupBusinessScopeShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. When using the application proxy identity, specify the proxied user through opsUserId or opsUserCode based on the application configuration.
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
   * The whitelist of technical names for the attributes of the core object.
   * 
   * This parameter is required.
   * 
   * @example
   * ["name","stage"]
   */
  coreAttributeNamesShrink?: string;
  /**
   * @remarks
   * For the specified mode, pass 1 to 200 distinct core object IDs. For the ALL mode, pass an empty array or omit this parameter.
   * 
   * @example
   * ["opp_1001"]
   */
  coreObjectIdsShrink?: string;
  /**
   * @remarks
   * The technical name of the core object type for the business scope.
   * 
   * This parameter is required.
   * 
   * @example
   * opportunity
   */
  coreObjectType?: string;
  /**
   * @remarks
   * The directly associated analysis views. If omitted, this is processed as an empty list.
   * 
   * @example
   * [{"analysisName":"opportunity_summary","relationPath":["summarized_by"],"attributeNames":["name"]}]
   */
  directAnalysisViewsShrink?: string;
  /**
   * @remarks
   * The direct association configurations. If omitted, this is processed as an empty list.
   * 
   * @example
   * [{"targetObjectType":"account","relationPath":["belongs_to"],"attributeNames":["name"]}]
   */
  directRelationsShrink?: string;
  /**
   * @remarks
   * The current scope version. Pass 0 for the initial setup.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  expectedScopeVersion?: number;
  /**
   * @remarks
   * The technical name of the published semantic graph.
   * 
   * This parameter is required.
   * 
   * @example
   * sales_graph
   */
  graphName?: string;
  /**
   * @remarks
   * The indirect association configurations. If omitted, this is processed as an empty list.
   * 
   * @example
   * [{"targetObjectType":"customer","viaObjectType":"account","relationPath":["belongs_to","managed_by"],"attributeNames":["name"]}]
   */
  indirectRelationsShrink?: string;
  /**
   * @remarks
   * The user code of the proxied user within the tenant. Used only when the application is configured to proxy by external user code.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The WinNexo platform user ID of the proxied user. Used only when the application is configured to proxy by platform user ID.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The scope mode. Valid values:
   * - SPECIFIED: specified objects.
   * - ALL: all objects dynamically selected.
   * 
   * This parameter is required.
   * 
   * @example
   * SPECIFIED
   */
  scopeMode?: string;
  /**
   * @remarks
   * The ID of the target tenant. The caller must have access permissions for the target tenant. If omitted, the valid tenant is resolved based on existing identity rules.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      collaborationGroupId: 'collaborationGroupId',
      coreAttributeNamesShrink: 'coreAttributeNames',
      coreObjectIdsShrink: 'coreObjectIds',
      coreObjectType: 'coreObjectType',
      directAnalysisViewsShrink: 'directAnalysisViews',
      directRelationsShrink: 'directRelations',
      expectedScopeVersion: 'expectedScopeVersion',
      graphName: 'graphName',
      indirectRelationsShrink: 'indirectRelations',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      scopeMode: 'scopeMode',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      collaborationGroupId: 'string',
      coreAttributeNamesShrink: 'string',
      coreObjectIdsShrink: 'string',
      coreObjectType: 'string',
      directAnalysisViewsShrink: 'string',
      directRelationsShrink: 'string',
      expectedScopeVersion: 'number',
      graphName: 'string',
      indirectRelationsShrink: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      scopeMode: 'string',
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

