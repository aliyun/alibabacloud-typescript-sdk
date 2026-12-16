// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateModelRequestRateLimitResponseBodyDataConsumerGroups extends $dara.Model {
  /**
   * @remarks
   * The consumer group ID. This parameter is required when submitting rules for the group.
   * 
   * @example
   * csg-example01
   */
  consumerGroupId?: string;
  /**
   * @remarks
   * The requests per minute (RPM) limit for each member of the group using the model. This parameter is required when submitting rules for the group.
   * 
   * @example
   * 300
   */
  rpm?: number;
  static names(): { [key: string]: string } {
    return {
      consumerGroupId: 'consumerGroupId',
      rpm: 'rpm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerGroupId: 'string',
      rpm: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateModelRequestRateLimitResponseBodyDataConsumers extends $dara.Model {
  /**
   * @remarks
   * The consumer ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cs-example01
   */
  consumerId?: string;
  /**
   * @remarks
   * The requests per minute (RPM) limit for the consumer using the model.
   * 
   * This parameter is required.
   * 
   * @example
   * 300
   */
  rpm?: number;
  static names(): { [key: string]: string } {
    return {
      consumerId: 'consumerId',
      rpm: 'rpm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerId: 'string',
      rpm: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateModelRequestRateLimitResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The configuration version that was most recently and successfully delivered to the control plane.
   * 
   * @example
   * 1
   */
  appliedRevision?: number;
  /**
   * @remarks
   * The mapping of consumer group IDs to model rate limiting rule IDs.
   * 
   * @example
   * {"csg-example01":"model-rpm/gw-example01/msc-example01/consumer-group/csg-example01"}
   */
  consumerGroupRuleIds?: { [key: string]: string };
  /**
   * @remarks
   * The list of per-member quotas for consumer groups. Members in the same group are counted independently.
   * 
   * @example
   * [{"consumerGroupId":"csg-example01","rpm":300}]
   */
  consumerGroups?: UpdateModelRequestRateLimitResponseBodyDataConsumerGroups[];
  /**
   * @remarks
   * The mapping of consumer IDs to model rate limiting rule IDs.
   * 
   * @example
   * {"cs-example01":"model-rpm/gw-example01/msc-example01/consumer/cs-example01"}
   */
  consumerRuleIds?: { [key: string]: string };
  /**
   * @remarks
   * The list of configured consumer quotas for the model.
   * 
   * @example
   * [{"consumerId":"cs-example01","rpm":300}]
   */
  consumers?: UpdateModelRequestRateLimitResponseBodyDataConsumers[];
  /**
   * @remarks
   * The instance ID of the dedicated AI gateway.
   * 
   * @example
   * gw-example01
   */
  gatewayId?: string;
  /**
   * @remarks
   * The global requests per minute (RPM) limit for the model shared by all consumers within the instance.
   * 
   * @example
   * 1800
   */
  globalRpm?: number;
  /**
   * @remarks
   * The rule ID for the global model quota. This ID corresponds to the rule hits in the gateway throttling logs. This field is returned only when a global quota is configured.
   * 
   * @example
   * model-rpm/gw-example01/msc-example01/global
   */
  globalRuleId?: string;
  /**
   * @remarks
   * The actual model card ID that starts with mc- or msc-, or the logical model ID that starts with vm-.
   * 
   * @example
   * msc-example01
   */
  modelId?: string;
  /**
   * @remarks
   * The saved version shared by the model TPM and RPM configurations. Pass this value as expectedRevision for subsequent modifications.
   * 
   * @example
   * 1
   */
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      appliedRevision: 'appliedRevision',
      consumerGroupRuleIds: 'consumerGroupRuleIds',
      consumerGroups: 'consumerGroups',
      consumerRuleIds: 'consumerRuleIds',
      consumers: 'consumers',
      gatewayId: 'gatewayId',
      globalRpm: 'globalRpm',
      globalRuleId: 'globalRuleId',
      modelId: 'modelId',
      revision: 'revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appliedRevision: 'number',
      consumerGroupRuleIds: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      consumerGroups: { 'type': 'array', 'itemType': UpdateModelRequestRateLimitResponseBodyDataConsumerGroups },
      consumerRuleIds: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      consumers: { 'type': 'array', 'itemType': UpdateModelRequestRateLimitResponseBodyDataConsumers },
      gatewayId: 'string',
      globalRpm: 'number',
      globalRuleId: 'string',
      modelId: 'string',
      revision: 'number',
    };
  }

  validate() {
    if(this.consumerGroupRuleIds) {
      $dara.Model.validateMap(this.consumerGroupRuleIds);
    }
    if(Array.isArray(this.consumerGroups)) {
      $dara.Model.validateArray(this.consumerGroups);
    }
    if(this.consumerRuleIds) {
      $dara.Model.validateMap(this.consumerRuleIds);
    }
    if(Array.isArray(this.consumers)) {
      $dara.Model.validateArray(this.consumers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateModelRequestRateLimitResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. The value is Ok if the request is successful.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The saved quotas, version, and rule IDs for the current model.
   * 
   * @example
   * {"gatewayId":"gw-example01","modelId":"msc-example01","revision":1,"appliedRevision":1,"globalRpm":1800,"consumers":[{"consumerId":"cs-example01","rpm":300}],"globalRuleId":"model-rpm/gw-example01/msc-example01/global","consumerRuleIds":{"cs-example01":"model-rpm/gw-example01/msc-example01/consumer/cs-example01"}}
   */
  data?: UpdateModelRequestRateLimitResponseBodyData;
  /**
   * @remarks
   * The cause of the error. This parameter can be omitted if the request is successful.
   * 
   * @example
   * The specified gateway does not exist.
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used for troubleshooting.
   * 
   * @example
   * 7A35E9B2-4C16-4E90-8A71-24F3BB508C01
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
      data: UpdateModelRequestRateLimitResponseBodyData,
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

