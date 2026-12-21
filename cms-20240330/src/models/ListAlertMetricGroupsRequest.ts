// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAlertMetricGroupsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the alert metric group.
   * 
   * @example
   * group-ecs
   */
  alertMetricGroupId?: string;
  /**
   * @remarks
   * Filters the results by the prefix of the alert metric group ID. If a non-empty value is specified, only groups whose IDs start with this value are returned.
   * 
   * @example
   * group-
   */
  alertMetricGroupIdPrefix?: string;
  /**
   * @remarks
   * The data source type used to filter alert metric groups that support a specific data source type.
   * 
   * @example
   * ecs
   */
  datasourceType?: string;
  /**
   * @remarks
   * Specifies whether to include configuration details such as params and filters.
   * 
   * @example
   * true
   */
  includeDetails?: boolean;
  /**
   * @remarks
   * Specifies the display language for the alert metric group content. If you specify `en`, the English version of the group content is queried. The value `en` is case-insensitive.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of results to return.
   * 
   * @example
   * 300
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * aa9d0e569b880xxx
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      alertMetricGroupId: 'alertMetricGroupId',
      alertMetricGroupIdPrefix: 'alertMetricGroupIdPrefix',
      datasourceType: 'datasourceType',
      includeDetails: 'includeDetails',
      lang: 'lang',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertMetricGroupId: 'string',
      alertMetricGroupIdPrefix: 'string',
      datasourceType: 'string',
      includeDetails: 'boolean',
      lang: 'string',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

