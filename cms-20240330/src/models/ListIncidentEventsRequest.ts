// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentEventsRequest extends $dara.Model {
  /**
   * @remarks
   * The array index used for filtering.
   * 
   * @example
   * 0
   */
  arrayIndex?: string;
  /**
   * @remarks
   * The dimension. Valid values: 1 (bill ID), 2 (order number), 3 (approval ticket), and 4 (invoice title).
   * 
   * @example
   * [\"API\",\"ParentUid\"]
   */
  dimension?: string;
  /**
   * @remarks
   * The end time of the query time range, inclusive. Use a UNIX timestamp in milliseconds. The maximum time span between the start time and end time is 30 days.
   * 
   * @example
   * 1782950400000
   */
  endTime?: number;
  /**
   * @remarks
   * The field path.
   * 
   * @example
   * Region\"
   */
  groupBy?: string;
  /**
   * @remarks
   * The UUID of the associated incident used for filtering.
   * 
   * @example
   * a1b2c3d4-e5f6-7890-abcd-ef1234567890
   */
  incidentUuid?: string;
  /**
   * @remarks
   * Filters resources by labels. The available labels are described as follows:
   * - metricCategory: the description of the metric category.
   * - alertEnable: specifies whether to enable alerting.
   * - alertUnit: the recommended alert unit.
   * - unitFactor: the unit conversion factor.
   * - minAlertPeriod: the minimum alert period.
   * - productCategory: the product category.
   * 
   * @example
   * [{\"name\":\"productCategory\",\"value\":\"enhanced_nat_gateway\"}]
   */
  labels?: string;
  /**
   * @remarks
   * The maximum number of results to return. The maximum value is 200.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * eyJjdXJzb3IiOjEwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The resource domain name.
   * 
   * @example
   * ecs
   */
  resourceDomain?: string;
  /**
   * @remarks
   * The resource entity ID.
   * 
   * @example
   * i-xxxxxxxxxxxx
   */
  resourceEntityId?: string;
  /**
   * @remarks
   * The resource entity type.
   * 
   * @example
   * instance
   */
  resourceEntityType?: string;
  /**
   * @remarks
   * The resource property conditions.
   * 
   * @example
   * {}
   */
  resourceProps?: string;
  /**
   * @remarks
   * The resource tags.
   * 
   * @example
   * [{"key":"env","value":"prod"}]
   */
  resourceTags?: string;
  /**
   * @remarks
   * The severity level.
   * 
   * @example
   * P1
   */
  severity?: string;
  /**
   * @remarks
   * The start time of the query time range, inclusive. Use a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1782864000000
   */
  startTime?: number;
  /**
   * @remarks
   * Filters events by status. Valid values: `1` (alert event), `2` (one-time event), and `100` (alert recovery event).
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The text index used for filtering.
   * 
   * @example
   * keyword
   */
  textIndex?: string;
  /**
   * @remarks
   * The session title.
   * 
   * @example
   * testLive
   */
  title?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * workspace-test
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      arrayIndex: 'arrayIndex',
      dimension: 'dimension',
      endTime: 'endTime',
      groupBy: 'groupBy',
      incidentUuid: 'incidentUuid',
      labels: 'labels',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      resourceDomain: 'resourceDomain',
      resourceEntityId: 'resourceEntityId',
      resourceEntityType: 'resourceEntityType',
      resourceProps: 'resourceProps',
      resourceTags: 'resourceTags',
      severity: 'severity',
      startTime: 'startTime',
      status: 'status',
      textIndex: 'textIndex',
      title: 'title',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arrayIndex: 'string',
      dimension: 'string',
      endTime: 'number',
      groupBy: 'string',
      incidentUuid: 'string',
      labels: 'string',
      maxResults: 'number',
      nextToken: 'string',
      resourceDomain: 'string',
      resourceEntityId: 'string',
      resourceEntityType: 'string',
      resourceProps: 'string',
      resourceTags: 'string',
      severity: 'string',
      startTime: 'number',
      status: 'number',
      textIndex: 'string',
      title: 'string',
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

