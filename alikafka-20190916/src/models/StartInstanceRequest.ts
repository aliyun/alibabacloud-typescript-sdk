// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The initial configuration of the ApsaraMQ for Kafka MSMQ instance for the deployment. The configuration information must be a valid JSON character string. If you do not specify this parameter, it is left empty by default.
   * > 
   * >- Confluent instances do not support specifying the Config parameter during deployment.
   * > - The enable.acl configuration is not supported for instance versions earlier than 2.2.0. Only Professional Edition and Serverless instances support enabling access control lists (ACLs).
   * 
   * The **Config** parameter currently supports the following parameter settings for reserved instances:
   * - **enable.vpc_sasl_ssl**
   * - **enable.acl**
   * - **kafka.log.retention.hours**
   * - **kafka.message.max.bytes**
   * - **kafka.offsets.retention.minutes**
   * 
   * The **Config** parameter currently supports the following parameter settings for serverless instances:
   * - **enable.vpc_sasl_ssl**
   * - **enable.acl**
   * - **log.retention.hours**
   * - **offsets.retention.minutes**
   * - **message.max.bytes**
   * - **auto.create.topics.enable**
   * - **num.partitions**
   * 
   * <props="china">[For the metric description, see](https://www.alibabacloud.com/help/en/apsaramq-for-kafka/cloud-message-queue-for-kafka/developer-reference/api-alikafka-2019-09-16-updateinstanceconfig)
   * 
   * 
   * 
   * 
   * <props="intl">[For the metric description, see](https://www.alibabacloud.com/help/zh/apsaramq-for-kafka/cloud-message-queue-for-kafka/developer-reference/api-alikafka-2019-09-16-updateinstanceconfig?spm=a2c63.p38356.0.i1)
   * 
   * @example
   * {"kafka.log.retention.hours":"33"}
   */
  config?: string;
  /**
   * @remarks
   * Specifies whether to deploy the instance across active zones. Valid values:
   * 
   * - **true**: Deployment across active zones is required.
   * 
   * - **false**: Deployment across active zones is not required.
   * 
   * Default value: true.
   * 
   * @example
   * false
   */
  crossZone?: boolean;
  /**
   * @remarks
   * The deployment mode. This parameter is required for reserved instances and optional for serverless instances and Confluent instances. Valid values:
   * 
   * - **vpc**: VPC-connected instance
   * 
   * - **eip**: Internet- and VPC-connected instance
   * 
   * The deployment mode of the instance must match its type. For a VPC-connected instance, set this parameter to **vpc**. For an Internet- and VPC-connected instance, set this parameter to **eip**.
   * 
   * @example
   * vpc
   */
  deployModule?: string;
  /**
   * @remarks
   * The ID of the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * alikafka_post-cn-v0h1fgs2****
   */
  instanceId?: string;
  /**
   * @remarks
   * Specifies whether the instance supports elastic IP addresses (EIPs). Valid values:
   * 
   * - **true**: The instance is an Internet- and VPC-connected instance.
   * 
   * - **false**: The instance is a VPC-connected instance.
   * 
   * The value of this parameter must match the instance type. For example, if the instance is a VPC-connected instance, you must set this parameter to **false**.
   * 
   * @example
   * false
   */
  isEipInner?: boolean;
  /**
   * @remarks
   * Specifies whether to forcibly deploy the instance in the selected zones.
   * 
   * @example
   * false
   */
  isForceSelectedZones?: boolean;
  /**
   * @remarks
   * Specifies whether to set a new username and password. Valid values:
   * 
   * - **true**: Sets a new username and password.
   * 
   * - **false**: Does not set a new username and password.
   * 
   * This parameter is supported only for Internet- and VPC-connected instances.
   * 
   * @example
   * false
   */
  isSetUserAndPassword?: boolean;
  /**
   * @remarks
   * The ID of the key used for cloud disk encryption in the same region. You can view the key ID in the [Key Management Service (KMS) console](https://kms.console.aliyun.com/?spm=a2c4g.11186623.2.5.336745b8hfiU21) or create a new key. For more information, see [Manage keys](https://help.aliyun.com/document_detail/181610.html).
   * 
   * Specifying this parameter enables instance encryption, which cannot be shutdown after it is enabled. When you invoke this operation, the system checks whether the service-linked associate role AliyunServiceRoleForAlikafkaInstanceEncryption is created. If not, the system performs automatic creation of the service-linked associate role. For more information, see [Service-linked roles](https://help.aliyun.com/document_detail/190460.html).
   * 
   * > 
   * >- Serverless instances do not support specifying the KMSKeyId parameter during deployment.
   * 
   * @example
   * 0d24xxxx-da7b-4786-b981-9a164dxxxxxx
   */
  KMSKeyId?: string;
  /**
   * @remarks
   * The name of the instance.
   * 
   * This parameter is not supported for serverless instances and Confluent instances.
   * 
   * > If you specify this parameter, make sure that the name is unique within the region.
   * 
   * @example
   * newInstanceName
   */
  name?: string;
  /**
   * @remarks
   * The alert contact.
   * 
   * @example
   * Mr. Wang
   */
  notifier?: string;
  /**
   * @remarks
   * The password.
   * 
   * - For reserved instances and serverless instances, this parameter is supported only for Internet- and VPC-connected instances.
   * 
   * - For Confluent instances, this parameter is required. The password must be 8 to 32 characters in length and contain at least three of the following character types: uppercase letters, lowercase letters, digits, and special characters. The supported special characters are !@#$%^&*()_+-=.
   * 
   * @example
   * password
   */
  password?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The security group of the instance.
   * 
   * If you do not specify this parameter, the ApsaraMQ for Kafka message queue (MSMQ) automatically configures a security group for your instance. If you want to specify this parameter, you must first create a security group for the instance. For more information, see [Create a security group](https://help.aliyun.com/document_detail/25468.html).
   * 
   * @example
   * sg-bp13wfx7kz9pko****
   */
  securityGroup?: string;
  /**
   * @remarks
   * The two-dimensional array of candidate primary zones and secondary zones for deployment. Custom codes (`zone{zone}`) and standard codes (`cn-RegionID-{zone}`) are supported.
   * 
   * - If you want cross-zone deployment (isCrossZone=true) and the candidate primary zones are active zone H or active zone F, and the candidate secondary zone is active zone K, you can pass `[[\"zoneh\",\"zonef\"],[\"zonek\"]]` as the parameter by using custom codes in the Settings.
   *   > If you specify multiple active zones for the primary or secondary zone, the system randomly selects one zone from the specified zones without priority. For example, if you pass `[[\"zoneh\",\"zonef\"],[\"zonek\"]]`, the final primary zone is active zone H or active zone F, and the secondary zone is active zone K.
   * 
   * - If you do not want cross-zone deployment (isCrossZone=false) and want to deploy the instance in active zone K, you can pass `[[\"zonek\"],[]]` as the parameter by using custom codes. Note that you must still pass two arrays, and the second array for the candidate secondary zones is left empty as `[]`.
   * 
   * 
   * > Relationship between the SelectedZones and VSwitchIds parameters for reserved instances
   * >- If you only configure Settings for VSwitchIds and do not specify SelectedZones, the system preferentially selects the zones corresponding to the vSwitches specified by VSwitchIds.
   * 
   * @example
   * [[\"zonel\"],[\"zonek\"]]
   */
  selectedZones?: string;
  /**
   * @remarks
   * The version of the ApsaraMQ for Kafka MSMQ message service to be deployed.
   * 
   * - For reserved instances, valid values are 2.2.0 and 2.6.2.
   * 
   * - For serverless instances, the valid value is 3.3.1.
   * 
   * - For Confluent instances, the valid value is 7.4.0.
   * 
   * Default value:
   * 
   * - Reserved instance edition: 2.2.0
   * 
   * - Serverless instance edition: 3.3.1
   * 
   * - Confluent instance edition: 7.4.0
   * 
   * @example
   * Reserved Instance Series: 2.2.0
   * Serverless Instance Series: 3.3.1
   * Confluent Series: 7.4.0
   */
  serviceVersion?: string;
  /**
   * @remarks
   * The mobile phone number of the alert contact.
   * 
   * @example
   * 1581234****
   */
  userPhoneNum?: string;
  /**
   * @remarks
   * The username.
   * 
   * - For reserved instances and serverless instances, this parameter is supported only for Internet- and VPC-connected instances.
   * 
   * - For Confluent instances, you can only specify root or leave this parameter empty.
   * 
   * Default value: username for reserved instances and serverless instances, and root for Confluent instances.
   * 
   * @example
   * username
   */
  username?: string;
  /**
   * @remarks
   * The ID of the vSwitch in which the instance is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-bp1j3sg5979fstnpl****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The list of vSwitch IDs for the instance deployment. This parameter is required for reserved instances and serverless instances. Confluent instances support this parameter. You must specify at least one of VSwitchIds and VSwitchId. If both are specified, VSwitchIds takes precedence.
   */
  vSwitchIds?: string[];
  /**
   * @remarks
   * The ID of the VPC in which the instance is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-bp1r4eg3yrxmygv****
   */
  vpcId?: string;
  /**
   * @remarks
   * The ID of the zone in which the instance is deployed.
   * 
   * - The value must be the zone ID of the vSwitch.
   * 
   * - The format can be zoneX or RegionId-X. For example, you can set this parameter to zonea or cn-hangzhou-k.
   * 
   * > If the specified zone does not have sufficient resources, the instance may be deployed in another zone.
   * 
   * @example
   * cn-hangzhou-k
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      crossZone: 'CrossZone',
      deployModule: 'DeployModule',
      instanceId: 'InstanceId',
      isEipInner: 'IsEipInner',
      isForceSelectedZones: 'IsForceSelectedZones',
      isSetUserAndPassword: 'IsSetUserAndPassword',
      KMSKeyId: 'KMSKeyId',
      name: 'Name',
      notifier: 'Notifier',
      password: 'Password',
      regionId: 'RegionId',
      securityGroup: 'SecurityGroup',
      selectedZones: 'SelectedZones',
      serviceVersion: 'ServiceVersion',
      userPhoneNum: 'UserPhoneNum',
      username: 'Username',
      vSwitchId: 'VSwitchId',
      vSwitchIds: 'VSwitchIds',
      vpcId: 'VpcId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      crossZone: 'boolean',
      deployModule: 'string',
      instanceId: 'string',
      isEipInner: 'boolean',
      isForceSelectedZones: 'boolean',
      isSetUserAndPassword: 'boolean',
      KMSKeyId: 'string',
      name: 'string',
      notifier: 'string',
      password: 'string',
      regionId: 'string',
      securityGroup: 'string',
      selectedZones: 'string',
      serviceVersion: 'string',
      userPhoneNum: 'string',
      username: 'string',
      vSwitchId: 'string',
      vSwitchIds: { 'type': 'array', 'itemType': 'string' },
      vpcId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.vSwitchIds)) {
      $dara.Model.validateArray(this.vSwitchIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

