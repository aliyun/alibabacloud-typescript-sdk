// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateThreadRequestVariables extends $dara.Model {
  /**
   * @remarks
   * The name of the Simple Log Service project associated with the thread.
   * 
   * @example
   * etl-dev
   */
  project?: string;
  /**
   * @remarks
   * The name of the workspace associated with the thread.
   * 
   * @example
   * order-workspace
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

export class CreateThreadRequest extends $dara.Model {
  /**
   * @remarks
   * The custom attributes of the thread. Both keys and values are strings. You can use them to tag the thread or carry business context.
   * 
   * @example
   * {"date":"2026-08"}
   */
  attributes?: { [key: string]: string };
  /**
   * @remarks
   * The thread title. You do not need to specify this parameter during creation. The service automatically generates and maintains the thread title based on the conversation content. To customize the title, call UpdateThread after the thread is created.
   * 
   * @example
   * Troubleshoot abnormal order volume
   */
  title?: string;
  /**
   * @remarks
   * The context variables of the thread, which are used to restrict the thread to the specified Simple Log Service resources.
   */
  variables?: CreateThreadRequestVariables;
  static names(): { [key: string]: string } {
    return {
      attributes: 'attributes',
      title: 'title',
      variables: 'variables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributes: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      title: 'string',
      variables: CreateThreadRequestVariables,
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

