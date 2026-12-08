// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataAgentThemeResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The common scenarios, such as report or infographic.
   * 
   * @example
   * report
   */
  category?: string;
  /**
   * @remarks
   * The creation time in ISO 8601 format.
   * 
   * @example
   * 2025-06-15T08:30:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * weekly report
   */
  description?: string;
  /**
   * @remarks
   * The modification time in ISO 8601 format.
   * 
   * @example
   * 2025-06-20T10:15:30Z
   */
  modifiedAt?: string;
  /**
   * @remarks
   * The tracing information, which points to the UUID of the source theme.
   * 
   * @example
   * 6d1e3f9a-****-****-****-2b8c4e6f0a1d
   */
  referTo?: string;
  /**
   * @remarks
   * The list of custom agents associated with the theme.
   */
  relatedCustomAgentIds?: string[];
  /**
   * @remarks
   * The source. Valid values: system, custom, and derived.
   * 
   * @example
   * custom
   */
  themeFrom?: string;
  /**
   * @remarks
   * The business identifier of the theme.
   * 
   * @example
   * 0f8b2c1d-****-****-****-9a3e5f7b1c2d
   */
  themeId?: string;
  /**
   * @remarks
   * The display name.
   * 
   * @example
   * weekly report
   */
  themeName?: string;
  /**
   * @remarks
   * The theme stage. Valid values: design (design.md only) and template (complete and renderable).
   * 
   * @example
   * template
   */
  themeType?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      createdAt: 'CreatedAt',
      description: 'Description',
      modifiedAt: 'ModifiedAt',
      referTo: 'ReferTo',
      relatedCustomAgentIds: 'RelatedCustomAgentIds',
      themeFrom: 'ThemeFrom',
      themeId: 'ThemeId',
      themeName: 'ThemeName',
      themeType: 'ThemeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      createdAt: 'string',
      description: 'string',
      modifiedAt: 'string',
      referTo: 'string',
      relatedCustomAgentIds: { 'type': 'array', 'itemType': 'string' },
      themeFrom: 'string',
      themeId: 'string',
      themeName: 'string',
      themeType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.relatedCustomAgentIds)) {
      $dara.Model.validateArray(this.relatedCustomAgentIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataAgentThemeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response struct.
   */
  data?: ListDataAgentThemeResponseBodyData[];
  /**
   * @remarks
   * The error code returned when an exception occurs.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * NesLoKLEdIZrKhDT7I2gS****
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
   * The page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID. You can use this ID to locate logs and troubleshoot issues.
   * 
   * @example
   * 67E910F2-4B62-5B0C-ACA3-7547695C****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - **true**: The request is successful.
   * - **false**: The request failed.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 3
   */
  total?: number;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 1
   */
  totalPages?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      total: 'Total',
      totalPages: 'TotalPages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListDataAgentThemeResponseBodyData },
      errorCode: 'string',
      errorMessage: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      total: 'number',
      totalPages: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

