// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WebSearchRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the agent.
   * 
   * @example
   * codex
   */
  agentName?: string;
  /**
   * @remarks
   * The maximum number of results to return. Default value: 10. Valid values: 1 to 50.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The search query statement.
   * 
   * This parameter is required.
   * 
   * @example
   * Spring Boot
   */
  query?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * Reserved for the system. You do not need to specify this parameter.
   * 
   * @example
   * {}
   */
  reserved?: { [key: string]: any };
  /**
   * @remarks
   * The search engine to use. A value of baidu specifies Baidu Search. If this parameter is omitted, the current default search policy of the service is used.
   * 
   * @example
   * baidu
   */
  searchEngine?: string;
  /**
   * @remarks
   * A comma-separated list of domain names. The list can contain up to 100 domain names and be up to 20,480 characters in length. Subdomains are included by default.
   * 
   * @example
   * spring.io,docs.spring.io
   */
  urlScopeDomains?: string;
  /**
   * @remarks
   * The domain name scope mode. Valid values: allowOnly and deny. This parameter must be specified or omitted together with UrlScopeDomains.
   * 
   * @example
   * allowOnly
   */
  urlScopeMode?: string;
  static names(): { [key: string]: string } {
    return {
      agentName: 'AgentName',
      maxResults: 'MaxResults',
      query: 'Query',
      regionId: 'RegionId',
      reserved: 'Reserved',
      searchEngine: 'SearchEngine',
      urlScopeDomains: 'UrlScopeDomains',
      urlScopeMode: 'UrlScopeMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentName: 'string',
      maxResults: 'number',
      query: 'string',
      regionId: 'string',
      reserved: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      searchEngine: 'string',
      urlScopeDomains: 'string',
      urlScopeMode: 'string',
    };
  }

  validate() {
    if(this.reserved) {
      $dara.Model.validateMap(this.reserved);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

