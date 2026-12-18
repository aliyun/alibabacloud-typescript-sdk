// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AkSkIdentityConfig } from "./AkSkIdentityConfig";
import { ApiKeyIdentityConfig } from "./ApiKeyIdentityConfig";
import { JwtIdentityConfig } from "./JwtIdentityConfig";


export class GetConsumerResponseBodyDataConsumerGroups extends $dara.Model {
  /**
   * @remarks
   * The ID of the consumer group to which the consumer belongs.
   * 
   * @example
   * csg-8c13d2b4f8a1
   */
  consumerGroupId?: string;
  /**
   * @remarks
   * The description of the consumer group to which the consumer belongs.
   * 
   * @example
   * Used for grouping production API callers
   */
  description?: string;
  /**
   * @remarks
   * The time when the consumer joined the consumer group, in UNIX milliseconds.
   * 
   * @example
   * 1715769600000
   */
  joinTimestamp?: number;
  /**
   * @remarks
   * The name of the consumer group to which the consumer belongs.
   * 
   * @example
   * api-consumer-group
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      consumerGroupId: 'consumerGroupId',
      description: 'description',
      joinTimestamp: 'joinTimestamp',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerGroupId: 'string',
      description: 'string',
      joinTimestamp: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetConsumerResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The AK/SK identity authentication configurations.
   */
  akSkIdentityConfigs?: AkSkIdentityConfig[];
  /**
   * @remarks
   * The API key identity authentication configuration.
   */
  apiKeyIdentityConfig?: ApiKeyIdentityConfig;
  /**
   * @remarks
   * The list of consumer groups to which the consumer belongs.
   */
  consumerGroups?: GetConsumerResponseBodyDataConsumerGroups[];
  /**
   * @remarks
   * The unique ID of the consumer.
   * 
   * @example
   * cs-cvgbtk6m1hkji5sb8dr0
   */
  consumerId?: string;
  /**
   * @remarks
   * The creation timestamp of the consumer.
   * 
   * @example
   * 1719386834548
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The publish status of the API in the current environment.
   * 
   * @example
   * ""
   */
  deployStatus?: string;
  /**
   * @remarks
   * The description of the consumer.
   * 
   * @example
   * Dedicated test consumer
   */
  description?: string;
  /**
   * @remarks
   * Indicates whether the consumer is enabled.
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * The expiration time of the consumer, in UTC UNIX seconds. A null value indicates permanent validity and does not change the enable/disable semantics of the enable parameter.
   * 
   * @example
   * 1893456000
   */
  expireAt?: number;
  /**
   * @remarks
   * The validity status calculated based on the current time. Valid values:
   * - Permanent: Permanently valid.
   * - InEffect: More than seven days remaining.
   * - AboutToExpire: More than zero and no more than seven days remaining.
   * - Expired: The expiration time has been reached.
   * 
   * @example
   * InEffect
   */
  expireStatus?: string;
  /**
   * @remarks
   * The saved extension information of the consumer.
   * 
   * @example
   * partner-a
   */
  extInfo?: string;
  /**
   * @remarks
   * The JWT identity authentication configuration.
   */
  jwtIdentityConfig?: JwtIdentityConfig;
  /**
   * @remarks
   * The name of the consumer.
   * 
   * @example
   * consumer-1
   */
  name?: string;
  /**
   * @remarks
   * The last update timestamp of the consumer.
   * 
   * @example
   * 1719386834548
   */
  updateTimestamp?: number;
  static names(): { [key: string]: string } {
    return {
      akSkIdentityConfigs: 'akSkIdentityConfigs',
      apiKeyIdentityConfig: 'apiKeyIdentityConfig',
      consumerGroups: 'consumerGroups',
      consumerId: 'consumerId',
      createTimestamp: 'createTimestamp',
      deployStatus: 'deployStatus',
      description: 'description',
      enable: 'enable',
      expireAt: 'expireAt',
      expireStatus: 'expireStatus',
      extInfo: 'extInfo',
      jwtIdentityConfig: 'jwtIdentityConfig',
      name: 'name',
      updateTimestamp: 'updateTimestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      akSkIdentityConfigs: { 'type': 'array', 'itemType': AkSkIdentityConfig },
      apiKeyIdentityConfig: ApiKeyIdentityConfig,
      consumerGroups: { 'type': 'array', 'itemType': GetConsumerResponseBodyDataConsumerGroups },
      consumerId: 'string',
      createTimestamp: 'number',
      deployStatus: 'string',
      description: 'string',
      enable: 'boolean',
      expireAt: 'number',
      expireStatus: 'string',
      extInfo: 'string',
      jwtIdentityConfig: JwtIdentityConfig,
      name: 'string',
      updateTimestamp: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.akSkIdentityConfigs)) {
      $dara.Model.validateArray(this.akSkIdentityConfigs);
    }
    if(this.apiKeyIdentityConfig && typeof (this.apiKeyIdentityConfig as any).validate === 'function') {
      (this.apiKeyIdentityConfig as any).validate();
    }
    if(Array.isArray(this.consumerGroups)) {
      $dara.Model.validateArray(this.consumerGroups);
    }
    if(this.jwtIdentityConfig && typeof (this.jwtIdentityConfig as any).validate === 'function') {
      (this.jwtIdentityConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetConsumerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response code. Ok is returned if the request is successful.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The response data, which contains the details of the consumer.
   */
  data?: GetConsumerResponseBodyData;
  /**
   * @remarks
   * The response message, which describes the request processing result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID, which is generated by the system to trace the call.
   * 
   * @example
   * 880C61B3-7B90-5570-A3F7-D6D92C0E2D36
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetConsumerResponseBodyData,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

