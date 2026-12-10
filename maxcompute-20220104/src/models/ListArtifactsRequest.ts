// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListArtifactsRequest extends $dara.Model {
  /**
   * @remarks
   * The archive filter condition for managed dashboards. This parameter requires managedOnly to be set to true. A value of true queries archived dashboards, and a value of false queries unarchived dashboards. If omitted, dashboards in both states are returned.
   */
  archived?: boolean;
  /**
   * @remarks
   * Filters the results by conversation ID to return only the artifacts generated in the specified conversation. If left empty, all artifacts of the current account are returned.
   * 
   * @example
   * 123456789012****#cn-shanghai#1ee04bea-0488-46b6-b85b-827e3cd37e55
   */
  conversationId?: string;
  /**
   * @remarks
   * Specifies whether to return only managed dashboards. Default value: false. If set to true, you can use the archived parameter to filter dashboards by archive status.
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
   * The file path of the shared report for a system task, which is obtained from the artifact list of the same system task conversation. If you specify this parameter, you must also specify conversationId.
   * 
   * @example
   * artifacts/1000000000000000#cn-shanghai#ma-exec-01jf8t2k6z1r3h5n7q9xb2cd4e/8f3e4a1c7b582d0690e2f431-m.md
   */
  reportPath?: string;
  /**
   * @remarks
   * Searches for records whose artifact titles contain the specified text. The text can be up to 200 characters in length. The filter conditions from the initial query are retained during pagination.
   * 
   * @example
   * Order Dashboard
   */
  search?: string;
  /**
   * @remarks
   * Filters the results by artifact type. Valid values: dataset, table, chart, dashboard, report, sql, python, maxframe, and udf. If left empty, artifacts of all types are returned.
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
      reportPath: 'reportPath',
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
      reportPath: 'string',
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

