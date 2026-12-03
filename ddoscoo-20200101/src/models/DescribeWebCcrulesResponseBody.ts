// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebCCRulesResponseBodyWebCCRules extends $dara.Model {
  /**
   * @remarks
   * The blocking type. Valid values:
   * - **close**: blocks the request.
   * - **captcha**: implements CAPTCHA verification.
   * 
   * @example
   * close
   */
  act?: string;
  /**
   * @remarks
   * The number of visits from a single IP address. Valid values: **2** to **2000**.
   * 
   * @example
   * 3
   */
  count?: number;
  /**
   * @remarks
   * The detection interval. Valid values: **5** to **10800**. Unit: seconds.
   * 
   * @example
   * 5
   */
  interval?: number;
  /**
   * @remarks
   * The matching mode. Valid values:
   * - **prefix**: prefix match.
   * - **match**: exact match.
   * 
   * @example
   * prefix
   */
  mode?: string;
  /**
   * @remarks
   * The rule name.
   * 
   * @example
   * wq
   */
  name?: string;
  /**
   * @remarks
   * The blocking duration. Valid values: **1** to **1440**. Unit: minutes.
   * 
   * @example
   * 60
   */
  ttl?: number;
  /**
   * @remarks
   * The detection path.
   * 
   * @example
   * /hello
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      act: 'Act',
      count: 'Count',
      interval: 'Interval',
      mode: 'Mode',
      name: 'Name',
      ttl: 'Ttl',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      act: 'string',
      count: 'number',
      interval: 'number',
      mode: 'string',
      name: 'string',
      ttl: 'number',
      uri: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebCCRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * EAED912D-909E-45F0-AF74-AC0CCDCAE314
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of frequency control (HTTP flood mitigation) custom rules.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  /**
   * @remarks
   * The frequency control (HTTP flood mitigation) custom rules.
   */
  webCCRules?: DescribeWebCCRulesResponseBodyWebCCRules[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      webCCRules: 'WebCCRules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      totalCount: 'number',
      webCCRules: { 'type': 'array', 'itemType': DescribeWebCCRulesResponseBodyWebCCRules },
    };
  }

  validate() {
    if(Array.isArray(this.webCCRules)) {
      $dara.Model.validateArray(this.webCCRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

