// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAlertAggregationsResponseBodyAlertAggregationsDefenseActionCounts extends $dara.Model {
  /**
   * @remarks
   * The display name of the entity property field that can be added to the whitelist.
   * 
   * @example
   * accesstoken
   */
  name?: string;
  /**
   * @remarks
   * The default right value displayed for the whitelist rule.
   * 
   * @example
   * 10
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAlertAggregationsResponseBodyAlertAggregationsStatusCounts extends $dara.Model {
  /**
   * @remarks
   * The display name of the entity property field that can be added to the whitelist.
   * 
   * @example
   * http://domain.com/
   */
  name?: string;
  /**
   * @remarks
   * The right value.
   * 
   * @example
   * 11
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAlertAggregationsResponseBodyAlertAggregations extends $dara.Model {
  /**
   * @remarks
   * The list of display values for the accounts involved in the aggregation group. The order corresponds to the AccountIds list one by one. If the username is valid and different from the account ID, the format is \"username/account ID\". Otherwise, only the account ID is returned.
   */
  accountDisplayValues?: string[];
  /**
   * @remarks
   * The list of IDs of the member accounts for which the report is generated.
   * Note: You only need to specify this parameter when you generate a multi-account report and want to generate the report for a specific range of accounts.
   */
  accountIds?: string[];
  /**
   * @remarks
   * The unique identifier of the aggregation group. It is concatenated by AggregationType, PrimaryValue, and SecondaryValue with colons (:). If there is no secondary aggregation value, the last segment is empty.
   * 
   * @example
   * vendor_product:alibaba_cloud:sas
   */
  aggregationKey?: string;
  /**
   * @remarks
   * The aggregation method.
   * 
   * @example
   * 5m-avg
   */
  aggregationType?: string;
  /**
   * @remarks
   * The number of consecutive failures. This field is optional.
   * 
   * @example
   * 25
   */
  alertCount?: number;
  /**
   * @remarks
   * The collection of MITRE ATT&CK attack techniques associated with the alerts in the aggregation group. Each element is a JSON array string.
   */
  attackStages?: string[];
  /**
   * @remarks
   * The distribution of alerts by defense action in the aggregation group. Name is the value of the action field, and Value is the corresponding number of alerts.
   */
  defenseActionCounts?: ListAlertAggregationsResponseBodyAlertAggregationsDefenseActionCounts[];
  /**
   * @remarks
   * The first access time. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1785290308
   */
  firstTime?: number;
  /**
   * @remarks
   * The time when the attack event last occurred. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1785293908000
   */
  latestTime?: number;
  /**
   * @remarks
   * The display text of the primary aggregation value. For account aggregation, it returns \"username/account ID\". If there is no valid username, it returns only the account ID. For event summaries, it returns the event name based on the Lang parameter. If the name is missing, it returns the event UUID.
   * 
   * @example
   * Test incident
   */
  primaryDisplayValue?: string;
  /**
   * @remarks
   * The value corresponding to the primary query condition.
   * 
   * @example
   * alibaba_cloud
   */
  primaryValue?: string;
  /**
   * @remarks
   * The value corresponding to the secondary query condition.
   * 
   * @example
   * sas
   */
  secondaryValue?: string;
  /**
   * @remarks
   * The collection of event source codes.
   * 
   * > Example: [\\\"MRM\\\"]
   */
  sourceCodes?: string[];
  /**
   * @remarks
   * The distribution of alerts by alert status in the aggregation group. Name is the alert status value, and Value is the corresponding number of alerts.
   */
  statusCounts?: ListAlertAggregationsResponseBodyAlertAggregationsStatusCounts[];
  static names(): { [key: string]: string } {
    return {
      accountDisplayValues: 'AccountDisplayValues',
      accountIds: 'AccountIds',
      aggregationKey: 'AggregationKey',
      aggregationType: 'AggregationType',
      alertCount: 'AlertCount',
      attackStages: 'AttackStages',
      defenseActionCounts: 'DefenseActionCounts',
      firstTime: 'FirstTime',
      latestTime: 'LatestTime',
      primaryDisplayValue: 'PrimaryDisplayValue',
      primaryValue: 'PrimaryValue',
      secondaryValue: 'SecondaryValue',
      sourceCodes: 'SourceCodes',
      statusCounts: 'StatusCounts',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountDisplayValues: { 'type': 'array', 'itemType': 'string' },
      accountIds: { 'type': 'array', 'itemType': 'string' },
      aggregationKey: 'string',
      aggregationType: 'string',
      alertCount: 'number',
      attackStages: { 'type': 'array', 'itemType': 'string' },
      defenseActionCounts: { 'type': 'array', 'itemType': ListAlertAggregationsResponseBodyAlertAggregationsDefenseActionCounts },
      firstTime: 'number',
      latestTime: 'number',
      primaryDisplayValue: 'string',
      primaryValue: 'string',
      secondaryValue: 'string',
      sourceCodes: { 'type': 'array', 'itemType': 'string' },
      statusCounts: { 'type': 'array', 'itemType': ListAlertAggregationsResponseBodyAlertAggregationsStatusCounts },
    };
  }

  validate() {
    if(Array.isArray(this.accountDisplayValues)) {
      $dara.Model.validateArray(this.accountDisplayValues);
    }
    if(Array.isArray(this.accountIds)) {
      $dara.Model.validateArray(this.accountIds);
    }
    if(Array.isArray(this.attackStages)) {
      $dara.Model.validateArray(this.attackStages);
    }
    if(Array.isArray(this.defenseActionCounts)) {
      $dara.Model.validateArray(this.defenseActionCounts);
    }
    if(Array.isArray(this.sourceCodes)) {
      $dara.Model.validateArray(this.sourceCodes);
    }
    if(Array.isArray(this.statusCounts)) {
      $dara.Model.validateArray(this.statusCounts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAlertAggregationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of alert groups returned based on the specified aggregation method. The alert groups are sorted in descending order of the number of alerts.
   */
  alertAggregations?: ListAlertAggregationsResponseBodyAlertAggregations[];
  /**
   * @remarks
   * The maximum number of entries returned in this request.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next query.
   * 
   * @example
   * AAAAAUqcj6VO4E3ECWIrFczs****
   */
  nextToken?: string;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 9AAA9ED9-78F4-5021-86DC-D51C7511****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 57
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      alertAggregations: 'AlertAggregations',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertAggregations: { 'type': 'array', 'itemType': ListAlertAggregationsResponseBodyAlertAggregations },
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.alertAggregations)) {
      $dara.Model.validateArray(this.alertAggregations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

