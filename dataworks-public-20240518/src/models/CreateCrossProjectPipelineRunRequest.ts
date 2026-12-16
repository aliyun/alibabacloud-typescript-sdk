// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCrossProjectPipelineRunRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cross-workspace deployment environment.
   * 
   * This parameter is required.
   * 
   * @example
   * 101
   */
  deploymentEnvironmentId?: number;
  /**
   * @remarks
   * The deployment description.
   * 
   * @example
   * This is a business process created by calling the API operation
   */
  description?: string;
  /**
   * @remarks
   * The list of top-level object IDs from the source workspace to be deployed. The list must contain exactly one object. Child objects of composite objects such as workflows are automatically included by the system.
   * 
   * This parameter is required.
   * 
   * @example
   * ["1"]
   */
  objectIds?: string[];
  /**
   * @remarks
   * The ID of the DataWorks workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 10000
   */
  projectId?: number;
  /**
   * @remarks
   * The deployment type.
   * 
   * This parameter is required.
   * 
   * @example
   * Online
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      deploymentEnvironmentId: 'DeploymentEnvironmentId',
      description: 'Description',
      objectIds: 'ObjectIds',
      projectId: 'ProjectId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deploymentEnvironmentId: 'number',
      description: 'string',
      objectIds: { 'type': 'array', 'itemType': 'string' },
      projectId: 'number',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.objectIds)) {
      $dara.Model.validateArray(this.objectIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

