// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWebCCRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The action to be performed on requests that match the rule. Valid values:
   * 
   * - **close**: blocks the request.
   * - **captcha**: initiates bot detection.
   * 
   * This parameter is required.
   * 
   * @example
   * close
   */
  act?: string;
  /**
   * @remarks
   * The number of access requests from a single IP address. Valid values: **2** to **2000**.
   * 
   * This parameter is required.
   * 
   * @example
   * 60
   */
  count?: number;
  /**
   * @remarks
   * The domain name of the website.
   * 
   * > The domain name must have a website forwarding rule configured. You can call [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query all domain names.
   * 
   * This parameter is required.
   * 
   * @example
   * www.aliyun.com
   */
  domain?: string;
  /**
   * @remarks
   * The detection duration. Valid values: **5** to **10800**. Unit: seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  interval?: number;
  /**
   * @remarks
   * The matching mode. Valid values:
   * 
   * - **prefix**: prefix match.
   * - **match**: exact match.
   * 
   * > If the detection path **URI** contains parameters, select prefix match (**prefix**).
   * 
   * This parameter is required.
   * 
   * @example
   * prefix
   */
  mode?: string;
  /**
   * @remarks
   * The rule name. The name can contain letters, digits, and underscores (_) and cannot exceed 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * testrule
   */
  name?: string;
  /**
   * @remarks
   * The resource group ID of the Anti-DDoS instance in Resource Management. Default value: empty, which indicates that the instance belongs to the default resource group.
   * 
   * For more information, see [Create a resource group](https://help.aliyun.com/document_detail/94485.html).
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The blocking duration. Valid values: **60** to **86400**. Unit: seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 60
   */
  ttl?: number;
  /**
   * @remarks
   * The detection path.
   * 
   * > The URI cannot be modified. A rule is uniquely identified by the domain name of the website, the detection path, and the rule name.
   * 
   * This parameter is required.
   * 
   * @example
   * /abc/a.php
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      act: 'Act',
      count: 'Count',
      domain: 'Domain',
      interval: 'Interval',
      mode: 'Mode',
      name: 'Name',
      resourceGroupId: 'ResourceGroupId',
      ttl: 'Ttl',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      act: 'string',
      count: 'number',
      domain: 'string',
      interval: 'number',
      mode: 'string',
      name: 'string',
      resourceGroupId: 'string',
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

