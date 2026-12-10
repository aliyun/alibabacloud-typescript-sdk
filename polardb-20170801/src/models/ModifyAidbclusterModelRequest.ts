// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAIDBClusterModelRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the OSS bucket for unregistered models. This parameter must be submitted together with the bucket path.
   * 
   * @example
   * model-bucket
   */
  customOssBucketName?: string;
  /**
   * @remarks
   * The path in the OSS bucket for unregistered models. This parameter must be submitted together with the bucket name.
   * 
   * @example
   * models/qwen
   */
  customOssBucketPath?: string;
  /**
   * @remarks
   * The PolarDB AI 3.0 logical instance ID. Usage notes: This operation is supported only for clusters with RayCluster-pod-based workers. MaaS clusters in the Bailian resource pool do not support this operation. Call the DescribeAIDBClusterAttribute operation to verify cluster compatibility.
   * 
   * This parameter is required.
   * 
   * @example
   * pm-2ze4x2mwo81knj08a
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The complete startup command, which replaces the current command.
   * 
   * @example
   * serve --model qwen
   */
  directCommand?: string;
  /**
   * @remarks
   * The new display name. If you do not specify this parameter, the existing display name is retained.
   * 
   * @example
   * my-flagship-chat
   */
  displayModelName?: string;
  /**
   * @remarks
   * Specifies whether to only preview the changes.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The environment variables to set incrementally. An empty string indicates that the value is set to null.
   * 
   * @example
   * {"MODE":"fast"}
   */
  environmentVariables?: { [key: string]: string };
  /**
   * @remarks
   * The registration version token required for model-level changes.
   * 
   * @example
   * OVERRIDE
   */
  expectedRegistrationVersion?: string;
  /**
   * @remarks
   * The target model name. Select a value from the ModelName parameter returned by the DescribeAvailableModels operation.
   * 
   * @example
   * Qwen3-32B
   */
  modelName?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The password or temporary token for the custom image registry. The value is not returned in the response.
   * 
   * @example
   * temporary-token
   */
  registryPassword?: string;
  /**
   * @remarks
   * The username for the custom image registry. This parameter must be submitted together with the password.
   * 
   * @example
   * reader
   */
  registryUsername?: string;
  /**
   * @remarks
   * The names of the environment variables to explicitly remove.
   * 
   * @example
   * ["OLD_MODE"]
   */
  removeEnvironmentVariables?: string[];
  /**
   * @remarks
   * Clears the instance overrides and reverts to the model configuration.
   * 
   * @example
   * true
   */
  resetInstanceOverride?: boolean;
  /**
   * @remarks
   * The worker restart mode. Valid values: inPlace and recreate.
   * 
   * @example
   * inPlace
   */
  restartMode?: string;
  /**
   * @remarks
   * The configuration scope. Valid values: model and instance. Default value: instance.
   * 
   * @example
   * instance
   */
  scope?: string;
  /**
   * @remarks
   * The full reference of the custom source image. This parameter is available only for dedicated deployments.
   * 
   * @example
   * registry.example.com/team/model:v2
   */
  userImage?: string;
  /**
   * @remarks
   * The maximum number of workers restarted per batch in a single MSD. Valid values: 1 to 30. This parameter takes effect only when RestartMode is set to inPlace.
   * 
   * @example
   * 8
   */
  workerBatchSize?: number;
  static names(): { [key: string]: string } {
    return {
      customOssBucketName: 'CustomOssBucketName',
      customOssBucketPath: 'CustomOssBucketPath',
      DBClusterId: 'DBClusterId',
      directCommand: 'DirectCommand',
      displayModelName: 'DisplayModelName',
      dryRun: 'DryRun',
      environmentVariables: 'EnvironmentVariables',
      expectedRegistrationVersion: 'ExpectedRegistrationVersion',
      modelName: 'ModelName',
      regionId: 'RegionId',
      registryPassword: 'RegistryPassword',
      registryUsername: 'RegistryUsername',
      removeEnvironmentVariables: 'RemoveEnvironmentVariables',
      resetInstanceOverride: 'ResetInstanceOverride',
      restartMode: 'RestartMode',
      scope: 'Scope',
      userImage: 'UserImage',
      workerBatchSize: 'WorkerBatchSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customOssBucketName: 'string',
      customOssBucketPath: 'string',
      DBClusterId: 'string',
      directCommand: 'string',
      displayModelName: 'string',
      dryRun: 'boolean',
      environmentVariables: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      expectedRegistrationVersion: 'string',
      modelName: 'string',
      regionId: 'string',
      registryPassword: 'string',
      registryUsername: 'string',
      removeEnvironmentVariables: { 'type': 'array', 'itemType': 'string' },
      resetInstanceOverride: 'boolean',
      restartMode: 'string',
      scope: 'string',
      userImage: 'string',
      workerBatchSize: 'number',
    };
  }

  validate() {
    if(this.environmentVariables) {
      $dara.Model.validateMap(this.environmentVariables);
    }
    if(Array.isArray(this.removeEnvironmentVariables)) {
      $dara.Model.validateArray(this.removeEnvironmentVariables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

