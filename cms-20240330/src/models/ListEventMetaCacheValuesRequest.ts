// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEventMetaCacheValuesRequest extends $dara.Model {
  /**
   * @remarks
   * The metadata field type to query. Valid values: `label`, `annotation`, and `resource.tag`. Default value: `label`.
   * 
   * @example
   * label
   */
  fieldType?: string;
  /**
   * @remarks
   * The metadata key name for which to query the value list.
   * 
   * @example
   * _cms_rule_id
   */
  key?: string;
  /**
   * @remarks
   * The keyword used for fuzzy matching of metadata values.
   * 
   * @example
   * rule-abc
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of entries to return for a single request. Valid values: 1 to 200. Default value: 100.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor. Do not specify this parameter for the first request. To query subsequent pages, specify the nextToken value returned in the previous response.
   * 
   * @example
   * eyJ0eXBlIjoiZ3JvdXBieSIsImN1cnNvciI6InJ1bGUteHl6LTQ1NiJ9
   */
  nextToken?: string;
  /**
   * @remarks
   * The workspace ID. If this parameter is not specified, the query is performed across workspaces.
   * 
   * @example
   * default-cms-cn-hangzhou-278432
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      fieldType: 'fieldType',
      key: 'key',
      keyword: 'keyword',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fieldType: 'string',
      key: 'string',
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

