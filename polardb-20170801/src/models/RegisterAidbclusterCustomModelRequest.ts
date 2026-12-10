// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RegisterAIDBClusterCustomModelRequest extends $dara.Model {
  /**
   * @remarks
   * The foundation model. Required for new registrations. If omitted during an update, the original value is retained.
   * 
   * @example
   * qwen3.6-plus
   */
  baseModel?: string;
  /**
   * @remarks
   * The container startup environment variables. Variable names cannot be empty or contain whitespace. Variable values can be empty strings.
   * 
   * @example
   * {"HF_HOME":"/cache/hf","EMPTY_VALUE":""}
   */
  containerEnv?: { [key: string]: string };
  /**
   * @remarks
   * The name of the OSS bucket. Required only when Source is set to oss.
   * 
   * @example
   * my-model-bucket
   */
  customOssBucketName?: string;
  /**
   * @remarks
   * The model path in the OSS bucket. Required only when Source is set to oss. The path must start with a forward slash (/).
   * 
   * @example
   * models/qwen3
   */
  customOssBucketPath?: string;
  /**
   * @remarks
   * The GPU instance type used for model deployment. Required when configuring deployment parameters.
   * 
   * @example
   * polardb.gpu.gn8is.4xlarge
   */
  DBInstanceClass?: string;
  /**
   * @remarks
   * The direct startup command for the model container.
   * 
   * @example
   * python -m vllm.entrypoints.openai.api_server
   */
  directCommand?: string;
  /**
   * @remarks
   * The display name in the candidate list and the initial name for client invocation.
   * 
   * @example
   * my-qwen3
   */
  displayModelName?: string;
  /**
   * @remarks
   * The full reference of the customer-owned inference image, in the format of registry/repository:tag.
   * 
   * @example
   * registry.example.com/customer/model:v1
   */
  imageName?: string;
  /**
   * @remarks
   * The inference engine. Required when configuring deployment parameters. Valid values: vllm and sglang.
   * 
   * @example
   * vllm
   */
  inferenceEngine?: string;
  /**
   * @remarks
   * The custom model registration key and model directory name.
   * 
   * This parameter is required.
   * 
   * @example
   * Qwen3-32B
   */
  modelName?: string;
  /**
   * @remarks
   * The model startup parameters. Parameter keys must start with --.
   * 
   * @example
   * {"--max-model-len":"32768"}
   */
  modelParams?: { [key: string]: string };
  /**
   * @remarks
   * The ID of the AI cache instance for the PFS source.
   * 
   * @example
   * pfs-example
   */
  pfsInstanceId?: string;
  /**
   * @remarks
   * The absolute weight directory for the PFS source.
   * 
   * @example
   * /weights/my-qwen
   */
  pfsPath?: string;
  /**
   * @remarks
   * The exact model name in the public weight directory.
   * 
   * @example
   * qwen3.6-plus
   */
  publicWeightId?: string;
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
   * The password or temporary token for the customer image repository. Required when ImageName is specified. Can be omitted for anonymous images, but must be provided in pairs with the username.
   * 
   * @example
   * temporary-token
   */
  registryPassword?: string;
  /**
   * @remarks
   * The username for the customer image repository. Required when ImageName is specified. Can be omitted for anonymous images, but must be provided in pairs with the password.
   * 
   * @example
   * temporary-user
   */
  registryUsername?: string;
  /**
   * @remarks
   * The source of the model weights. Valid values: oss, pfs, and public. If omitted, the default value is oss.
   * 
   * @example
   * pfs
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      baseModel: 'BaseModel',
      containerEnv: 'ContainerEnv',
      customOssBucketName: 'CustomOssBucketName',
      customOssBucketPath: 'CustomOssBucketPath',
      DBInstanceClass: 'DBInstanceClass',
      directCommand: 'DirectCommand',
      displayModelName: 'DisplayModelName',
      imageName: 'ImageName',
      inferenceEngine: 'InferenceEngine',
      modelName: 'ModelName',
      modelParams: 'ModelParams',
      pfsInstanceId: 'PfsInstanceId',
      pfsPath: 'PfsPath',
      publicWeightId: 'PublicWeightId',
      regionId: 'RegionId',
      registryPassword: 'RegistryPassword',
      registryUsername: 'RegistryUsername',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      baseModel: 'string',
      containerEnv: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      customOssBucketName: 'string',
      customOssBucketPath: 'string',
      DBInstanceClass: 'string',
      directCommand: 'string',
      displayModelName: 'string',
      imageName: 'string',
      inferenceEngine: 'string',
      modelName: 'string',
      modelParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      pfsInstanceId: 'string',
      pfsPath: 'string',
      publicWeightId: 'string',
      regionId: 'string',
      registryPassword: 'string',
      registryUsername: 'string',
      source: 'string',
    };
  }

  validate() {
    if(this.containerEnv) {
      $dara.Model.validateMap(this.containerEnv);
    }
    if(this.modelParams) {
      $dara.Model.validateMap(this.modelParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

