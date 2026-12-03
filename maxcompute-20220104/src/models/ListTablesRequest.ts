// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTablesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the marker from which results are returned in alphabetical order.
   * 
   * @example
   * Y29tbWlzc2lvbl9leHRlcm5hbF91cmdlXzFfd3Ih
   */
  marker?: string;
  /**
   * @remarks
   * The maximum number of results to return per page.
   * 
   * @example
   * 10
   */
  maxItem?: number;
  /**
   * @remarks
   * Specifies the prefix for the returned resource names. Only resources whose names start with the specified prefix are returned. For example, if the prefix is a, all returned resource names start with a.
   * 
   * @example
   * a
   */
  prefix?: string;
  /**
   * @remarks
   * The schema name.
   * 
   * @example
   * default
   */
  schemaName?: string;
  /**
   * @remarks
   * The table type.
   * 
   * @example
   * internal
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      marker: 'marker',
      maxItem: 'maxItem',
      prefix: 'prefix',
      schemaName: 'schemaName',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      marker: 'string',
      maxItem: 'number',
      prefix: 'string',
      schemaName: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

