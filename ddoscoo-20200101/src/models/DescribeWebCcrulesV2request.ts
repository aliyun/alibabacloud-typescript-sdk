// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebCCRulesV2Request extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website to be protected by Anti-DDoS Pro and Anti-DDoS Premium.
   * 
   * @example
   * example.com
   */
  domain?: string;
  /**
   * @remarks
   * The starting index of the entries to return. Default value: **0**.
   * 
   * @example
   * 0
   */
  offset?: string;
  /**
   * @remarks
   * The source of the rule. Valid values:
   * - **manual** (default): Manually added.
   * - **clover**: Automatically generated.
   * 
   * @example
   * manual
   */
  owner?: string;
  /**
   * @remarks
   * The number of entries to return on each page. Maximum value: **20**. Default value: **20**.
   * 
   * @example
   * 20
   */
  pageSize?: string;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      offset: 'Offset',
      owner: 'Owner',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      offset: 'string',
      owner: 'string',
      pageSize: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

