// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWorkflowInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The required acceptance criteria for the workflow.
   * 
   * This parameter is required.
   * 
   * @example
   * Complete all approval nodes and generate the report
   */
  acceptanceCriteria?: string;
  /**
   * @remarks
   * The platform application token issued by the console. If you specify this parameter, the operation is executed as the user identified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The unique requirement ID in the workspace. Repeated requests are idempotent.
   * 
   * This parameter is required.
   * 
   * @example
   * REQ-1001
   */
  businessId?: string;
  /**
   * @remarks
   * The ID of the collaboration workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * cg_20261016_abc123
   */
  collaborationGroupId?: string;
  /**
   * @remarks
   * The display label of the external initiator.
   * 
   * @example
   * External initiator Zhang San
   */
  initiator?: string;
  /**
   * @remarks
   * The proxy user identifier that corresponds to the identifier configured in the application credential, such as winnexo_uid, source_uid, or a user attribute code. Specify either opsUserId or opsUserCode. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user identifier that corresponds to the identifier configured in the application credential, such as winnexo_uid, source_uid, or a user attribute code. Specify either opsUserId or opsUserCode. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The priority of the work item.
   * 
   * @example
   * HIGH
   */
  priority?: string;
  /**
   * @remarks
   * The ID of the workflow template. The maximum length is 64 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * wft_20261016_abc123
   */
  templateId?: string;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. For winnexo-cli, pass this parameter explicitly by using --tenant-id.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * The title of the requirement.
   * 
   * This parameter is required.
   * 
   * @example
   * Quarterly business analysis report
   */
  title?: string;
  /**
   * @remarks
   * The business variable object. The tags field can be a list of string tags.
   * 
   * @example
   * {"tags":["Quarterly report"]}
   */
  variables?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      acceptanceCriteria: 'acceptanceCriteria',
      appToken: 'appToken',
      businessId: 'businessId',
      collaborationGroupId: 'collaborationGroupId',
      initiator: 'initiator',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      priority: 'priority',
      templateId: 'templateId',
      tenantId: 'tenantId',
      title: 'title',
      variables: 'variables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptanceCriteria: 'string',
      appToken: 'string',
      businessId: 'string',
      collaborationGroupId: 'string',
      initiator: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      priority: 'string',
      templateId: 'string',
      tenantId: 'string',
      title: 'string',
      variables: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.variables) {
      $dara.Model.validateMap(this.variables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

