// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAlertMetricsRequest extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the metric.
   * 
   * @example
   * cpu.usage
   */
  alertMetricId?: string;
  /**
   * @remarks
   * The metric group ID used to filter metrics within the group.
   * 
   * @example
   * web-service-group
   */
  group?: string;
  /**
   * @remarks
   * Specifies whether to include detail fields such as exprTemplate, params, and filters.
   * 
   * @example
   * true
   */
  includeDetails?: boolean;
  /**
   * @remarks
   * Specifies the language for the alert metric text. If you pass `en` (case-insensitive), the English metric data is used. If you omit this parameter or pass other values, the default metric data is used.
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
   * 1004
   */
  maxResults?: number;
  /**
   * @remarks
   * The page number to query, passed as a string. The starting page and default page are both page 1.
   * 
   * @example
   * 2
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      alertMetricId: 'alertMetricId',
      group: 'group',
      includeDetails: 'includeDetails',
      lang: 'lang',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertMetricId: 'string',
      group: 'string',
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

