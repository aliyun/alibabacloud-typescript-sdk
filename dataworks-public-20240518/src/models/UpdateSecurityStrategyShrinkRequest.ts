// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSecurityStrategyShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotence parameter. Used to prevent duplicate operations caused by multiple calls.
   * 
   * @example
   * 1AFAE64E-D1BE-432B-A9*****
   */
  clientToken?: string;
  /**
   * @remarks
   * The policy content. The content is constrained by SecurityStrategySchema.
   * 
   * This parameter is required.
   */
  contentShrink?: string;
  /**
   * @remarks
   * **The policy description.**
   * 
   * @example
   * Controls the security behavior of query results in the DataAnalysis module
   */
  description?: string;
  /**
   * @remarks
   * **The policy ID.**
   * 
   * This parameter is required.
   * 
   * @example
   * 13
   */
  id?: number;
  /**
   * @remarks
   * **The policy name.**
   * 
   * @example
   * Default DataAnalysis policy
   */
  name?: string;
  /**
   * @remarks
   * **The list of associated workspace IDs.**
   */
  workspacesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      contentShrink: 'Content',
      description: 'Description',
      id: 'Id',
      name: 'Name',
      workspacesShrink: 'Workspaces',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      contentShrink: 'string',
      description: 'string',
      id: 'number',
      name: 'string',
      workspacesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

