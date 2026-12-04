// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateShareRequest extends $dara.Model {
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
   * The output item ID.
   * 
   * @example
   * exampleOutputItemId
   */
  outputItemId?: string;
  /**
   * @remarks
   * The output name. This parameter must be used together with sessionId.
   * 
   * @example
   * Quarterly_Review.pptx
   */
  outputItemName?: string;
  /**
   * @remarks
   * Specifies whether to refresh the sharing link. This is supported only for output items that have sharing enabled or are being enabled in the current request.
   * 
   * @example
   * false
   */
  refreshShareLink?: boolean;
  /**
   * @remarks
   * The session ID.
   * 
   * @example
   * exampleSessionId
   */
  sessionId?: string;
  /**
   * @remarks
   * The sharing scope. Valid values:
   * - PUBLIC: accessible to all users
   * - SPECIFIED: accessible to specified users or user groups
   * 
   * @example
   * SPECIFIED
   */
  shareAccessType?: string;
  /**
   * @remarks
   * Specifies whether sharing is enabled.
   * 
   * @example
   * true
   */
  shareEnabled?: boolean;
  /**
   * @remarks
   * The list of user group IDs for the specified scope. Pass an empty array to clear the list.
   * 
   * @example
   * ["group-1"]
   */
  shareUserGroupIds?: string[];
  /**
   * @remarks
   * The list of platform user IDs for the specified scope. Pass an empty array to clear the list.
   * 
   * @example
   * [10001]
   */
  shareUserIds?: number[];
  /**
   * @remarks
   * The type of the current permission. Valid values:
   * - period: period type
   * - objective: objective type
   * - kr: key result type
   * 
   * This parameter is required.
   * 
   * @example
   * outputItem
   */
  targetType?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      outputItemId: 'outputItemId',
      outputItemName: 'outputItemName',
      refreshShareLink: 'refreshShareLink',
      sessionId: 'sessionId',
      shareAccessType: 'shareAccessType',
      shareEnabled: 'shareEnabled',
      shareUserGroupIds: 'shareUserGroupIds',
      shareUserIds: 'shareUserIds',
      targetType: 'targetType',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      outputItemId: 'string',
      outputItemName: 'string',
      refreshShareLink: 'boolean',
      sessionId: 'string',
      shareAccessType: 'string',
      shareEnabled: 'boolean',
      shareUserGroupIds: { 'type': 'array', 'itemType': 'string' },
      shareUserIds: { 'type': 'array', 'itemType': 'number' },
      targetType: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.shareUserGroupIds)) {
      $dara.Model.validateArray(this.shareUserGroupIds);
    }
    if(Array.isArray(this.shareUserIds)) {
      $dara.Model.validateArray(this.shareUserIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

