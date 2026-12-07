// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListJobScheduleArtifactsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters artifacts by file type. Separate multiple types with commas. Valid values: image, document, spreadsheet, ppt, html, code, and other. If you do not specify this parameter or leave it empty, artifacts are not filtered by type.
   * 
   * @example
   * document,spreadsheet
   */
  fileTypes?: string;
  /**
   * @remarks
   * Filters artifacts by a literal substring of the actual file name. The path and source name are not matched. Maximum length: 1024 characters. If you do not specify this parameter or specify an empty string, artifacts are not filtered by file name.
   * 
   * @example
   * report
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of entries to return on a single page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor. Maximum length: 2048 characters. Do not specify this parameter for the first query. For subsequent queries, keep the filter conditions unchanged and pass the non-empty nextToken returned in the response of the previous page.
   * 
   * @example
   * eyJ2IjoyLCJpZCI6MTIzNDV9
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      fileTypes: 'fileTypes',
      keyword: 'keyword',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileTypes: 'string',
      keyword: 'string',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

