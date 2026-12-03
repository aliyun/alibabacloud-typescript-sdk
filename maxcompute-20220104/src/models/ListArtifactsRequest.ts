// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListArtifactsRequest extends $dara.Model {
  /**
   * @remarks
   * The archive filter condition for managed dashboards. This parameter requires `managedOnly=true`. Set this parameter to `true` to query archived dashboards, or `false` to query unarchived dashboards. If you omit this parameter, dashboards in both states are returned.
   */
  archived?: boolean;
  /**
   * @remarks
   * Filters the results by conversation ID. Only artifacts generated in the specified conversation are returned. If you leave this parameter empty, all artifacts for the current account are returned.
   * 
   * @example
   * 123456789012****#cn-shanghai#1ee04bea-0488-46b6-b85b-827e3cd37e55
   */
  conversationId?: string;
  /**
   * @remarks
   * Specifies whether to return only managed dashboards. Default value: `false`. If you set this parameter to `true`, you can use the `archived` parameter to filter dashboards by archive status.
   */
  managedOnly?: boolean;
  /**
   * @remarks
   * The maximum number of artifacts to return in the current request. Valid values: 1 to 200. Default value: 50.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Leave this parameter empty for the first query. For subsequent queries, pass the nextToken value returned in the previous response. If the returned nextToken is empty, no more data is available.
   * 
   * @example
   * eyJvZmZzZXQiOjUwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * Queries records whose artifact titles contain the specified text. The text can be up to 200 characters in length. When you paginate through the results, use the same filter conditions as the first query.
   * 
   * @example
   * Order dashboard
   */
  search?: string;
  /**
   * @remarks
   * Filters the results by artifact type. Valid values: dataset, table, chart, dashboard, report, sql, python, maxframe, and udf. If you leave this parameter empty, artifacts of all types are returned.
   * 
   * @example
   * report
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      archived: 'archived',
      conversationId: 'conversationId',
      managedOnly: 'managedOnly',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      search: 'search',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      archived: 'boolean',
      conversationId: 'string',
      managedOnly: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
      search: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

