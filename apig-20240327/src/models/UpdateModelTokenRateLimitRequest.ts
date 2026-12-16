// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateModelTokenRateLimitRequestConsumerGroups extends $dara.Model {
  /**
   * @remarks
   * The ID of the API consumer group. This parameter is required when submitting rules for this group.
   * 
   * @example
   * csg-example01
   */
  consumerGroupId?: string;
  /**
   * @remarks
   * The tokens per minute (TPM) limit for each member of the group using this model. This parameter is required when submitting rules for this group.
   * 
   * @example
   * 300
   */
  tpm?: number;
  static names(): { [key: string]: string } {
    return {
      consumerGroupId: 'consumerGroupId',
      tpm: 'tpm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerGroupId: 'string',
      tpm: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateModelTokenRateLimitRequestConsumers extends $dara.Model {
  /**
   * @remarks
   * The ID of the API consumer.
   * 
   * This parameter is required.
   * 
   * @example
   * cs-example01
   */
  consumerId?: string;
  /**
   * @remarks
   * The tokens per minute (TPM) limit for the API consumer using this model.
   * 
   * This parameter is required.
   * 
   * @example
   * 300
   */
  tpm?: number;
  static names(): { [key: string]: string } {
    return {
      consumerId: 'consumerId',
      tpm: 'tpm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerId: 'string',
      tpm: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateModelTokenRateLimitRequest extends $dara.Model {
  /**
   * @remarks
   * The list of per-member limits for API consumer groups. Members of the same group are counted independently. If omitted, the original configuration is retained. Pass an empty array to clear all group rules for this model.
   * 
   * @example
   * [{"consumerGroupId":"csg-example01","tpm":300}]
   */
  consumerGroups?: UpdateModelTokenRateLimitRequestConsumerGroups[];
  /**
   * @remarks
   * The complete list of API consumer limits. Pass an empty array to clear the API consumer limits for this model.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"consumerId":"cs-example01","tpm":300}]
   */
  consumers?: UpdateModelTokenRateLimitRequestConsumers[];
  /**
   * @remarks
   * The revision returned from the last query. Set this parameter to 0 for the first configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  expectedRevision?: number;
  /**
   * @remarks
   * The total tokens per minute (TPM) limit for the model within the instance. If omitted, the global limit is disabled.
   * 
   * @example
   * 1800
   */
  globalTpm?: number;
  static names(): { [key: string]: string } {
    return {
      consumerGroups: 'consumerGroups',
      consumers: 'consumers',
      expectedRevision: 'expectedRevision',
      globalTpm: 'globalTpm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerGroups: { 'type': 'array', 'itemType': UpdateModelTokenRateLimitRequestConsumerGroups },
      consumers: { 'type': 'array', 'itemType': UpdateModelTokenRateLimitRequestConsumers },
      expectedRevision: 'number',
      globalTpm: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.consumerGroups)) {
      $dara.Model.validateArray(this.consumerGroups);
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

