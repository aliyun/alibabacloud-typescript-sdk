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
   * Specifies whether to return the original URLs of the search results on the search page. Default value: false. Currently, only Baidu search is supported. When set to true, the original URLs are returned in OriginalUrl if provided by the search engine.
   * 
   * @example
   * true
   */
  includeOriginalUrl?: boolean;
  /**
   * @remarks
   * Specifies whether to return screenshots of the search engine result pages. Default value: false. When set to true, you must use an engine that is available in the current region and supports screenshots. If the search is successful, the screenshots are returned in SearchPageScreenshots.
   * 
   * @example
   * true
   */
  includeScreenshot?: boolean;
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
   * The region ID. Supported regions include China North 2 (Beijing, `cn-beijing`) and Hong Kong (China) (`cn-hongkong`).
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * This parameter is reserved. You do not need to specify it.
   * 
   * @example
   * {}
   */
  reserved?: { [key: string]: any };
  /**
   * @remarks
   * Specifies the search engine. Valid values vary by region. If this parameter is omitted, the default search policy of the current region is used.
   * 
   * @example
   * baidu
   */
  searchEngine?: string;
  /**
   * @remarks
   * A comma-separated list of domain names. The list can contain up to 100 domain names and up to 20,480 characters in total. Subdomains are included by default.
   * 
   * @example
   * spring.io,docs.spring.io
   */
  urlScopeDomains?: string;
  /**
   * @remarks
   * The domain name scope mode. Valid values: allowOnly and deny. This parameter and UrlScopeDomains must be both omitted or both specified.
   * 
   * @example
   * allowOnly
   */
  urlScopeMode?: string;
  static names(): { [key: string]: string } {
    return {
      agentName: 'AgentName',
      includeOriginalUrl: 'IncludeOriginalUrl',
      includeScreenshot: 'IncludeScreenshot',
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
      includeOriginalUrl: 'boolean',
      includeScreenshot: 'boolean',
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

