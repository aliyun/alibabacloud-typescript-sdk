// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryConsumerAuthorizationRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The API name.
   * 
   * @example
   * api-xx
   */
  apiNameLike?: string;
  /**
   * @remarks
   * The consumer group ID. If specified, the authorization rules of this consumer group are queried. You must specify at least one of the following parameters as a query condition: resourceId, parentResourceId, consumerId, and consumerGroupId.
   * 
   * @example
   * csg-8c13d2b4f8a1
   */
  consumerGroupId?: string;
  /**
   * @remarks
   * The consumer group name for fuzzy match.
   * 
   * @example
   * team
   */
  consumerGroupNameLike?: string;
  /**
   * @remarks
   * The consumer ID. You must specify at least one of the following parameters as a query condition: resourceId, parentResourceId, consumerId, and consumerGroupId.
   * 
   * @example
   * cs-ct21c16m1hkp64hk6qmg
   */
  consumerId?: string;
  /**
   * @remarks
   * The consumer name.
   * 
   * @example
   * consumer-xxx
   */
  consumerNameLike?: string;
  /**
   * @remarks
   * The environment ID.
   * 
   * @example
   * env-cpqnr6tlhtgubc***
   * 
   * @deprecated
   */
  environmentId?: string;
  /**
   * @remarks
   * The gateway ID. When provided, the server validates ownership and filters by the unique active default environment of this gateway. When provided together with environmentId, both must belong to the same gateway.
   * 
   * @example
   * gw-xxxxxxxx
   */
  gatewayId?: string;
  /**
   * @remarks
   * Specifies whether to group by API.
   * 
   * @example
   * true
   */
  groupByApi?: boolean;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The parent resource ID. You must specify at least one of the following parameters as a query condition: resourceId, parentResourceId, consumerId, and consumerGroupId.
   * 
   * @example
   * ha-cn-li942gy8p01
   */
  parentResourceId?: string;
  /**
   * @remarks
   * The principal type. Valid values: Consumer and ConsumerGroup.
   * 
   * @example
   * ConsumerGroup
   */
  principalType?: string;
  /**
   * @remarks
   * The resource ID. You must specify at least one of the following parameters as a query condition: resourceId, parentResourceId, consumerId, and consumerGroupId.
   * 
   * @example
   * ha-cn-li942gy8p03
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource type.
   * 
   * @example
   * HttpApiRoute
   */
  resourceType?: string;
  /**
   * @remarks
   * The service source type.
   * 
   * @example
   * K8S
   */
  resourceTypes?: string;
  static names(): { [key: string]: string } {
    return {
      apiNameLike: 'apiNameLike',
      consumerGroupId: 'consumerGroupId',
      consumerGroupNameLike: 'consumerGroupNameLike',
      consumerId: 'consumerId',
      consumerNameLike: 'consumerNameLike',
      environmentId: 'environmentId',
      gatewayId: 'gatewayId',
      groupByApi: 'groupByApi',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      parentResourceId: 'parentResourceId',
      principalType: 'principalType',
      resourceId: 'resourceId',
      resourceType: 'resourceType',
      resourceTypes: 'resourceTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiNameLike: 'string',
      consumerGroupId: 'string',
      consumerGroupNameLike: 'string',
      consumerId: 'string',
      consumerNameLike: 'string',
      environmentId: 'string',
      gatewayId: 'string',
      groupByApi: 'boolean',
      pageNumber: 'number',
      pageSize: 'number',
      parentResourceId: 'string',
      principalType: 'string',
      resourceId: 'string',
      resourceType: 'string',
      resourceTypes: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

