// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLoopieThreadRequestVariables extends $dara.Model {
  /**
   * @remarks
   * The name of the Simple Log Service project.
   * 
   * @example
   * demo-project
   */
  project?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * @example
   * demo-workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      project: 'project',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      project: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateLoopieThreadRequest extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This parameter does not take effect. Specify the AgentSpace to which the session belongs by using attributes.agentspace.
   * 
   * @example
   * demo-space
   */
  agentspace?: string;
  /**
   * @remarks
   * The attributes of the session. For a global assistant session, you must set agentspace to the name of the AgentSpace, entry_type to global_assistant, and business_region to the ID of the region where your business is located.
   * 
   * @example
   * {"agentspace":"demo-space","entry_type":"global_assistant","business_region":"cn-beijing"}
   */
  attributes?: { [key: string]: string };
  /**
   * @remarks
   * The title of the session, which helps identify the session in the session list.
   * 
   * @example
   * Analyze evaluation results
   */
  title?: string;
  /**
   * @remarks
   * Optional. The workspace and Simple Log Service project associated with the session. You do not need to specify this parameter when you use the global assistant.
   * 
   * @example
   * {"workspace":"demo-workspace","project":"demo-project"}
   */
  variables?: CreateLoopieThreadRequestVariables;
  static names(): { [key: string]: string } {
    return {
      agentspace: 'agentspace',
      attributes: 'attributes',
      title: 'title',
      variables: 'variables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentspace: 'string',
      attributes: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      title: 'string',
      variables: CreateLoopieThreadRequestVariables,
    };
  }

  validate() {
    if(this.attributes) {
      $dara.Model.validateMap(this.attributes);
    }
    if(this.variables && typeof (this.variables as any).validate === 'function') {
      (this.variables as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

