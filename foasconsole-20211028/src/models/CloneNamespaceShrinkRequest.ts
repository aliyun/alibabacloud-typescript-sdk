// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CloneNamespaceShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to clone stream jobs with state.
   * 
   * @example
   * true
   */
  cloneDeploymentWithState?: boolean;
  /**
   * @remarks
   * The clone type.
   * 
   * @example
   * PART
   */
  cloneType?: string;
  /**
   * @remarks
   * The version identifier in the clone configuration.
   * 
   * @example
   * V2
   */
  cloneVersion?: string;
  /**
   * @remarks
   * The deployment clone type. Valid values: ALL, PART.
   * 
   * @example
   * ALL
   */
  deploymentCloneType?: string;
  /**
   * @remarks
   * The IDs of the deployed jobs to clone.
   */
  deploymentIdsShrink?: string;
  /**
   * @remarks
   * The error handling policy for cloning failures.
   * 
   * @example
   * SKIP
   */
  errorHandlingMode?: string;
  /**
   * @remarks
   * The region ID of the source and destination workspaces.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The clone mode for running stream jobs. Valid values: SKIP, DO_NOT_SKIP.
   * 
   * @example
   * SKIP
   */
  runningStreamDeploymentCloneMode?: string;
  /**
   * @remarks
   * The list of resource types selected for cloning.
   */
  selectedCloneTypesShrink?: string;
  /**
   * @remarks
   * The ID of the source workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * f-cn-wwo36qj****
   */
  sourceInstanceId?: string;
  /**
   * @remarks
   * The name of the source project.
   * 
   * This parameter is required.
   * 
   * @example
   * di-59084344584****
   */
  sourceNamespace?: string;
  /**
   * @remarks
   * The ID of the destination workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * f-cn-wwo36qk****
   */
  targetInstanceId?: string;
  /**
   * @remarks
   * The name of the destination project.
   * 
   * This parameter is required.
   * 
   * @example
   * di-59084344585****
   */
  targetNamespace?: string;
  static names(): { [key: string]: string } {
    return {
      cloneDeploymentWithState: 'CloneDeploymentWithState',
      cloneType: 'CloneType',
      cloneVersion: 'CloneVersion',
      deploymentCloneType: 'DeploymentCloneType',
      deploymentIdsShrink: 'DeploymentIds',
      errorHandlingMode: 'ErrorHandlingMode',
      region: 'Region',
      runningStreamDeploymentCloneMode: 'RunningStreamDeploymentCloneMode',
      selectedCloneTypesShrink: 'SelectedCloneTypes',
      sourceInstanceId: 'SourceInstanceId',
      sourceNamespace: 'SourceNamespace',
      targetInstanceId: 'TargetInstanceId',
      targetNamespace: 'TargetNamespace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloneDeploymentWithState: 'boolean',
      cloneType: 'string',
      cloneVersion: 'string',
      deploymentCloneType: 'string',
      deploymentIdsShrink: 'string',
      errorHandlingMode: 'string',
      region: 'string',
      runningStreamDeploymentCloneMode: 'string',
      selectedCloneTypesShrink: 'string',
      sourceInstanceId: 'string',
      sourceNamespace: 'string',
      targetInstanceId: 'string',
      targetNamespace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

