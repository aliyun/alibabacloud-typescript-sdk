// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCheckRiskStatisticsResponseBodyDataSubStatistics extends $dara.Model {
  /**
   * @remarks
   * The name of the baseline category.
   * 
   * @example
   * weak_password
   */
  alias?: string;
  /**
   * @remarks
   * The number of high-risk check items.
   * 
   * @example
   * 3
   */
  highWarningCount?: number;
  /**
   * @remarks
   * The number of low-risk check items.
   * 
   * @example
   * 0
   */
  lowWarningCount?: number;
  /**
   * @remarks
   * The number of medium-risk check items.
   * 
   * @example
   * 0
   */
  mediumWarningCount?: number;
  /**
   * @remarks
   * The number of passed check items.
   * 
   * @example
   * 2
   */
  passCount?: number;
  /**
   * @remarks
   * The total number of check items.
   * 
   * @example
   * 5
   */
  totalCount?: number;
  /**
   * @remarks
   * The baseline category.
   * 
   * @example
   * weak_password
   */
  typeName?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'Alias',
      highWarningCount: 'HighWarningCount',
      lowWarningCount: 'LowWarningCount',
      mediumWarningCount: 'MediumWarningCount',
      passCount: 'PassCount',
      totalCount: 'TotalCount',
      typeName: 'TypeName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      highWarningCount: 'number',
      lowWarningCount: 'number',
      mediumWarningCount: 'number',
      passCount: 'number',
      totalCount: 'number',
      typeName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckRiskStatisticsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of high-risk check items.
   * 
   * @example
   * 43
   */
  highWarningCount?: number;
  /**
   * @remarks
   * The number of low-risk check items.
   * 
   * @example
   * 3
   */
  lowWarningCount?: number;
  /**
   * @remarks
   * The number of medium-risk check items.
   * 
   * @example
   * 29
   */
  mediumWarningCount?: number;
  /**
   * @remarks
   * The number of passed check items.
   * 
   * @example
   * 143
   */
  passCount?: number;
  /**
   * @remarks
   * The name of the risk scenario.
   * 
   * @example
   * SECURITY
   */
  sceneName?: string;
  /**
   * @remarks
   * The list of statistics information for baseline categorization check items in the risk scenario.
   */
  subStatistics?: GetCheckRiskStatisticsResponseBodyDataSubStatistics[];
  /**
   * @remarks
   * The total number of check items.
   * 
   * @example
   * 219
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      highWarningCount: 'HighWarningCount',
      lowWarningCount: 'LowWarningCount',
      mediumWarningCount: 'MediumWarningCount',
      passCount: 'PassCount',
      sceneName: 'SceneName',
      subStatistics: 'SubStatistics',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      highWarningCount: 'number',
      lowWarningCount: 'number',
      mediumWarningCount: 'number',
      passCount: 'number',
      sceneName: 'string',
      subStatistics: { 'type': 'array', 'itemType': GetCheckRiskStatisticsResponseBodyDataSubStatistics },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.subStatistics)) {
      $dara.Model.validateArray(this.subStatistics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckRiskStatisticsResponseBodySummary extends $dara.Model {
  /**
   * @remarks
   * The number of check items handled today.
   * 
   * @example
   * 0
   */
  handledCheckToday?: number;
  /**
   * @remarks
   * The total number of historically handled check items.
   * 
   * @example
   * 3
   */
  handledCheckTotal?: number;
  /**
   * @remarks
   * The number of days for which historically handled check items are counted.
   * 
   * @example
   * 365
   */
  handledDays?: number;
  /**
   * @remarks
   * The number of failed check items.
   * 
   * @example
   * 1
   */
  riskCheckCnt?: number;
  /**
   * @remarks
   * The number of days for which failed check items are counted.
   * 
   * @example
   * 30
   */
  riskDays?: number;
  /**
   * @remarks
   * The number of pending risks.
   * 
   * @example
   * 5
   */
  riskWarningCnt?: number;
  static names(): { [key: string]: string } {
    return {
      handledCheckToday: 'HandledCheckToday',
      handledCheckTotal: 'HandledCheckTotal',
      handledDays: 'HandledDays',
      riskCheckCnt: 'RiskCheckCnt',
      riskDays: 'RiskDays',
      riskWarningCnt: 'RiskWarningCnt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      handledCheckToday: 'number',
      handledCheckTotal: 'number',
      handledDays: 'number',
      riskCheckCnt: 'number',
      riskDays: 'number',
      riskWarningCnt: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckRiskStatisticsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of risk scenarios.
   * 
   * @example
   * 3
   */
  count?: number;
  /**
   * @remarks
   * The list of statistics information for check items in risk scenarios.
   */
  data?: GetCheckRiskStatisticsResponseBodyData[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 2C455672-2490-5211-84EC-420C7818****
   */
  requestId?: string;
  /**
   * @remarks
   * The historical statistics of check items.
   */
  summary?: GetCheckRiskStatisticsResponseBodySummary;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      data: 'Data',
      requestId: 'RequestId',
      summary: 'Summary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      data: { 'type': 'array', 'itemType': GetCheckRiskStatisticsResponseBodyData },
      requestId: 'string',
      summary: GetCheckRiskStatisticsResponseBodySummary,
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(this.summary && typeof (this.summary as any).validate === 'function') {
      (this.summary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

