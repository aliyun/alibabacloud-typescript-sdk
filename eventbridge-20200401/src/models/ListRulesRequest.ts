// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the event bus.
   * 
   * This parameter is required.
   * 
   * @example
   * default
   */
  eventBusName?: string;
  /**
   * @remarks
   * The maximum number of entries to return per request. You can use this parameter with NextToken to paginate query results.
   * >Notice: The maximum number of entries returned per request cannot exceed 100.
   * 
   * @example
   * 50
   */
  limit?: number;
  /**
   * @remarks
   * The pagination token. If more results are available after the specified limit is reached, this token is returned.
   * 
   * @example
   * 1000
   */
  nextToken?: string;
  /**
   * @remarks
   * The prefix of the rule name.
   * 
   * @example
   * test
   */
  ruleNamePrefix?: string;
  static names(): { [key: string]: string } {
    return {
      eventBusName: 'EventBusName',
      limit: 'Limit',
      nextToken: 'NextToken',
      ruleNamePrefix: 'RuleNamePrefix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventBusName: 'string',
      limit: 'number',
      nextToken: 'string',
      ruleNamePrefix: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

