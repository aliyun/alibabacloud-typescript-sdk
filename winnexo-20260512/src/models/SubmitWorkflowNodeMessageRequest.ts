// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitWorkflowNodeMessageRequest extends $dara.Model {
  /**
   * @remarks
   * The optional platform application token used with a proxy user identity.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The collaboration workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cg_9401
   */
  collaborationGroupId?: string;
  /**
   * @remarks
   * The text content sent to the node. The content cannot be entirely blank.
   * 
   * This parameter is required.
   * 
   * @example
   * Summarize by region
   */
  content?: string;
  /**
   * @remarks
   * The current physical plan ID of the work item.
   * 
   * This parameter is required.
   * 
   * @example
   * plan_v3
   */
  instanceId?: string;
  /**
   * @remarks
   * The key of the workflow node. You can obtain this value from ListInstanceNodes.
   * 
   * This parameter is required.
   * 
   * @example
   * generate_report
   */
  nodeId?: string;
  /**
   * @remarks
   * The proxy user code. This parameter is used when the application is configured with source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy platform user ID. This parameter is used when the application is configured with winnexo_uid.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The optional business tenant ID. The value must be within the access scope of the caller identity.
   * 
   * @example
   * 10001
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      collaborationGroupId: 'collaborationGroupId',
      content: 'content',
      instanceId: 'instanceId',
      nodeId: 'nodeId',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      collaborationGroupId: 'string',
      content: 'string',
      instanceId: 'string',
      nodeId: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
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

