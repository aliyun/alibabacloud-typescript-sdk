// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CloudLensSubscription extends $dara.Model {
  /**
   * @example
   * true
   */
  autoIntegration?: boolean;
  /**
   * @example
   * rw-abcd
   */
  bindStorageInstanceId?: string;
  /**
   * @example
   * CS_CloudLens
   */
  edition?: string;
  /**
   * @example
   * acs.ack.cluster
   */
  entityType?: string;
  /**
   * @example
   * c123...
   */
  instanceId?: string;
  /**
   * @example
   * ca22ssx
   */
  ownerInstanceId?: string;
  /**
   * @example
   * ack
   */
  product?: string;
  /**
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @example
   * INSTANCE
   */
  scope?: string;
  /**
   * @example
   * MANUAL
   */
  source?: string;
  /**
   * @example
   * Enabled
   */
  status?: string;
  /**
   * @example
   * cls-xxxxxxxx
   */
  subscriptionId?: string;
  /**
   * @example
   * default-cms-123456-cn-hangzhou
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      autoIntegration: 'autoIntegration',
      bindStorageInstanceId: 'bindStorageInstanceId',
      edition: 'edition',
      entityType: 'entityType',
      instanceId: 'instanceId',
      ownerInstanceId: 'ownerInstanceId',
      product: 'product',
      regionId: 'regionId',
      scope: 'scope',
      source: 'source',
      status: 'status',
      subscriptionId: 'subscriptionId',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoIntegration: 'boolean',
      bindStorageInstanceId: 'string',
      edition: 'string',
      entityType: 'string',
      instanceId: 'string',
      ownerInstanceId: 'string',
      product: 'string',
      regionId: 'string',
      scope: 'string',
      source: 'string',
      status: 'string',
      subscriptionId: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

