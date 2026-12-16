// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateModelRequestRateLimitRequestConsumerGroups extends $dara.Model {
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

export class UpdateModelRequestRateLimitRequestConsumers extends $dara.Model {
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

export class UpdateModelRequestRateLimitRequest extends $dara.Model {
  /**
   * @remarks
   * The list of per-member quotas for consumer groups. Members in the same group are counted independently. Omitting this parameter or passing an empty array clears all RPM group rules for the model.
   * 
   * @example
   * [{"consumerGroupId":"csg-example01","rpm":300}]
   */
  consumerGroups?: UpdateModelRequestRateLimitRequestConsumerGroups[];
  /**
   * @remarks
   * The complete list of consumer quotas. Pass an empty array to clear the consumer quotas for the model.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"consumerId":"cs-example01","rpm":300}]
   */
  consumers?: UpdateModelRequestRateLimitRequestConsumers[];
  /**
   * @remarks
   * The revision returned by the last query. Set this parameter to 0 for the initial configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  expectedRevision?: number;
  /**
   * @remarks
   * The global requests per minute (RPM) limit for the model within the instance. Omitting this parameter disables the global quota.
   * 
   * @example
   * 1800
   */
  globalRpm?: number;
  static names(): { [key: string]: string } {
    return {
      consumerGroups: 'consumerGroups',
      consumers: 'consumers',
      expectedRevision: 'expectedRevision',
      globalRpm: 'globalRpm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerGroups: { 'type': 'array', 'itemType': UpdateModelRequestRateLimitRequestConsumerGroups },
      consumers: { 'type': 'array', 'itemType': UpdateModelRequestRateLimitRequestConsumers },
      expectedRevision: 'number',
      globalRpm: 'number',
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

