// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEventMetaCacheKeysRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the event metadata field to query. Valid values: `label` (label, default), `annotation` (annotation), and `resource.tag` (resource tag).
   * 
   * @example
   * label
   */
  fieldType?: string;
  /**
   * @remarks
   * The keyword used for fuzzy matching of key names. If omitted, key names that meet other filter conditions are returned.
   * 
   * @example
   * _cms_rule
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of key names to return per page. Valid values: 1 to 200. Default value: 100. If a value greater than 200 is specified, it is treated as 200.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor. Omit this parameter for the first query. To query the next page, keep the filter conditions consistent and pass the nextToken value from the previous response exactly as it was returned.
   * 
   * @example
   * eyJ0eXBlIjoiZ3JvdXBieSIsImN1cnNvciI6Il9jbXNfcnVsZV9uYW1lIn0
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the workspace to query. If omitted, the query spans across workspaces within the current query scope.
   * 
   * @example
   * default-cms-cn-hangzhou-278432
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      fieldType: 'fieldType',
      keyword: 'keyword',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fieldType: 'string',
      keyword: 'string',
      maxResults: 'number',
      nextToken: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

