// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTodoShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If specified, the operation is performed as the user specified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The list of platform user IDs of the assignees. You can specify 1 to 100 IDs. Duplicate IDs are removed.
   * 
   * This parameter is required.
   * 
   * @example
   * ["10086","10087"]
   */
  assigneeUserIdsShrink?: string;
  /**
   * @remarks
   * The ID of the collaboration workspace. This parameter is optional.
   * 
   * @example
   * cg_123
   */
  collaborationGroupId?: string;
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
   * The priority.
   * 
   * @example
   * MEDIUM
   */
  priority?: string;
  /**
   * @remarks
   * The list of questions. You can specify 1 to N questions.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"question":"Whether to approve","mode":"SINGLE_CHOICE","required":"true","options":[{"label":"Approve","description":"Additional description for the option","recommended":"false"}],"allowCustom":"false","customLabel":"Other","customPlaceholder":"Please specify","customMaxLength":"200","placeholder":"Please enter","maxLength":"500"}]
   */
  questionsShrink?: string;
  /**
   * @remarks
   * The source context. The value is passed through and stored in the database as-is without verification.
   * 
   * This parameter is required.
   * 
   * @example
   * {"source":"openapi"}
   */
  sourceContextShrink?: string;
  /**
   * @remarks
   * The source of the to-do item. Only OPEN_API is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * OPEN_API
   */
  sourceType?: string;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. If not specified, the default tenant of the caller is used.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * The title of the to-do item. The title can be up to 200 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Governance approval
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      assigneeUserIdsShrink: 'assigneeUserIds',
      collaborationGroupId: 'collaborationGroupId',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      priority: 'priority',
      questionsShrink: 'questions',
      sourceContextShrink: 'sourceContext',
      sourceType: 'sourceType',
      tenantId: 'tenantId',
      title: 'title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      assigneeUserIdsShrink: 'string',
      collaborationGroupId: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      priority: 'string',
      questionsShrink: 'string',
      sourceContextShrink: 'string',
      sourceType: 'string',
      tenantId: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

