// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetModelRequestRateLimitResponseBodyDataConsumerGroups extends $dara.Model {
  /**
   * @remarks
   * The ID of the consumer group.
   * 
   * @example
   * csg-example01
   */
  consumerGroupId?: string;
  /**
   * @remarks
   * The requests per minute (RPM) limit for each member of the group when using this model.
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

export class GetModelRequestRateLimitResponseBodyDataConsumers extends $dara.Model {
  /**
   * @remarks
   * The ID of the consumer.
   * 
   * @example
   * cs-example01
   */
  consumerId?: string;
  /**
   * @remarks
   * The requests per minute (RPM) limit for the consumer when using this model.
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

export class GetModelRequestRateLimitResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The configuration revision that was most recently applied to the control plane.
   * 
   * @example
   * 1
   */
  appliedRevision?: number;
  /**
   * @remarks
   * The mapping from consumer group IDs to model throttling rule IDs.
   * 
   * @example
   * {"csg-example01":"model-rpm/gw-example01/msc-example01/consumer-group/csg-example01"}
   */
  consumerGroupRuleIds?: { [key: string]: string };
  /**
   * @remarks
   * The list of per-member limits for consumer groups. Members in the same group are counted independently.
   * 
   * @example
   * [{"consumerGroupId":"csg-example01","rpm":300}]
   */
  consumerGroups?: GetModelRequestRateLimitResponseBodyDataConsumerGroups[];
  /**
   * @remarks
   * The mapping from consumer IDs to model throttling rule IDs.
   * 
   * @example
   * {"cs-example01":"model-rpm/gw-example01/msc-example01/consumer/cs-example01"}
   */
  consumerRuleIds?: { [key: string]: string };
  /**
   * @remarks
   * The list of configured consumer limits for this model.
   * 
   * @example
   * [{"consumerId":"cs-example01","rpm":300}]
   */
  consumers?: GetModelRequestRateLimitResponseBodyDataConsumers[];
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
   * The global requests per minute (RPM) limit shared by all consumers for this model within the instance.
   * 
   * @example
   * 1800
   */
  globalRpm?: number;
  /**
   * @remarks
   * The rule ID for the global limit of the model, which can be matched with the rule hits in the gateway throttling logs. This field is returned only when the global limit is configured.
   * 
   * @example
   * model-rpm/gw-example01/msc-example01/global
   */
  globalRuleId?: string;
  /**
   * @remarks
   * The actual model card ID (starting with mc- or msc-) or the logical model ID (starting with vm-).
   * 
   * @example
   * msc-example01
   */
  modelId?: string;
  /**
   * @remarks
   * The saved revision shared by the tokens per minute (TPM) and requests per minute (RPM) configurations of the model. Pass this value as expectedRevision in subsequent modifications.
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
      consumerGroups: { 'type': 'array', 'itemType': GetModelRequestRateLimitResponseBodyDataConsumerGroups },
      consumerRuleIds: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      consumers: { 'type': 'array', 'itemType': GetModelRequestRateLimitResponseBodyDataConsumers },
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

export class GetModelRequestRateLimitResponseBody extends $dara.Model {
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
   * The saved limits, revision, and rule IDs of the current model.
   * 
   * @example
   * {"gatewayId":"gw-example01","modelId":"msc-example01","revision":1,"appliedRevision":1,"globalRpm":1800,"consumers":[{"consumerId":"cs-example01","rpm":300}],"globalRuleId":"model-rpm/gw-example01/msc-example01/global","consumerRuleIds":{"cs-example01":"model-rpm/gw-example01/msc-example01/consumer/cs-example01"}}
   */
  data?: GetModelRequestRateLimitResponseBodyData;
  /**
   * @remarks
   * The error message. This field is omitted if the request is successful.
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
      data: GetModelRequestRateLimitResponseBodyData,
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

