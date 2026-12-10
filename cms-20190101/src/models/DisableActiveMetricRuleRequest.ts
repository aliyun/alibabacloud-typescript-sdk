// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableActiveMetricRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the Alibaba Cloud service that supports one-click alert rules. Valid values:
   * 
   * * ecs: cloud server.
   * * rds: ApsaraDB RDS.
   * * slb: load balancing.
   * * redis_standard: open-source Redis standard architecture.
   * * redis_sharding: open-source Redis cluster architecture.
   * * redis_splitrw: open-source Redis read/write splitting architecture.
   * * mongodb: ApsaraDB for MongoDB (replica set).
   * * mongodb_sharding: ApsaraDB for MongoDB (sharded cluster).
   * * hbase: ApsaraDB for HBase.
   * * elasticsearch: Elasticsearch.
   * * opensearch: OpenSearch.
   * 
   * This parameter is required.
   * 
   * @example
   * ecs
   */
  product?: string;
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      product: 'Product',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      product: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

