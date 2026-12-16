// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCrossCloudExportPipelineRunRequest extends $dara.Model {
  /**
   * @remarks
   * The cross-cloud deployment environment ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 101
   */
  deploymentEnvironmentId?: number;
  /**
   * @remarks
   * The release notes.
   * 
   * @example
   * Export premium statistics
   */
  description?: string;
  /**
   * @remarks
   * The name of the deployment package.
   * 
   * This parameter is required.
   * 
   * @example
   * SIT to UAT
   */
  name?: string;
  /**
   * @remarks
   * The IDs of the top-level objects in the source workspace to be published. You can specify 1 to 100 IDs at a time. Each ID must contain non-whitespace characters.
   * 
   * This parameter is required.
   * 
   * @example
   * ["8600000000000000001"]
   */
  objectIds?: string[];
  /**
   * @remarks
   * The source workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 10000
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      deploymentEnvironmentId: 'DeploymentEnvironmentId',
      description: 'Description',
      name: 'Name',
      objectIds: 'ObjectIds',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deploymentEnvironmentId: 'number',
      description: 'string',
      name: 'string',
      objectIds: { 'type': 'array', 'itemType': 'string' },
      projectId: 'number',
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

