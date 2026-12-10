// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAuditLogsShrinkRequest extends $dara.Model {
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
   * Specifies whether to only perform validation and scan volume estimation without actual execution.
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
   * The list of fields to return.
   * 
   * @example
   * ["account","db_name","sql_command_type"]
   */
  fieldsShrink?: string;
  /**
   * @remarks
   * The filter conditions. Single conditions support all operators. AND, OR, and NOT support one-level scalar sub-conditions. For complex expressions, split them into multiple structured QueryAuditLogs or AggregateAuditLogs requests.
   * 
   * @example
   * {"Operator":"EQ","Field":"account","Value":"example_user","Filters":[{"Operator":"EQ","Field":"account","Value":"example_user"}],"Values":["example_user"]}
   */
  filterShrink?: string;
  /**
   * @remarks
   * The maximum number of records to return for a single query. Valid values: 1 to 10000. Default value: 100. The actual number of records that can be returned is limited by the response size.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor returned by the previous request.
   * 
   * @example
   * opaque-token-from-previous-response
   */
  nextToken?: string;
  /**
   * @remarks
   * The customer-facing node of the MySQL cluster, such as rn-xxx. Filters events within filtered query time window by the current node host and port, without tracing historical node ownership. If omitted, filtered query remains at the instance level.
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
   * The ID of the region where the instance resides. The request uses the RDS endpoint of this region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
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
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      dryRun: 'DryRun',
      endTime: 'EndTime',
      fieldsShrink: 'Fields',
      filterShrink: 'Filter',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      nodeId: 'NodeId',
      orderByShrink: 'OrderBy',
      regionId: 'RegionId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      dryRun: 'boolean',
      endTime: 'string',
      fieldsShrink: 'string',
      filterShrink: 'string',
      maxResults: 'number',
      nextToken: 'string',
      nodeId: 'string',
      orderByShrink: 'string',
      regionId: 'string',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

