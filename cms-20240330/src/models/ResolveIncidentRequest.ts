// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ResolveIncidentRequest extends $dara.Model {
  /**
   * @remarks
   * The contact ID of the operator.
   * 
   * @example
   * user-contact-001
   */
  operatorContactId?: string;
  /**
   * @remarks
   * The name of the operator.
   * 
   * @example
   * Zhang San
   */
  operatorName?: string;
  /**
   * @remarks
   * The root cause category.
   * 
   * @example
   * CONFIGURATION_ERROR
   */
  rootCauseCategory?: string;
  /**
   * @remarks
   * The description of the Solutions.
   * 
   * @example
   * Normal operation restored after restarting the service
   */
  solution?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * @example
   * workspace-test
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      operatorContactId: 'operatorContactId',
      operatorName: 'operatorName',
      rootCauseCategory: 'rootCauseCategory',
      solution: 'solution',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operatorContactId: 'string',
      operatorName: 'string',
      rootCauseCategory: 'string',
      solution: 'string',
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

