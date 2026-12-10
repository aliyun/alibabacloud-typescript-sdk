// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAIDBClusterRequestTimeSlices extends $dara.Model {
  /**
   * @remarks
   * The start time of the task. Specify the time in the `YYYY-MM-DDThh:mm:ssZ` format. The time must be in UTC.
   * 
   * @example
   * 1758729600
   */
  beginTime?: number;
  /**
   * @remarks
   * The end time of the query. The end time must be later than the start time. Specify the time in the `YYYY-MM-DDThh:mmZ` format. The time must be in UTC.
   * 
   * @example
   * 1758733200
   */
  endTime?: number;
  static names(): { [key: string]: string } {
    return {
      beginTime: 'BeginTime',
      endTime: 'EndTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginTime: 'number',
      endTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAIDBClusterRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the cluster is managed by an ACK cluster.
   * 
   * @example
   * yes
   */
  ackAdmin?: string;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal. Valid values:
   * 
   * - **true**: enables auto-renewal.
   * - **false**: disables auto-renewal.
   * 
   * Default value: **false**.
   * 
   * > This parameter takes effect only when the **PayType** parameter is set to **Prepaid**.
   * 
   * @example
   * false
   */
  autoRenew?: string;
  /**
   * @remarks
   * Specifies whether to automatically use a coupon. Valid values:
   * * true (default): uses a coupon.
   * * false: does not use a coupon.
   * 
   * @example
   * false
   */
  autoUseCoupon?: boolean;
  /**
   * @remarks
   * The initial model capacity of the instance. It must be a positive integer. A capacity unit of 1000 is equivalent to one L20N GPU.
   * 
   * @example
   * 4000
   */
  capacity?: number;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can generate the token on the client side. Ensure that the token is unique across different requests. The token is case-sensitive and can be up to 64 ASCII characters in length.
   * 
   * @example
   * 6000170000591aed949d0f54a343f1a4233c1e7d1c5c******
   */
  clientToken?: string;
  /**
   * @remarks
   * The container environment variables for the dedicated model, configured based on the desired state.
   * 
   * @example
   * {"MODE":"fast"}
   */
  containerEnv?: { [key: string]: string };
  /**
   * @remarks
   * Specifies whether to create a public endpoint.
   * 
   * @example
   * ON
   */
  createPublicEndpoint?: string;
  /**
   * @remarks
   * The description of the cluster. Fuzzy match is supported.
   * 
   * @example
   * test
   */
  DBClusterDescription?: string;
  /**
   * @remarks
   * The PolarDB instance ID on which the application depends.
   * 
   * @example
   * pc-******************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The node specifications. It must be active and available for sale in the target region, and compatible with the selected model (ModelName) and GPU type. Example: polar.pg.g8.8xlarge.gu30 (the actual specification used by AI clusters of the same product, and you must still confirm its availability in the target region and compatibility with the ModelName and GPU type before invoking the API). If the specification is not active, the P_ILLEGAL_CUSTOM_SPEC error is returned. For custom models, you can invoke DescribeAvailableModels to query the model list. The DBInstanceClass field in Items indicates the deployment specification registered for the custom model. For built-in models, this field may currently return a null value and cannot be used as the sole basis for specification discovery.
   * 
   * @example
   * polar.pg.g8.8xlarge.gu30
   */
  DBNodeClass?: string;
  /**
   * @remarks
   * The deployment mode. Valid values: shared and dedicated. If this parameter is not specified, the existing configuration is used.
   * 
   * @example
   * dedicated
   */
  deployForm?: string;
  /**
   * @remarks
   * The complete startup command for the dedicated model.
   * 
   * @example
   * serve --model qwen
   */
  directCommand?: string;
  /**
   * @remarks
   * The model invocation name for clients.
   * 
   * @example
   * my-chat
   */
  displayModelName?: string;
  /**
   * @remarks
   * The extension.
   * 
   * @example
   * maas
   */
  extension?: string;
  /**
   * @remarks
   * The inference engine.
   * 
   * @example
   * sglang
   */
  inferenceEngine?: string;
  /**
   * @remarks
   * The ACK cluster ID.
   * 
   * @example
   * c1234567890abcdef
   */
  kubeClusterId?: string;
  /**
   * @remarks
   * The Kubernetes configuration.
   * 
   * @example
   * apiVersion: v1
   * clusters: []
   * contexts: []
   * kind: Config
   * users: []
   */
  kubeConfig?: string;
  /**
   * @remarks
   * The Kubernetes cluster management mode.
   * 
   * @example
   * self_k8s
   */
  kubeManagement?: string;
  /**
   * @remarks
   * The deployment type.
   * 
   * @example
   * aideploy
   */
  kubeType?: string;
  /**
   * @remarks
   * The Kubernetes configuration.
   * 
   * @example
   * {"namespace":"default"}
   */
  kubernetesConfig?: string;
  /**
   * @remarks
   * The management mode.
   * 
   * @example
   * ack
   */
  managementMode?: string;
  /**
   * @remarks
   * The model name.
   * 
   * @example
   * Qwen3-30B-A3B
   */
  modelName?: string;
  /**
   * @remarks
   * The model operator space.
   * 
   * @example
   * pms-xxx
   */
  modelSpace?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The password.
   * 
   * @example
   * Example@123
   */
  password?: string;
  /**
   * @remarks
   * The billing method. Valid values: 
   * 
   * - **Postpaid**: pay-as-you-go.
   * - **Prepaid**: subscription.
   * 
   * This parameter is required.
   * 
   * @example
   * Postpaid
   */
  payType?: string;
  /**
   * @remarks
   * The subscription period. This parameter is required when the billing method is **Prepaid**. Specifies whether the subscription cluster is billed on a yearly or monthly basis. 
   * 
   * - **Year**: yearly.
   * - **Month**: monthly.
   * 
   * @example
   * 5
   */
  period?: string;
  /**
   * @remarks
   * The coupon code. If this parameter is not specified, the default coupon is used.
   * 
   * @example
   * 727xxxxxx934
   */
  promotionCode?: string;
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
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The security group ID. This parameter is actually required. If it is not provided, the server may return errors such as InternalError (500). Make sure to specify this parameter. You can call the ECS DescribeSecurityGroups operation to obtain the security group ID.
   * 
   * @example
   * sg-bp**************
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The storage space.
   * 
   * @example
   * 1024
   */
  storageSpace?: number;
  /**
   * @remarks
   * The storage type.
   * 
   * @example
   * essdpl0
   */
  storageType?: string;
  /**
   * @remarks
   * The pay-as-you-go time ranges.
   * 
   * @example
   * []
   */
  timeSlices?: CreateAIDBClusterRequestTimeSlices[];
  /**
   * @remarks
   * The subscription duration. This parameter is required when the billing method is **Prepaid**.
   * - When **Period** is set to **Month**, **UsedTime** must be an integer in the range of `[1-9]`.
   * - When **Period** is set to **Year**, **UsedTime** must be an integer in the range of `[1-3]`.
   * 
   * @example
   * 1
   */
  usedTime?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-*******************
   */
  VPCId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-**********
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-beijing-i
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      ackAdmin: 'AckAdmin',
      autoRenew: 'AutoRenew',
      autoUseCoupon: 'AutoUseCoupon',
      capacity: 'Capacity',
      clientToken: 'ClientToken',
      containerEnv: 'ContainerEnv',
      createPublicEndpoint: 'CreatePublicEndpoint',
      DBClusterDescription: 'DBClusterDescription',
      DBClusterId: 'DBClusterId',
      DBNodeClass: 'DBNodeClass',
      deployForm: 'DeployForm',
      directCommand: 'DirectCommand',
      displayModelName: 'DisplayModelName',
      extension: 'Extension',
      inferenceEngine: 'InferenceEngine',
      kubeClusterId: 'KubeClusterId',
      kubeConfig: 'KubeConfig',
      kubeManagement: 'KubeManagement',
      kubeType: 'KubeType',
      kubernetesConfig: 'KubernetesConfig',
      managementMode: 'ManagementMode',
      modelName: 'ModelName',
      modelSpace: 'ModelSpace',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      password: 'Password',
      payType: 'PayType',
      period: 'Period',
      promotionCode: 'PromotionCode',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      securityGroupId: 'SecurityGroupId',
      storageSpace: 'StorageSpace',
      storageType: 'StorageType',
      timeSlices: 'TimeSlices',
      usedTime: 'UsedTime',
      VPCId: 'VPCId',
      vSwitchId: 'VSwitchId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ackAdmin: 'string',
      autoRenew: 'string',
      autoUseCoupon: 'boolean',
      capacity: 'number',
      clientToken: 'string',
      containerEnv: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      createPublicEndpoint: 'string',
      DBClusterDescription: 'string',
      DBClusterId: 'string',
      DBNodeClass: 'string',
      deployForm: 'string',
      directCommand: 'string',
      displayModelName: 'string',
      extension: 'string',
      inferenceEngine: 'string',
      kubeClusterId: 'string',
      kubeConfig: 'string',
      kubeManagement: 'string',
      kubeType: 'string',
      kubernetesConfig: 'string',
      managementMode: 'string',
      modelName: 'string',
      modelSpace: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      password: 'string',
      payType: 'string',
      period: 'string',
      promotionCode: 'string',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      securityGroupId: 'string',
      storageSpace: 'number',
      storageType: 'string',
      timeSlices: { 'type': 'array', 'itemType': CreateAIDBClusterRequestTimeSlices },
      usedTime: 'string',
      VPCId: 'string',
      vSwitchId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(this.containerEnv) {
      $dara.Model.validateMap(this.containerEnv);
    }
    if(Array.isArray(this.timeSlices)) {
      $dara.Model.validateArray(this.timeSlices);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

