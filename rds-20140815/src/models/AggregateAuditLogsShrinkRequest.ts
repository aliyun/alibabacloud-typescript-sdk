// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AggregateAuditLogsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ra-supabase-7kox9010itfcn1
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * Specifies whether to perform only validation and scan volume estimation without actual execution.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The end time of the query in ISO 8601 format.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-07-21T00:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The filter conditions. A single condition supports all operators. AND, OR, and NOT support one level of scalar subconditions. Split complex expressions into multiple structured QueryAuditLogs or AggregateAuditLogs requests.
   * 
   * @example
   * {"Operator":"EQ","Field":"account","Value":"example_user","Filters":[{"Operator":"EQ","Field":"account","Value":"example_user"}],"Values":["example_user"]}
   */
  filterShrink?: string;
  /**
   * @remarks
   * The list of dimensions for aggregation grouping.
   * 
   * @example
   * ["account"]
   */
  groupByShrink?: string;
  /**
   * @remarks
   * The maximum number of aggregation results to return.
   * 
   * @example
   * 100
   */
  limit?: number;
  /**
   * @remarks
   * The list of measure definitions for aggregation.
   * 
   * @example
   * [{"Function":"COUNT","Field":"account","Alias":"execution_count","Percentile":95,"Filter":{"Operator":"EQ","Field":"account","Value":"example_user","Filters":[{"Operator":"EQ","Field":"account","Value":"example_user"}],"Values":["example_user"]}}]
   */
  measuresShrink?: string;
  /**
   * @remarks
   * The cursor for the next page. This token is bound to the fixed snapshot selected in the initial request, along with its filter, group by, measure, and order by conditions. These conditions must remain unchanged during pagination.
   * 
   * @example
   * opaque-token-from-previous-response
   */
  nextToken?: string;
  /**
   * @remarks
   * The client-facing node of the MySQL cluster, such as rn-xxx. Filters events within filtered query time window based on the host and port of the current node, without tracing historical node ownership. If omitted, filtered query remains at the instance level.
   * 
   * @example
   * rn-example
   */
  nodeId?: string;
  /**
   * @remarks
   * The list of sorting rules.
   * 
   * @example
   * [{"Field":"account","Direction":"DESC"}]
   */
  orderByShrink?: string;
  /**
   * @remarks
   * The ID of the region where the instance resides. The request uses the ApsaraDB RDS endpoint of this region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * Specifies whether to read only committed and stable data. Set this parameter to true for tasks that require complete pagination, such as directory building.
   * 
   * @example
   * true
   */
  requireCommitted?: boolean;
  /**
   * @remarks
   * The start time of the query in ISO 8601 format.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-07-20T00:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The configuration for time bucket aggregation.
   * 
   * @example
   * {"Field":"account","Interval":"1h","Alias":"execution_count"}
   */
  timeBucketShrink?: string;
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      dryRun: 'DryRun',
      endTime: 'EndTime',
      filterShrink: 'Filter',
      groupByShrink: 'GroupBy',
      limit: 'Limit',
      measuresShrink: 'Measures',
      nextToken: 'NextToken',
      nodeId: 'NodeId',
      orderByShrink: 'OrderBy',
      regionId: 'RegionId',
      requireCommitted: 'RequireCommitted',
      startTime: 'StartTime',
      timeBucketShrink: 'TimeBucket',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      dryRun: 'boolean',
      endTime: 'string',
      filterShrink: 'string',
      groupByShrink: 'string',
      limit: 'number',
      measuresShrink: 'string',
      nextToken: 'string',
      nodeId: 'string',
      orderByShrink: 'string',
      regionId: 'string',
      requireCommitted: 'boolean',
      startTime: 'string',
      timeBucketShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

