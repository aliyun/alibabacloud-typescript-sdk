// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOptimizeTasksRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to query only tasks with active runs. If you set this parameter to true, only optimization tasks with queued or running instances are returned, including instances that are being published or automatically applied. If this parameter is omitted, tasks are not filtered by run status. The value false is not supported.
   * 
   * @example
   * true
   */
  hasActiveRun?: boolean;
  /**
   * @remarks
   * The maximum number of entries to return. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The prefix of the task name used for exact match. The match is case-sensitive and supports up to 128 characters. Underscores and percent signs are matched as literal characters. If this parameter is omitted, no filtering is applied.
   * 
   * @example
   * opt_my_project_
   */
  namePrefix?: string;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * MTIzNDU2Nzg5MA==
   */
  nextToken?: string;
  /**
   * @remarks
   * The task status used to filter results.
   * 
   * @example
   * Enabled
   */
  status?: string;
  /**
   * @remarks
   * The task type used to filter results.
   * 
   * @example
   * EfficiencyAnalysis
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      hasActiveRun: 'hasActiveRun',
      maxResults: 'maxResults',
      namePrefix: 'namePrefix',
      nextToken: 'nextToken',
      status: 'status',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hasActiveRun: 'boolean',
      maxResults: 'number',
      namePrefix: 'string',
      nextToken: 'string',
      status: 'string',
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

