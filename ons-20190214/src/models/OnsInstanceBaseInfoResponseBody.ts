// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsInstanceBaseInfoResponseBodyInstanceBaseInfoEndpoints extends $dara.Model {
  /**
   * @remarks
   * The internal endpoint for the HTTP protocol.
   * 
   * @example
   * http://138015630679****.mqrest.cn-chengdu-internal.aliyuncs.com
   */
  httpInternalEndpoint?: string;
  /**
   * @remarks
   * The public endpoint for the HTTP protocol.
   * 
   * @example
   * http://138015630679****.mqrest.cn-chengdu.aliyuncs.com
   */
  httpInternetEndpoint?: string;
  /**
   * @remarks
   * The public endpoint for the HTTPS protocol.
   * 
   * @example
   * https://138015630679****.mqrest.cn-chengdu.aliyuncs.com
   */
  httpInternetSecureEndpoint?: string;
  /**
   * @remarks
   * The internal endpoint for the TCP protocol.
   * 
   * @example
   * http://MQ_INST_138015630679****_BAAy1Hac.cn-chengdu.mq-internal.aliyuncs.com:8080
   */
  tcpEndpoint?: string;
  /**
   * @remarks
   * The public endpoint for the TCP protocol.
   * - Only instances in the China (Chengdu), China (Qingdao), or China (Shenzhen) region support public endpoints for the TCP protocol.
   * - To use a public endpoint for the TCP protocol, you must upgrade the client SDK to the corresponding version:
   *      - TCP SDK for Java: version 2.0.0.Final or later. For more information, see [Release notes for TCP SDK for Java](https://help.aliyun.com/document_detail/325569.html).
   *      - TCP SDK for C++: version 3.0.0 or later. For more information, see [Release notes for TCP SDK for C++](https://help.aliyun.com/document_detail/325570.html).
   * - You are charged for Internet traffic when you use a public endpoint for the TCP protocol. For more information about billing, see [Internet traffic fees](https://help.aliyun.com/document_detail/325571.html).
   * 
   * @example
   * http://MQ_INST_138015630679****_BAAy1Hac.mq.cn-chengdu.aliyuncs.com:80
   */
  tcpInternetEndpoint?: string;
  static names(): { [key: string]: string } {
    return {
      httpInternalEndpoint: 'HttpInternalEndpoint',
      httpInternetEndpoint: 'HttpInternetEndpoint',
      httpInternetSecureEndpoint: 'HttpInternetSecureEndpoint',
      tcpEndpoint: 'TcpEndpoint',
      tcpInternetEndpoint: 'TcpInternetEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      httpInternalEndpoint: 'string',
      httpInternetEndpoint: 'string',
      httpInternetSecureEndpoint: 'string',
      tcpEndpoint: 'string',
      tcpInternetEndpoint: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsInstanceBaseInfoResponseBodyInstanceBaseInfo extends $dara.Model {
  /**
   * @remarks
   * The time when the instance was created.
   * The value of this parameter is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1570701259403
   */
  createTime?: string;
  /**
   * @remarks
   * The endpoints for different protocols.
   */
  endpoints?: OnsInstanceBaseInfoResponseBodyInstanceBaseInfoEndpoints;
  /**
   * @remarks
   * Specifies whether the instance has a namespace. Valid values:
   * 
   * - **true**: The instance has an independent namespace. Resource names must be unique within the instance but can be duplicated across instances.
   * 
   * - **false**: The instance does not have an independent namespace. Resource names must be globally unique within and across instances.
   * 
   * @example
   * true
   */
  independentNaming?: boolean;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * MQ_INST_138015630679****_BAAy1Hac
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the instance.
   * 
   * The name must be 3 to 64 characters in length and can contain letters, digits, hyphens (-), and underscores (_).
   * 
   * @example
   * test
   */
  instanceName?: string;
  /**
   * @remarks
   * The instance status. Valid values:
   * 
   * - **0**: The Enterprise Platinum Edition instance is in deployment.
   * 
   * - **2**: The standard instance has an overdue payment.
   * 
   * - **5**: The standard instance or Enterprise Platinum Edition instance is running.
   * 
   * - **7**: The Enterprise Platinum Edition instance is being upgraded and is active.
   * 
   * @example
   * 5
   */
  instanceStatus?: number;
  /**
   * @remarks
   * The type of the instance. Valid values:
   * 
   * - **1**: standard (pay-as-you-go) instance
   * 
   * - **2**: Enterprise Platinum Edition (subscription) instance
   * 
   * For more information about the instance types and specifications of ApsaraMQ for RocketMQ, see [Instance specifications](https://help.aliyun.com/document_detail/185261.html).
   * 
   * @example
   * 2
   */
  instanceType?: number;
  /**
   * @remarks
   * The maximum transactions per second (TPS) for sending and receiving messages. Valid values:
   * 5000, 10000, 20000, 50000, 100000, 200000, 300000, 500000, 800000, and 1000000.
   * 
   * For more information, see the buy page.
   * > This parameter applies only to ApsaraMQ for RocketMQ Enterprise Platinum Edition instances.
   * 
   * @example
   * 10000
   */
  maxTps?: number;
  /**
   * @remarks
   * The expiration time of the Enterprise Platinum Edition instance.
   * 
   * @example
   * 1603555200000
   */
  releaseTime?: number;
  /**
   * @remarks
   * The remarks.
   * 
   * @example
   * ons-cn-m7r1r5f****
   */
  remark?: string;
  /**
   * @remarks
   * Specifies whether the classic network is supported. Valid values:
   * 0: Unknown
   * 1: Supported
   * 2: Not supported
   * 
   * @example
   * 2
   */
  supportClassic?: number;
  /**
   * @remarks
   * The maximum number of topics that can be created in the instance. Valid values:
   * 25, 50, 100, 300, and 500.
   * > This parameter applies only to ApsaraMQ for RocketMQ Enterprise Platinum Edition instances.
   * 
   * @example
   * 50
   */
  topicCapacity?: number;
  /**
   * @remarks
   * The commodity ID of the instance.
   * 
   * @example
   * ons-cn-m7r1r5f****
   */
  spInstanceId?: string;
  /**
   * @remarks
   * The sales type of the instance.
   * 
   * @example
   * 1
   */
  spInstanceType?: number;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      endpoints: 'Endpoints',
      independentNaming: 'IndependentNaming',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      instanceStatus: 'InstanceStatus',
      instanceType: 'InstanceType',
      maxTps: 'MaxTps',
      releaseTime: 'ReleaseTime',
      remark: 'Remark',
      supportClassic: 'SupportClassic',
      topicCapacity: 'TopicCapacity',
      spInstanceId: 'spInstanceId',
      spInstanceType: 'spInstanceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      endpoints: OnsInstanceBaseInfoResponseBodyInstanceBaseInfoEndpoints,
      independentNaming: 'boolean',
      instanceId: 'string',
      instanceName: 'string',
      instanceStatus: 'number',
      instanceType: 'number',
      maxTps: 'number',
      releaseTime: 'number',
      remark: 'string',
      supportClassic: 'number',
      topicCapacity: 'number',
      spInstanceId: 'string',
      spInstanceType: 'number',
    };
  }

  validate() {
    if(this.endpoints && typeof (this.endpoints as any).validate === 'function') {
      (this.endpoints as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsInstanceBaseInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The instance information object.
   */
  instanceBaseInfo?: OnsInstanceBaseInfoResponseBodyInstanceBaseInfo;
  /**
   * @remarks
   * The common parameter. The ID of each request is unique and can be used for troubleshooting and locating issues.
   * 
   * @example
   * 6CC46974-65E8-4C20-AB07-D20D102E****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceBaseInfo: 'InstanceBaseInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceBaseInfo: OnsInstanceBaseInfoResponseBodyInstanceBaseInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.instanceBaseInfo && typeof (this.instanceBaseInfo as any).validate === 'function') {
      (this.instanceBaseInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

