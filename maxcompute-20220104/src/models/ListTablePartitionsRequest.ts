// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTablePartitionsRequest extends $dara.Model {
  /**
   * @remarks
   * The pagination cursor. Pass the marker from the previous response to query the next page.
   * 
   * @example
   * example_next_marker
   */
  marker?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page. Default value: 10.
   * 
   * @example
   * 10
   */
  maxItem?: number;
  /**
   * @remarks
   * The partition specification.
   * 
   * @example
   * ds=20261101
   */
  partitionSpec?: string;
  /**
   * @remarks
   * The name of the target schema.
   * 
   * @example
   * example_schema
   */
  schemaName?: string;
  static names(): { [key: string]: string } {
    return {
      marker: 'marker',
      maxItem: 'maxItem',
      partitionSpec: 'partitionSpec',
      schemaName: 'schemaName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      marker: 'string',
      maxItem: 'number',
      partitionSpec: 'string',
      schemaName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

