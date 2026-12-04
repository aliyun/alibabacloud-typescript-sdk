// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetScheduledTaskUnderstandDetailShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If you pass this parameter, the operation is executed as the user specified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The ID of the collaboration group to which the task belongs, such as cg_101. If you pass this parameter, a group space task is created, and the caller must be a valid group member. If this parameter is empty, a personal task is created.
   * 
   * @example
   * exampleCollaborationGroupId
   */
  collaborationGroupId?: string;
  /**
   * @remarks
   * The name of the active digital employee. This parameter is empty if no digital employee is configured.
   * 
   * This parameter is required.
   * 
   * @example
   * ["pcitc-magent"]
   */
  digitalEmployeeNameShrink?: string;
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
   * The segments.
   */
  segmentsShrink?: string;
  /**
   * @remarks
   * The ID of the effective tenant.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * The natural language task description.
   * 
   * @example
   * string_value
   */
  userInput?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      collaborationGroupId: 'collaborationGroupId',
      digitalEmployeeNameShrink: 'digitalEmployeeName',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      segmentsShrink: 'segments',
      tenantId: 'tenantId',
      userInput: 'userInput',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      collaborationGroupId: 'string',
      digitalEmployeeNameShrink: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      segmentsShrink: 'string',
      tenantId: 'string',
      userInput: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

