// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WebSearchResponseBodySearchPageScreenshots extends $dara.Model {
  /**
   * @remarks
   * The Base64 encoding of the original screenshot bytes.
   * 
   * @example
   * iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jZ1sAAAAASUVORK5CYII=
   */
  dataBase64?: string;
  /**
   * @remarks
   * The error message returned when the screenshot generation for the page fails.
   * 
   * @example
   * TargetClosedError
   */
  error?: string;
  /**
   * @remarks
   * The media type of the screenshot data, such as image/jpeg.
   * 
   * @example
   * image/png
   */
  mimeType?: string;
  /**
   * @remarks
   * The starting offset of the search engine result page, starting from 0.
   * 
   * @example
   * 0
   */
  pageOffset?: number;
  /**
   * @remarks
   * The URL of the search engine result page for which the screenshot is generated.
   * 
   * @example
   * https://www.baidu.com/s?wd=DTS
   */
  pageUrl?: string;
  /**
   * @remarks
   * The list of result URLs on the search result page.
   */
  resultUrls?: string[];
  /**
   * @remarks
   * The search engine that generated the result page screenshot.
   * 
   * @example
   * baidu
   */
  searchEngine?: string;
  static names(): { [key: string]: string } {
    return {
      dataBase64: 'DataBase64',
      error: 'Error',
      mimeType: 'MimeType',
      pageOffset: 'PageOffset',
      pageUrl: 'PageUrl',
      resultUrls: 'ResultUrls',
      searchEngine: 'SearchEngine',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataBase64: 'string',
      error: 'string',
      mimeType: 'string',
      pageOffset: 'number',
      pageUrl: 'string',
      resultUrls: { 'type': 'array', 'itemType': 'string' },
      searchEngine: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.resultUrls)) {
      $dara.Model.validateArray(this.resultUrls);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class WebSearchResponseBodySearchResult extends $dara.Model {
  /**
   * @remarks
   * The original URL of the result on the search engine result page, which retains the address before redirection. This parameter is returned when IncludeOriginalUrl is set to true and the search engine provides the URL.
   * 
   * @example
   * https://www.baidu.com/link?url=example
   */
  originalUrl?: string;
  /**
   * @remarks
   * The search engine from which the result is retrieved.
   * 
   * @example
   * baidu
   */
  searchEngine?: string;
  /**
   * @remarks
   * The URL of the search engine result page that contains the result.
   * 
   * @example
   * https://www.baidu.com/s?wd=DTS
   */
  searchEngineUrl?: string;
  /**
   * @remarks
   * The summary of the web page content.
   * 
   * @example
   * Spring Boot makes it easy to create stand-alone, production-grade Spring based Applications.
   */
  snippet?: string;
  /**
   * @remarks
   * The title of the web page.
   * 
   * @example
   * Spring Boot
   */
  title?: string;
  /**
   * @remarks
   * The URL of the web page.
   * 
   * @example
   * https://xxx/projects/spring-boot
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      originalUrl: 'OriginalUrl',
      searchEngine: 'SearchEngine',
      searchEngineUrl: 'SearchEngineUrl',
      snippet: 'Snippet',
      title: 'Title',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      originalUrl: 'string',
      searchEngine: 'string',
      searchEngineUrl: 'string',
      snippet: 'string',
      title: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class WebSearchResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * ErrorMessage Code
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * ErrorMessage Example
   */
  errorMessage?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The search query statement returned when the synchronous search is successful.
   * 
   * @example
   * Spring Boot
   */
  query?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A30D0930-xxxx-xxxx-xxxx-C2C661CC8B58
   */
  requestId?: string;
  /**
   * @remarks
   * The list of screenshots of the search engine result pages returned when the synchronous search is successful and IncludeScreenshot is set to true. An empty array is returned if no screenshots are available.
   */
  searchPageScreenshots?: WebSearchResponseBodySearchPageScreenshots[];
  /**
   * @remarks
   * The list of results returned when the synchronous search is successful.
   */
  searchResult?: WebSearchResponseBodySearchResult[];
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of actual results returned when the synchronous search is successful.
   * 
   * @example
   * 10
   */
  totalResults?: number;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      httpStatusCode: 'HttpStatusCode',
      query: 'Query',
      requestId: 'RequestId',
      searchPageScreenshots: 'SearchPageScreenshots',
      searchResult: 'SearchResult',
      success: 'Success',
      totalResults: 'TotalResults',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      httpStatusCode: 'number',
      query: 'string',
      requestId: 'string',
      searchPageScreenshots: { 'type': 'array', 'itemType': WebSearchResponseBodySearchPageScreenshots },
      searchResult: { 'type': 'array', 'itemType': WebSearchResponseBodySearchResult },
      success: 'boolean',
      totalResults: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.searchPageScreenshots)) {
      $dara.Model.validateArray(this.searchPageScreenshots);
    }
    if(Array.isArray(this.searchResult)) {
      $dara.Model.validateArray(this.searchResult);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

