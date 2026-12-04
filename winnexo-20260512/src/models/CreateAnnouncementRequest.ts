// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAnnouncementRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If this parameter is specified, the operation is executed as the user identified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The returned content.
   * 
   * This parameter is required.
   * 
   * @example
   * The system will be under maintenance tonight
   */
  content?: string;
  /**
   * @remarks
   * The display page. Valid values: ALL, FRONTEND, and BACKEND.
   * 
   * @example
   * ALL
   */
  displayPage?: string;
  /**
   * @remarks
   * The display type and group label.
   * 
   * @example
   * LIST
   */
  displayType?: string;
  /**
   * @remarks
   * The custom effective end time.
   * 
   * @example
   * 2026-08-21T14:00:00+08:00
   */
  effectiveEnd?: string;
  /**
   * @remarks
   * The effective start time in ISO 8601 format with a time zone. If this parameter is not specified, the announcement takes effect immediately.
   * 
   * @example
   * 2026-08-20T14:00:00+08:00
   */
  effectiveStart?: string;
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
   * The priority. Valid values:
   * 
   * This parameter is required.
   * 
   * @example
   * GENERAL
   */
  priority?: string;
  /**
   * @remarks
   * Specifies whether to publish the announcement immediately after creation.
   * 
   * @example
   * false
   */
  publishNow?: boolean;
  /**
   * @remarks
   * The list of system role codes. This parameter is used when targetRoleMode is set to SPECIFIED.
   * 
   * @example
   * ["SYSTEM_ADMIN"]
   */
  targetRoleCodes?: string[];
  /**
   * @remarks
   * The target role scope. Valid values: ALL and SPECIFIED.
   * 
   * @example
   * ALL
   */
  targetRoleMode?: string;
  /**
   * @remarks
   * The list of target tenant IDs. This parameter is used when targetTenantMode is set to SPECIFIED.
   * 
   * @example
   * [10000]
   */
  targetTenantIds?: number[];
  /**
   * @remarks
   * The target tenant scope. Valid values: ALL and SPECIFIED.
   * 
   * @example
   * ALL
   */
  targetTenantMode?: string;
  /**
   * @remarks
   * The ID of the tenant where the announcement takes effect.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * The title of the reserved meeting.
   * 
   * This parameter is required.
   * 
   * @example
   * System maintenance notice
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      content: 'content',
      displayPage: 'displayPage',
      displayType: 'displayType',
      effectiveEnd: 'effectiveEnd',
      effectiveStart: 'effectiveStart',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      priority: 'priority',
      publishNow: 'publishNow',
      targetRoleCodes: 'targetRoleCodes',
      targetRoleMode: 'targetRoleMode',
      targetTenantIds: 'targetTenantIds',
      targetTenantMode: 'targetTenantMode',
      tenantId: 'tenantId',
      title: 'title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      content: 'string',
      displayPage: 'string',
      displayType: 'string',
      effectiveEnd: 'string',
      effectiveStart: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      priority: 'string',
      publishNow: 'boolean',
      targetRoleCodes: { 'type': 'array', 'itemType': 'string' },
      targetRoleMode: 'string',
      targetTenantIds: { 'type': 'array', 'itemType': 'number' },
      targetTenantMode: 'string',
      tenantId: 'string',
      title: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.targetRoleCodes)) {
      $dara.Model.validateArray(this.targetRoleCodes);
    }
    if(Array.isArray(this.targetTenantIds)) {
      $dara.Model.validateArray(this.targetTenantIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

