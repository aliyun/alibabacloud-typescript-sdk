// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListJobScheduleArtifactsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters artifacts by file type. Separate multiple types with commas to form a union. Valid values: image (images), document (documents), spreadsheet (spreadsheets), ppt (presentations), html (web pages), code (code files), and other (others). If this parameter is not specified or is empty, no filtering by type is applied.
   * 
   * @example
   * document,spreadsheet
   */
  fileTypes?: string;
  /**
   * @remarks
   * Filters artifacts by a literal substring of the actual file name. The path and source name are not matched. The maximum length is 1,024 characters. If this parameter is not specified or is an empty string, no filtering by file name is applied.
   * 
   * @example
   * report
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of records to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor. The maximum length is 2,048 characters. Do not specify this parameter for the first query. For subsequent queries, keep the filter conditions unchanged and pass the non-empty nextToken returned in the previous response as is.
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

